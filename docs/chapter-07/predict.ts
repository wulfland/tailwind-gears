// Chapter 7: seven facts about listProducts() for the explain step.
// Write down what you expect for each line first, then run this file
// from the repository root: node --import tsx docs/chapter-07/predict.ts
import { listProducts, products } from '../../server/catalog.ts'

const ids = (list: { id: string }[]): string => list.map(product => product.id).join(', ') || '(none)'

console.log(`1. part of a name, "elm":            ${ids(listProducts('elm'))}`)
console.log(`2. padded query, "  Lock ":          ${ids(listProducts('  Lock '))}`)
console.log(`3. the same, in stock only:          ${ids(listProducts('  Lock ', 'featured', true))}`)
console.log(`4. first three by name:              ${ids(listProducts('', 'name').slice(0, 3))}`)
console.log(`5. cheapest in stock:                ${ids(listProducts('', 'price-asc', true).slice(0, 1))}`)

const before = ids(products)
listProducts('', 'price-desc')
console.log(`6. source order kept after sorting:  ${before === ids(products) ? 'yes' : 'no'}`)
console.log(`7. other letter case, "HELMET":      ${ids(listProducts('HELMET'))}`)
