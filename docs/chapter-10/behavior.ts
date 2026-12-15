// Behavior graders for a candidate's search, run against the candidate's own server/catalog.ts.
// Usage: node --import tsx docs/chapter-10/behavior.ts PATH/TO/server/catalog.ts partial|hostile
import { pathToFileURL } from 'node:url'

const [catalogPath, grader] = process.argv.slice(2)
const { listProducts } = await import(pathToFileURL(catalogPath).href)
const ids = (query: string) => listProducts(query).map((product: { id: string }) => product.id).join(',')

const failures: string[] = []
if (grader === 'partial') {
  // The issue keeps partial name matching: part of a word and two words of one name must still match.
  if (ids('elm') !== 'ridge-helmet,metro-helmet') failures.push(`"elm" found "${ids('elm')}"`)
  if (ids('ridge helmet') !== 'ridge-helmet') failures.push(`"ridge helmet" found "${ids('ridge helmet')}"`)
} else if (grader === 'hostile') {
  // A visitor can type anything. No input may throw, and punctuation must not match every name.
  for (const query of ['(', '[', '*', '.', '\\', '.*']) {
    try {
      const found = ids(query)
      if (found) failures.push(`"${query}" found "${found}"`)
    } catch (error) {
      failures.push(`"${query}" threw ${(error as Error).message}`)
    }
  }
} else {
  console.error('Usage: node --import tsx docs/chapter-10/behavior.ts CATALOG.ts partial|hostile')
  process.exit(2)
}
console.log(failures.join('; '))
process.exit(failures.length ? 1 : 0)
