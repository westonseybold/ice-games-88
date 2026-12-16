import { useState } from 'react';
import Icon from './Icon.jsx';
import { about, company, gallery, hero, quote, services } from '../content.js';

// Hide an image that fails to load so the gradient behind it shows instead.
const hideOnError = (e) => {
  e.currentTarget.style.display = 'none';
};

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media">
        <img src={hero.image} alt={hero.imageAlt} fetchpriority="high" onError={hideOnError} />
      </div>
      <div className="container hero__content">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero__text">{hero.text}</p>
        <div className="hero__actions">
          <a href={hero.cta.href} className="btn btn--primary">
            {hero.cta.label}
          </a>
          <a href={hero.secondary.href} className="btn btn--ghost">
            {hero.secondary.label}
          </a>
        </div>
        <p className="hero__caption">
          <Icon name="pin" size={16} /> {hero.caption}
        </p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">Rink services</p>
          <h2>{services.title}</h2>
          <p className="section__intro">{services.intro}</p>
        </header>
        <div className="cards">
          {services.items.map((item, i) => (
            <article className="card" key={item.title}>
              <div className="card__icon">
                <Icon name={item.icon} size={28} />
              </div>
              <span className="card__step">0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section className="section section--alt" id="rinks">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">Rink gallery</p>
          <h2>{gallery.title}</h2>
        </header>
        <div className="gallery">
          {gallery.items.map((item) => (
            <figure className="gallery__item" key={item.name}>
              <div className="gallery__img">
                <img src={item.image} alt={item.alt} loading="lazy" onError={hideOnError} />
              </div>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.place}</span>
                {item.credit && (
                  <a href={item.credit.href} target="_blank" rel="noopener noreferrer">
                    {item.credit.label}
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <figure className="about__photo">
          <img src={about.photo.src} alt={about.photo.alt} width="296" height="371" loading="lazy" />
          <figcaption>{about.photo.caption}</figcaption>
        </figure>
        <div>
          <p className="eyebrow">About us</p>
          <h2>{about.title}</h2>
          {about.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <ul className="chips">
            {about.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// The form has no backend yet: on submit it opens the visitor's email app
// with the details filled in. Swap for a form service (Formspree, Cloudflare
// Pages Function, etc.) if you want submissions without an email client.
const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois',
  'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts',
  'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
  'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
];

export function Quote() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    space: '',
    message: '',
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  // 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [startedAt] = useState(() => Date.now());

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot, startedAt }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || '');
      setStatus('sent');
    } catch (err) {
      setError(err.message || 'Sorry, your request could not be sent.');
      setStatus('error');
    }
  };

  return (
    <section className="section section--dark" id="quote">
      <div className="container quote">
        <div className="quote__intro">
          <p className="eyebrow">Request a quote</p>
          <h2>{quote.title}</h2>
          <p>{quote.text}</p>
          <ul className="contact-list">
            <li>
              <Icon name="mail" size={20} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <Icon name="phone" size={20} />
              <a href={company.phoneHref}>{company.phone}</a>
            </li>
            <li>
              <Icon name="pin" size={20} />
              <span>{company.location}</span>
            </li>
          </ul>
        </div>

        {status === 'sent' ? (
          <div className="form form--sent" role="status">
            <h3>Thanks, {form.firstName}!</h3>
            <p>
              Your quote request is on its way. We'll get back to you at {form.email} soon. Need us sooner? Call{' '}
              <a href={company.phoneHref}>{company.phone}</a>.
            </p>
          </div>
        ) : (
        <form className="form" onSubmit={submit}>
          {/* Hidden from people; bots that fill it in are ignored. */}
          <label className="form__hp" aria-hidden="true">
            Website
            <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
          <div className="form__row">
            <label>
              First name
              <input required value={form.firstName} onChange={set('firstName')} autoComplete="given-name" />
            </label>
            <label>
              Last name
              <input required value={form.lastName} onChange={set('lastName')} autoComplete="family-name" />
            </label>
          </div>
          <div className="form__row">
            <label>
              Email
              <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
            </label>
            <label>
              Phone
              <input required type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </label>
          </div>
          <div className="form__row">
            <label>
              City
              <input required value={form.city} onChange={set('city')} autoComplete="address-level2" />
            </label>
            <label>
              State
              <select required value={form.state} onChange={set('state')} autoComplete="address-level1">
                <option value="" disabled>
                  Select a state
                </option>
                {US_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="form__row form__row--notes">
            <label>
              Space details
              <textarea
                required
                rows="3"
                placeholder="Size of the area, surface, indoor or outdoor"
                value={form.space}
                onChange={set('space')}
              />
            </label>
            <label>
              <span>
                Additional info <span className="form__optional">(optional)</span>
              </span>
              <textarea rows="3" value={form.message} onChange={set('message')} />
            </label>
          </div>
          <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send quote request'}
          </button>
          {status === 'error' ? (
            <p className="form__note form__note--error" role="alert">
              {error} You can also email <a href={`mailto:${company.email}`}>{company.email}</a> or call{' '}
              <a href={company.phoneHref}>{company.phone}</a>.
            </p>
          ) : (
            <p className="form__note">We'll get back to you by email or phone.</p>
          )}
        </form>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <img className="brand__logo" src="/images/logo-light.webp" alt="Ice Games 88" width="289" height="161" />
        </div>
        <div className="footer__links">
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={company.phoneHref}>{company.phone}</a>
        </div>
        <p className="footer__legal">
          © {new Date().getFullYear()} {company.legalName} · {company.location}
        </p>
      </div>
    </footer>
  );
}
