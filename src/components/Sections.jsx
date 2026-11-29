import { useState } from 'react';
import Icon from './Icon.jsx';
import { about, company, gallery, hero, quote, services, stats } from '../content.js';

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
      <div className="container">
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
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
          <p>{services.intro}</p>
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
          <p>{gallery.intro}</p>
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
        <div className="about__badge" aria-hidden="true">
          <span>EST.</span>
          <strong>88</strong>
          <span>Marion, IN</span>
        </div>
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
export function Quote() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    date: '',
    space: '',
    message: '',
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Where will you skate: ${form.location}`,
      `Target opening date: ${form.date}`,
      `Available space: ${form.space}`,
      '',
      form.message,
    ].join('\n');
    const subject = `Rink quote request from ${form.name || 'website'}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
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

        <form className="form" onSubmit={submit}>
          <div className="form__row">
            <label>
              Name
              <input required value={form.name} onChange={set('name')} autoComplete="name" />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={set('email')}
                autoComplete="email"
              />
            </label>
          </div>
          <div className="form__row">
            <label>
              Phone
              <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </label>
            <label>
              Target opening date
              <input type="date" value={form.date} onChange={set('date')} />
            </label>
          </div>
          <label>
            Where do you plan to skate?
            <input
              required
              placeholder="City, park, venue, or event"
              value={form.location}
              onChange={set('location')}
            />
          </label>
          <label>
            How much space do you have?
            <input placeholder="e.g. 60 ft x 100 ft" value={form.space} onChange={set('space')} />
          </label>
          <label>
            Anything else?
            <textarea rows="4" value={form.message} onChange={set('message')} />
          </label>
          <button type="submit" className="btn btn--primary btn--block">
            Send quote request
          </button>
          <p className="form__note">This opens your email app with your details filled in.</p>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <span className="brand__mark">
            <Icon name="snowflake" size={20} />
          </span>
          <span className="brand__name">
            ICE GAMES <span>88</span>
          </span>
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
