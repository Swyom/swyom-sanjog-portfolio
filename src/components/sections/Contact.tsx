import { type FormEvent, type ReactNode, useState } from 'react';
import { BriefcaseBusiness, CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { type ContactMessage, sendMessage } from '../../lib/contact';
import { SocialLinks } from '../layout/SocialLinks';

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type Errors = Partial<Record<keyof ContactMessage, string>>;

const FIELDS = ['name', 'email', 'phone', 'message'] as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

const validate = ({ name, email, phone, message }: ContactMessage): Errors => {
  const errors: Errors = {};
  if (!name) errors.name = 'Enter your name.';
  if (!email) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a full email address, like name@example.com.';
  if (phone && phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a full phone number, or leave this empty.';
  if (message.length < MIN_MESSAGE_LENGTH) errors.message = `Write a message of at least ${MIN_MESSAGE_LENGTH} characters.`;
  return errors;
};

const DETAILS = [
  { label: 'Email', icon: Mail, value: PROFILE.email, href: `mailto:${PROFILE.email}?subject=Portfolio%20inquiry` },
  { label: 'Phone', icon: Phone, value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s+/g, '')}` },
  { label: 'Location', icon: MapPin, value: PROFILE.location },
  { label: 'Availability', icon: BriefcaseBusiness, value: PROFILE.availability },
];

interface FieldProps {
  id: string;
  label: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}

const Field = ({ id, label, error, className, children }: FieldProps) => (
  <div className={className}>
    <label htmlFor={`contact-${id}`} className="label">
      {label}
    </label>
    {children}
    {error && (
      <p id={`contact-${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
        <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
);

export const Contact = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const [name, email, phone, message] = FIELDS.map((field) => String(data.get(field) ?? '').trim());
    const contactMessage = { name, email, phone, message };

    const nextErrors = validate(contactMessage);
    setErrors(nextErrors);
    const firstInvalid = FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('sending');
    const delivered = await sendMessage(contactMessage);
    setStatus(delivered ? 'sent' : 'failed');
    if (delivered) form.reset();
  };

  /** Props shared by every control; typing clears that field's error. */
  const control = (name: keyof ContactMessage) => ({
    id: `contact-${name}`,
    name,
    className: 'field',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    onInput: () => {
      if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <div className="reveal grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 className="text-title leading-[1.08] font-semibold tracking-[-0.03em] text-balance">Let’s build something together</h2>
            <p className="mt-4 max-w-[46ch] text-lg text-mute">
              Have a project in mind or want to collaborate? Send the details and your message goes straight to my inbox.
            </p>
            <dl className="mt-10 space-y-6">
              {DETAILS.map(({ label, icon: DetailIcon, value, href }) => (
                <div key={label} className="flex gap-4">
                  <DetailIcon className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-sm text-mute">{label}</dt>
                    <dd className="font-medium wrap-anywhere max-[19.5rem]:text-sm">
                      {href ? (
                        <a className="link-quiet" href={href}>
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>

          <form noValidate onSubmit={handleSubmit} className="card gap-6 p-5 sm:p-8">
            <Field id="name" label="Full name" error={errors.name}>
              <input {...control('name')} type="text" autoComplete="name" required />
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="email" label="Email" error={errors.email}>
                <input {...control('email')} type="email" autoComplete="email" required />
              </Field>
              <Field
                id="phone"
                error={errors.phone}
                label={
                  <>
                    WhatsApp number <span className="font-normal text-mute">(optional)</span>
                  </>
                }
              >
                <input {...control('phone')} type="tel" autoComplete="tel" />
              </Field>
            </div>
            <Field id="message" label="Message" error={errors.message} className="flex grow flex-col">
              <textarea {...control('message')} rows={6} required className="field min-h-40 grow resize-y" />
            </Field>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <button type="submit" className="btn btn-primary group w-full sm:w-auto" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <LoaderCircle className="size-4 shrink-0 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </>
                )}
              </button>
              <div role="status">
                {status === 'sent' && (
                  <p className="flex items-start gap-2">
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-available" aria-hidden="true" />
                    Message sent. Thank you, I’ll get back to you soon.
                  </p>
                )}
                {status === 'failed' && (
                  <p className="flex items-start gap-2 text-danger">
                    <CircleAlert className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    <span>
                      Your message wasn’t sent. Try again, or email{' '}
                      <a className="underline" href={`mailto:${PROFILE.email}`}>
                        {PROFILE.email}
                      </a>
                      .
                    </span>
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
