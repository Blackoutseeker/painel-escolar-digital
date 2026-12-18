import { hasRequiredFields } from '@/utils/body-validation'

describe('hasRequiredFields', () => {
  const requiredFields = ['name', 'email'] as const

  it('should return true when all required fields exist', () => {
    const body = {
      name: 'John',
      email: 'john@example.com'
    }

    expect(hasRequiredFields(body, [...requiredFields])).toBe(true)
  })

  it('should return false if requiredFields is empty', () => {
    const body = {
      name: 'John',
      email: ''
    }

    expect(hasRequiredFields(body, [])).toBe(false)
  })

  it('should return false when a field is missing', () => {
    const body = {
      name: 'John'
    }

    expect(hasRequiredFields(body, [...requiredFields])).toBe(false)
  })

  it('should return false when body is null', () => {
    expect(hasRequiredFields(null, [...requiredFields])).toBe(false)
  })
})
