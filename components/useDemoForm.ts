'use client';

import { useCallback, type FormEvent } from 'react';
import { sayThanks } from '@/components/ThankYou';

/**
 * Every form on this sample site ends in the same thank-you window. Nothing is sent.
 * Pass `onReset` to clear any React state that mirrors form fields, since form.reset() only clears the DOM.
 */
export function useDemoForm({ onReset }: { onReset?: () => void } = {}) {
  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      sayThanks(e.currentTarget);
      onReset?.();
    },
    [onReset],
  );
  return { handleSubmit };
}
