import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import type { EnquiryFormData, EnquiryFormErrors } from '../types';
import { submitEnquiry } from '../api/enquiry';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9\s-]{7,15}$/;

const initialFormData: EnquiryFormData = { name: '', email: '', phone: '' };

function validate(data: EnquiryFormData): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(data.phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  return errors;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

function RegistrationForm() {
  const [formData, setFormData] = useState<EnquiryFormData>(initialFormData);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const handleChange =
    (field: keyof EnquiryFormData) => (e: ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setServerMessage('');

    try {
      const result = await submitEnquiry(formData);
      setStatus('success');
      setServerMessage(result.message);
      setFormData(initialFormData);
    } catch (err) {
      setStatus('error');
      setServerMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <section id="register" className="bg-ink py-20 text-paper">
        <div className="mx-auto max-w-xl px-6 text-center lg:px-8">
          <CheckCircle2 className="mx-auto h-12 w-12 text-servo" />
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">You're on the list!</h2>
          <p className="mt-3 text-paper/75">{serverMessage}</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-8 font-mono text-sm text-spark underline underline-offset-4"
          >
            Submit another enquiry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="bg-ink py-20 text-paper">
      <div className="mx-auto max-w-xl px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs tracking-widest text-spark">REGISTER</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Reserve Your Seat</h2>
          <p className="mt-3 text-paper/70">
            Fill in your details and our team will reach out with the next steps.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
          <div>
            <label htmlFor="name" className="font-mono text-xs tracking-wide text-paper/60">
              NAME
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              placeholder="Parent or child's full name"
              className={`mt-2 w-full rounded-lg border bg-paper/5 px-4 py-3 text-paper placeholder:text-paper/30 focus:outline-none focus:ring-2 focus:ring-spark ${
                errors.name ? 'border-red-400' : 'border-paper/20'
              }`}
            />
            {errors.name && <p className="mt-1.5 text-sm text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="font-mono text-xs tracking-wide text-paper/60">
              EMAIL
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
              className={`mt-2 w-full rounded-lg border bg-paper/5 px-4 py-3 text-paper placeholder:text-paper/30 focus:outline-none focus:ring-2 focus:ring-spark ${
                errors.email ? 'border-red-400' : 'border-paper/20'
              }`}
            />
            {errors.email && <p className="mt-1.5 text-sm text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="font-mono text-xs tracking-wide text-paper/60">
              PHONE NUMBER
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange('phone')}
              placeholder="+91 98765 43210"
              className={`mt-2 w-full rounded-lg border bg-paper/5 px-4 py-3 text-paper placeholder:text-paper/30 focus:outline-none focus:ring-2 focus:ring-spark ${
                errors.phone ? 'border-red-400' : 'border-paper/20'
              }`}
            />
            {errors.phone && <p className="mt-1.5 text-sm text-red-400">{errors.phone}</p>}
          </div>

          {status === 'error' && (
            <p className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">
              {serverMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-spark px-6 py-3.5 font-display text-base font-semibold text-ink transition hover:bg-spark/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
            {status === 'loading' ? 'Submitting...' : 'Submit Registration'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default RegistrationForm;