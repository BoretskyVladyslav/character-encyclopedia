import { describe, expect, it } from 'vitest'
import { getPageRange } from './getPageRange.js'

describe('getPageRange', () => {
  it('returns a window of up to 5 pages around the current page', () => {
    expect(getPageRange(5, 10)).toEqual({
      start: 3,
      end: 7,
      pages: [3, 4, 5, 6, 7],
    })
  })

  it('keeps the window at the first page', () => {
    expect(getPageRange(1, 10)).toEqual({
      start: 1,
      end: 5,
      pages: [1, 2, 3, 4, 5],
    })
  })

  it('keeps the window at the last page', () => {
    expect(getPageRange(10, 10)).toEqual({
      start: 6,
      end: 10,
      pages: [6, 7, 8, 9, 10],
    })
  })

  it('returns all pages when total is less than 5', () => {
    expect(getPageRange(2, 3)).toEqual({
      start: 1,
      end: 3,
      pages: [1, 2, 3],
    })
  })

  it('returns an empty range when total is 0 or negative', () => {
    expect(getPageRange(1, 0)).toEqual({ start: 0, end: 0, pages: [] })
    expect(getPageRange(1, -4)).toEqual({ start: 0, end: 0, pages: [] })
  })

  it('clamps current when it is outside [1, total]', () => {
    expect(getPageRange(0, 10)).toEqual({
      start: 1,
      end: 5,
      pages: [1, 2, 3, 4, 5],
    })
    expect(getPageRange(15, 10)).toEqual({
      start: 6,
      end: 10,
      pages: [6, 7, 8, 9, 10],
    })
  })
})
