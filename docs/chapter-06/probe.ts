// Chapter 6 probes: three questions the test suite does not ask.
// Run from the repository root: node --import tsx docs/chapter-06/probe.ts
import { listProducts } from '../../server/catalog.ts'

function ids(query: string): string {
  try {
    return listProducts(query).map(product => product.id).join(', ') || '(none)'
  } catch (error) {
    return `error: ${(error as Error).message}`
  }
}

console.log(`part of a word, "elm":       ${ids('elm')}`)
console.log(`two words, "ridge helmet":   ${ids('ridge helmet')}`)
console.log(`a stray character, "(":      ${ids('(')}`)
