'use client';

import { FormEvent } from 'react';
import { business } from '@/content/site';

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const phone = String(data.get('phone') || '');
    const type = String(data.get('projectType') || 'Project');
    const details = String(data.get('details') || '');
    const body = [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, `Project type: ${type}`, '', details].join('\n');
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(`New ${type} inquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="sr-only" htmlFor="name">Name</label>
      <input id="name" name="name" required placeholder="Name" className="contact-field" />
      <label className="sr-only" htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required placeholder="Email" className="contact-field" />
      <label className="sr-only" htmlFor="phone">Phone</label>
      <input id="phone" name="phone" type="tel" placeholder="Phone" className="contact-field" />
      <label className="sr-only" htmlFor="projectType">Project type</label>
      <select id="projectType" name="projectType" className="contact-field appearance-none">
        <option>Residential furnishing</option>
        <option>Hospitality project</option>
        <option>Custom furniture</option>
        <option>Trade collaboration</option>
      </select>
      <label className="sr-only" htmlFor="details">Tell us about your project</label>
      <textarea id="details" name="details" required rows={6} placeholder="Tell us about your project" className="contact-field resize-y" />
      <button type="submit" className="bg-olive px-9 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-ink">Send message</button>
    </form>
  );
}
