import { useReducer, useCallback, useState } from 'react';

export interface BookingFormState {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  message: string;
  eventDate: string;
  budget: string;
}

export interface FormErrors {
  [key: string]: string;
}

type BookingFormAction =
  | { type: 'SET_FIELD'; field: keyof BookingFormState; value: string }
  | { type: 'SET_ERRORS'; errors: FormErrors }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'RESET_FORM' }
  | { type: 'SET_COUNTRY'; countryCode: string };

const initialState: BookingFormState = {
  name: '',
  email: '',
  phone: '',
  countryCode: 'ET',
  message: '',
  eventDate: '',
  budget: '',
};

function bookingFormReducer(
  state: BookingFormState,
  action: BookingFormAction
): BookingFormState {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET_FORM':
      return initialState;
    case 'SET_COUNTRY':
      return { ...state, countryCode: action.countryCode, phone: '' };
    default:
      return state;
  }
}

/**
 * Enterprise hook for booking form management
 * Centralizes state logic, reduces re-renders with useReducer
 * Provides error management and form reset
 */
export function useBookingForm(onReset?: () => void) {
  const [formState, dispatch] = useReducer(bookingFormReducer, initialState);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = useCallback(
    (field: keyof BookingFormState, value: string) => {
      dispatch({ type: 'SET_FIELD', field, value });
      // Clear error for this field when user starts typing
      if (formErrors[field]) {
        setFormErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          return updated;
        });
      }
    },
    [formErrors]
  );

  const setCountry = useCallback((countryCode: string) => {
    dispatch({ type: 'SET_COUNTRY', countryCode });
  }, []);

  const setErrors = useCallback((errors: FormErrors) => {
    setFormErrors(errors);
  }, []);

  const clearErrors = useCallback(() => {
    setFormErrors({});
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET_FORM' });
    setFormErrors({});
    onReset?.();
  }, [onReset]);

  return {
    formState,
    formErrors,
    isSubmitting,
    setField,
    setCountry,
    setErrors,
    clearErrors,
    reset,
    setIsSubmitting,
  };
}
