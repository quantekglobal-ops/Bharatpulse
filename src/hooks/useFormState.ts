import { useCallback, useState } from 'react'

export type FormErrors<Values> = Partial<Record<keyof Values, string>>

/** Field values and their messages. Changing a field clears its message, since it is being corrected. */
export function useFormState<Values extends object>(initial: Values) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<FormErrors<Values>>({})

  const setField = useCallback(<Field extends keyof Values>(field: Field, value: Values[Field]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))
  }, [])

  return { values, setValues, errors, setErrors, setField }
}

export const hasErrors = <Values,>(errors: FormErrors<Values>) => Object.values(errors).some(Boolean)
