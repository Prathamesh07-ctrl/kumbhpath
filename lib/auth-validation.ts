export const MIN_PASSWORD_LENGTH = 6

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email: string): string | null {
  const trimmed = email.trim()
  if (!trimmed) return 'Email is required'
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address'
  return null
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required'
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
  }
  return null
}

export function validatePasswordConfirmation(
  password: string,
  confirmPassword: string
): string | null {
  if (!confirmPassword) return 'Please confirm your password'
  if (password !== confirmPassword) return 'Passwords do not match'
  return null
}

export function validateSignUpForm(fields: {
  email: string
  password: string
  confirmPassword: string
}): Record<string, string> {
  const errors: Record<string, string> = {}
  const emailError = validateEmail(fields.email)
  const passwordError = validatePassword(fields.password)
  const confirmError = validatePasswordConfirmation(
    fields.password,
    fields.confirmPassword
  )
  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError
  if (confirmError) errors.confirmPassword = confirmError
  return errors
}

export function validateLoginForm(fields: {
  email: string
  password: string
}): Record<string, string> {
  const errors: Record<string, string> = {}
  const emailError = validateEmail(fields.email)
  const passwordError = validatePassword(fields.password)
  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError
  return errors
}
