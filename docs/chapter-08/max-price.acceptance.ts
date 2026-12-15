// Acceptance check for the Chapter 8 delegation exercise: a price ceiling on the product API.
// Run from the root of your clone: node --import tsx --test docs/chapter-08/max-price.acceptance.ts
// It fails on the baseline, because the baseline has no price filter.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { createApp } from '../../server/app.ts'

let server: Server
let baseUrl: string
before(async () => {
  server = createApp().listen(0, '127.0.0.1')
  await new Promise<void>(resolve => server.once('listening', resolve))
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})
after(() => new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())))

const ids = async (query: string) => {
  const response = await fetch(`${baseUrl}/api/products?${query}`)
  assert.equal(response.status, 200, `expected 200 for ?${query}`)
  const body = await response.json()
  assert.equal(body.total, body.products.length)
  return body.products.map((product: { id: string }) => product.id)
}

test('maxPriceCents keeps only products at or below the ceiling', async () => {
  assert.deepEqual(await ids('maxPriceCents=4000&sort=price-asc'), ['everyday-bottle', 'trail-bottle', 'beam-light'])
})

test('the ceiling itself is included', async () => {
  assert.ok((await ids('maxPriceCents=3900')).includes('beam-light'))
})

test('maxPriceCents combines with search, stock, and sorting', async () => {
  assert.deepEqual(await ids('q=Bottle&maxPriceCents=2500'), ['everyday-bottle'])
  assert.deepEqual(await ids('maxPriceCents=5000&inStock=true&sort=price-desc'), ['frame-bag', 'beam-light', 'trail-bottle', 'everyday-bottle'])
})

test('without maxPriceCents the catalog is unchanged', async () => {
  assert.equal((await ids('')).length, 8)
  assert.deepEqual(await ids('maxPriceCents=0'), [])
})

test('invalid ceilings are rejected with status 400', async () => {
  for (const value of ['39.99', '-1', 'abc', '', '1e3', '1000001', '4000&maxPriceCents=5000']) {
    const response = await fetch(`${baseUrl}/api/products?maxPriceCents=${value}`)
    assert.equal(response.status, 400, `expected 400 for maxPriceCents=${value}`)
  }
})
