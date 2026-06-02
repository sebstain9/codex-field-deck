export function nowStamp() {
  return new Intl.DateTimeFormat('en', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

export function slugifyBranch(input: string) {
  const slug = input
    .toLowerCase()
    .replace(/^start mission:\s*/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 22)
    .replace(/^-|-$/g, '')

  return slug || 'field-mission'
}
