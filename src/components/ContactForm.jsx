import { useRef, useState } from 'react';

/**
 * ============================================================================
 * TODO — CONNECT THIS FORM BEFORE LAUNCH
 * ============================================================================
 * This form is NOT wired to a backend yet. It validates input and then tells
 * the user plainly that it cannot send, pointing them at email/WhatsApp so the
 * enquiry is not lost.
 *
 * The previous version faked success: it overwrote the button text with
 * "Sent ✓" while sending nothing anywhere, so every enquiry was silently
 * dropped and the sender believed it had gone through.
 *
 * To activate, replace the marked block in handleSubmit() with a real call,
 * e.g. Web3Forms:
 *
 *   const res = await fetch('https://api.web3forms.com/submit', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *     body: JSON.stringify({
 *       access_key: import.meta.env.VITE_WEB3FORMS_KEY,
 *       name: values.name,
 *       email: values.email,
 *       phone: values.phone,
 *       company: values.company,
 *       budget: values.budget,
 *       message: values.message,
 *     }),
 *   });
 *   setStatus(res.ok ? 'success' : 'error');
 *
 * Keep the access key in .env as VITE_WEB3FORMS_KEY (and .env in .gitignore).
 * Note that any key shipped to the browser is public by nature — use a
 * provider-side domain allowlist so it cannot be reused elsewhere.
 * ============================================================================
 */

const LIMITS = {
  name: 80,
  email: 254,
  phone: 20,
  company: 100,
  message: 2000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{6,19}$/;

const BUILD_TYPES = ['Website', 'Mobile app', 'AI product', 'ERP / CRM', 'Something else'];
const BUDGET_OPTIONS = ['Under ₹50k', '₹50k – ₹2L', '₹2L – ₹5L', '₹5L+'];
const TIMELINES = ['ASAP', '1–3 months', 'Exploring'];

/**
 * A three-step project brief instead of a wall of fields:
 *   1. What are you building? (tap a chip)
 *   2. Budget + timeline (tap chips)
 *   3. Your details + message
 * Every step is one decision, which is why people finish it on a phone.
 * Validation and the honest "not connected yet" notice are unchanged —
 * the form still must not pretend a message was delivered.
 */
function FieldError({ name, message }) {
  if (!message) return null;
  return (
    <span className="field-error" id={`${name}-error`}>
      {message}
    </span>
  );
}

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Please enter at least 2 characters.';
  else if (name.length > LIMITS.name) errors.name = `Please keep this under ${LIMITS.name} characters.`;

  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';
  else if (email.length > LIMITS.email) errors.email = 'That email address is too long.';

  const phone = values.phone.trim();
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number, or leave this blank.';
  }
  if (values.company.trim().length > LIMITS.company) {
    errors.company = `Please keep this under ${LIMITS.company} characters.`;
  }
  const message = values.message.trim();
  if (!message) errors.message = 'Please tell us a little about the project.';
  else if (message.length < 10) errors.message = 'Please add a bit more detail (at least 10 characters).';
  else if (message.length > LIMITS.message) errors.message = `Please keep this under ${LIMITS.message} characters.`;
  return errors;
}

function Chips({ label, options, value, onPick }) {
  return (
    <fieldset className="brief-field">
      <legend>{label}</legend>
      <div className="brief-chips">
        {options.map(option => (
          <button
            key={option}
            type="button"
            className={`brief-chip${value === option ? ' on' : ''}`}
            aria-pressed={value === option}
            onClick={() => onPick(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [buildType, setBuildType] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | unconfigured
  const formRef = useRef(null);
  const statusRef = useRef(null);

  const next = () => {
    setStep(s => Math.min(s + 1, 2));
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handleSubmit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('website')) {
      setStatus('unconfigured');
      return;
    }
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      company: String(data.get('company') ?? ''),
      budget,
      buildType,
      timeline,
      message: String(data.get('message') ?? ''),
    };
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      const firstInvalid = formRef.current?.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }
    // TODO: replace with the real submission call (see header comment).
    setStatus('unconfigured');
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const fieldProps = name => ({
    id: name,
    name,
    maxLength: LIMITS[name],
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: () => {
      if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
    },
  });

  return (
    <form className="contact-form brief-form" data-reveal="up" onSubmit={handleSubmit} ref={formRef} noValidate>
      <div className="brief-head full">
        <span className="brief-step-label">Project brief — step {step + 1} of 3</span>
        <div className="brief-progress" aria-hidden="true">
          <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>
      </div>

      {step === 0 && (
        <div className="brief-pane full" key="s0">
          <Chips
            label="What are you building?"
            options={BUILD_TYPES}
            value={buildType}
            onPick={v => { setBuildType(v); setTimeout(next, 220); }}
          />
          <p className="brief-note">Pick one. It just helps us scope the reply — nothing is locked in.</p>
        </div>
      )}

      {step === 1 && (
        <div className="brief-pane full" key="s1">
          <Chips label="Rough budget" options={BUDGET_OPTIONS} value={budget} onPick={setBudget} />
          <Chips label="When do you want to start?" options={TIMELINES} value={timeline} onPick={setTimeline} />
          <div className="brief-nav">
            <button type="button" className="brief-back" onClick={() => setStep(0)}>← Back</button>
            <button type="button" className="submit-btn brief-next" disabled={!budget || !timeline} onClick={next}>
              Continue →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <>
          <p className="brief-summary full" key="summary">
            Building: <strong>{buildType || '—'}</strong> · Budget: <strong>{budget || '—'}</strong> · Start: <strong>{timeline || '—'}</strong>{' '}
            <button type="button" className="brief-edit" onClick={() => setStep(0)}>change</button>
          </p>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input type="text" placeholder="Your name" autoComplete="name" {...fieldProps('name')} />
            <FieldError name="name" message={errors.name} />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input type="email" placeholder="you@company.com" autoComplete="email" {...fieldProps('email')} />
            <FieldError name="email" message={errors.email} />
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
            <input type="tel" placeholder="+91" autoComplete="tel" {...fieldProps('phone')} />
            <FieldError name="phone" message={errors.phone} />
          </div>
          <div className="form-field">
            <label htmlFor="company">Company <span className="optional">(optional)</span></label>
            <input type="text" placeholder="Company name" autoComplete="organization" {...fieldProps('company')} />
            <FieldError name="company" message={errors.company} />
          </div>
          <div className="form-field full">
            <label htmlFor="message">Message</label>
            <textarea placeholder="What are you building?" rows={5} {...fieldProps('message')} />
            <FieldError name="message" message={errors.message} />
          </div>
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="brief-nav full">
            <button type="button" className="brief-back" onClick={() => setStep(1)}>← Back</button>
            <button className="submit-btn brief-next" type="submit">Send brief</button>
          </div>
        </>
      )}

      <div className="form-status" role="status" aria-live="polite" tabIndex={-1} ref={statusRef}>
        {status === 'unconfigured' && (
          <div className="form-notice">
            <strong>This form isn't connected yet.</strong>
            <p>
              Your details have not been sent. Please reach us directly at{' '}
              <a href="mailto:info@techyantra.org">info@techyantra.org</a> or on{' '}
              <a href="https://wa.me/918607492753" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{' '}
              and we'll reply within one business day.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
