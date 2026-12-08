import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { extractBearerToken } from './bearer.ts'

describe('extractBearerToken', () => {
  it('returns null for empty input', () => {
    assert.equal(extractBearerToken(null), null)
    assert.equal(extractBearerToken(undefined), null)
    assert.equal(extractBearerToken(''), null)
    assert.equal(extractBearerToken('   '), null)
  })

  it('strips a Bearer prefix case-insensitively', () => {
    assert.equal(extractBearerToken('Bearer abc.def'), 'abc.def')
    assert.equal(extractBearerToken('bearer abc.def'), 'abc.def')
    assert.equal(extractBearerToken('BEARER abc.def'), 'abc.def')
  })

  it('accepts a bare token', () => {
    assert.equal(extractBearerToken('abc.def'), 'abc.def')
  })

  it('rejects Bearer with an empty token', () => {
    assert.equal(extractBearerToken('Bearer '), null)
    assert.equal(extractBearerToken('Bearer   '), null)
  })
})
