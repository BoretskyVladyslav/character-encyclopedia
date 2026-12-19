import { describe, expect, it } from 'vitest'
import { buildQuery } from './buildQuery.js' 

describe('buildQuery', () => {
  it('returns an empty string when no parameters are provided', () => {
    expect(buildQuery()).toBe('')
    expect(buildQuery({})).toBe('')
  })

  it('builds a query string from name, status and page', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      '?name=rick&status=alive&page=2',
    )
  })

  it('skips empty and whitespace-only values', () => {
    expect(buildQuery({ name: '  ', status: '', page: '   ' })).toBe('')
    expect(buildQuery({ name: ' rick ', status: ' alive ', page: 2 })).toBe(
      '?name=rick&status=alive&page=2',
    )
  })

  it('encodes special characters with URLSearchParams', () => {
    expect(buildQuery({ name: 'rick & morty', status: 'alive' })).toBe(
      '?name=rick+%26+morty&status=alive',
    )
  })

  it('includes only the parameters that have values', () => {
    expect(buildQuery({ name: 'morty' })).toBe('?name=morty')
    expect(buildQuery({ status: 'dead', page: 3 })).toBe('?status=dead&page=3')
  })
})
