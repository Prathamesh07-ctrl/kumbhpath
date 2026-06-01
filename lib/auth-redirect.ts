export function getPostLoginRedirect(): string {
  if (typeof window === 'undefined') return '/dashboard'
  const redirect = new URLSearchParams(window.location.search).get('redirect')
  if (redirect && redirect.startsWith('/') && !redirect.startsWith('//')) {
    return redirect
  }
  return '/dashboard'
}
