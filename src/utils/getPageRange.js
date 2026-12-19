export function getPageRange(current, total) {
  if (total <= 0) {
    return { start: 0, end: 0, pages: [] }
  }

  const page = Math.min(Math.max(current, 1), total)
  let start = Math.max(1, page - 2)
  let end = Math.min(total, start + 4) 

  if (end - start + 1 < 5) {
    start = Math.max(1, end - 4)
  }

  const pages = []
  for (let i = start; i <= end; i += 1) {
    pages.push(i)
  }

  return { start, end, pages }
}
