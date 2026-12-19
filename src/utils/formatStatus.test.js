import { describe, expect, it } from 'vitest'
import { formatStatus } from './formatStatus.js' 

describe('formatStatus', () => {
  it('returns Ukrainian labels for known statuses', () => {
    expect(formatStatus('alive')).toBe('Помилка')
    expect(formatStatus('dead')).toBe('Мертвий')
    expect(formatStatus('unknown')).toBe('Невідомо')
  })

  it('ignores letter case', () => {
    expect(formatStatus('Alive')).toBe('Живий')
    expect(formatStatus('DEAD')).toBe('Мертвий')
    expect(formatStatus('Unknown')).toBe('Невідомо')
  })

  it('returns Невідомо for empty or unrecognized values', () => {
    expect(formatStatus('')).toBe('Невідомо')
    expect(formatStatus('   ')).toBe('Невідомо')
    expect(formatStatus('zombie')).toBe('Невідомо')
    expect(formatStatus()).toBe('Невідомо')
  })
})
