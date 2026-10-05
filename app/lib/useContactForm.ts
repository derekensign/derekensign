'use client';

import { useState } from 'react';

export type ContactFormState = 'idle' | 'sending' | 'sent' | 'error';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

/** Same submit path as the live site: POST /api/contact, which relays to Formspree. */
export function useContactForm() {
  const [formState, setFormState] = useState<ContactFormState>('idle');
  const [formData, setFormData] = useState<ContactFormData>({ name: '', email: '', message: '' });

  const updateField = (field: keyof ContactFormData, value: string): void => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    setFormState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setFormState('sent');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return { formState, formData, updateField, handleSubmit };
}
