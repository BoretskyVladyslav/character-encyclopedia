export function buildQuery({ name = '', status = '', page } = {}) {
  const params = new URLSearchParams()
  const normalizedName = String(name ?? '').trim()
  const normalizedStatus = String(status ?? '').trim()
  const normalizedPage = page == null ? '' : String(page).trim()

  if (normalizedName !== '') { 
    params.set('name', normalizedName)
  }

  if (normalizedStatus !== '') {
    params.set('status', normalizedStatus)
  }

  if (normalizedPage !== '') {
    params.set('page', normalizedPage)
  }

  const query = params.toString()
  return query === '' ? '' : `?${query}`
}
