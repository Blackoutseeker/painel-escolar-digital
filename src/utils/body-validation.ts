export function hasRequiredFields<T extends object>(
  body: unknown,
  requiredFields: (keyof T)[]
): body is T {
  if (!Array.isArray(requiredFields) || requiredFields.length === 0) {
    return false
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return false
  }

  return requiredFields.every(field => {
    return (
      field in body &&
      (body as Record<string, unknown>)[field as string] !== undefined &&
      (body as Record<string, unknown>)[field as string] !== null &&
      (body as Record<string, unknown>)[field as string] !== ''
    )
  })
}
