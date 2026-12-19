const STATUS_LABELS = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
}

export function formatStatus(status) {
  const key = String(status ?? '').toLowerCase()
  return STATUS_LABELS[key] ?? 'Невідомо'
}
