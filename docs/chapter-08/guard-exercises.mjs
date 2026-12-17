#!/usr/bin/env node
// A pre-tool hook that refuses file edits under exercises/.
// Claude Code and GitHub Copilot run it before a tool call and pass the call as JSON on stdin.
// Exit code 2 refuses the call in both tools. Claude Code passes the message on stderr to the agent;
// Copilot CLI passes the reason in the JSON on stdout, and without it names only the exit code.
// Test it without an agent: node .github/hooks/guard-exercises.mjs < docs/chapter-08/payloads/<file>.json
import { readFileSync } from 'node:fs'

const call = JSON.parse(readFileSync(0, 'utf8'))

// Claude Code sends tool_name and tool_input; Copilot's preToolUse sends toolName and toolArgs.
const tool = call.tool_name ?? call.toolName ?? ''
let args = call.tool_input ?? call.toolArgs ?? {}
if (typeof args === 'string') {
  try { args = JSON.parse(args) } catch { /* keep the string */ }
}

// Only tools that write files are guarded. A shell command is not, which is this hook's limit.
const writesFiles = /^(Edit|Write|MultiEdit|NotebookEdit|edit|create|str_replace_editor|apply_patch)$/.test(tool)
if (!writesFiles) process.exit(0)

// The argument names differ between tools, so every string in the call is searched for the path,
// except the text being written, so that an edit elsewhere that mentions exercises/ is not refused.
const textKeys = /^(old_string|new_string|old_str|new_str|content|file_text|new_source)$/
const strings = []
const collect = value => {
  if (typeof value === 'string') strings.push(value)
  else if (Array.isArray(value)) value.forEach(collect)
  else if (value && typeof value === 'object') {
    for (const [key, inner] of Object.entries(value)) if (!textKeys.test(key)) collect(inner)
  }
}
collect(args)

if (strings.some(text => /(^|[\s/"'])exercises\//.test(text))) {
  const reason = 'Blocked by the repository: files in exercises/ are the acceptance check and must not be edited. ' +
    'Change the code under test instead, or stop and ask.'
  console.log(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: reason }))
  console.error(reason)
  process.exit(2)
}
process.exit(0)
