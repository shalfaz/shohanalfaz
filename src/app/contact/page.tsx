"use client";

import { FormEvent, useState } from "react";
import { FaCheck, FaCopy, FaGithub, FaLinkedinIn, FaLocationDot, FaPaperPlane } from "react-icons/fa6";
import { personal } from "@/data/portfolio";

export default function ContactPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const [mailtoDraft, setMailtoDraft] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Could not copy automatically. Please select and copy the email address.");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    setMailtoDraft(`mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setFormStatus("Your message is ready as a draft. Open it in your email app and send it to complete delivery.");
  };

  return (
    <div className="inner-page section-wrap contact-page">
      <header className="page-header">
        <p className="eyebrow"><span />Contact</p>
        <h1>Let&apos;s build something <em>meaningful.</em></h1>
        <p>For development opportunities, project conversations, or a professional introduction, reach out by email or through my connected profiles.</p>
      </header>

      <section className="contact-layout" aria-label="Contact Shohan">
        <article className="contact-form-card">
          <div className="contact-card-heading">
            <span>Get in touch</span>
            <h2>Send Me a Message</h2>
            <p>Fill in the details below and I&apos;ll prepare a message in your email app.</p>
          </div>
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            onChange={() => {
              setFormStatus("");
              setMailtoDraft("");
            }}
          >
            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" placeholder="What would you like to discuss?" required />
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={6} placeholder="Share a few details..." required />
              </div>
            </div>
            <div className="contact-form-footer">
              <button className="button button-primary contact-submit" type="submit">
                Prepare Message <FaPaperPlane aria-hidden="true" />
              </button>
              <span>All fields are required.</span>
            </div>
            {formStatus && (
              <p className="contact-form-status" role="status" aria-live="polite">
                {formStatus}{" "}
                {mailtoDraft && <a href={mailtoDraft}>Open email draft</a>}
              </p>
            )}
          </form>
        </article>

        <aside className="contact-sidebar">
          <section className="contact-info-card" aria-labelledby="contact-info-title">
            <div className="contact-card-heading">
              <span>Reach me directly</span>
              <h2 id="contact-info-title">Contact Info</h2>
            </div>
            <div className="contact-info-item">
              <span>Email</span>
              <div className="contact-email-row">
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
                <button className="copy-email-button" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
                  {copyStatus === "Email address copied." ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                </button>
              </div>
              {copyStatus && <p className="copy-email-status" role="status" aria-live="polite">{copyStatus}</p>}
            </div>
            <div className="contact-info-item">
              <span>Location</span>
              <p><FaLocationDot aria-hidden="true" />{personal.location}</p>
            </div>
          </section>

          <section className="contact-follow-card" aria-labelledby="contact-follow-title">
            <div className="contact-card-heading">
              <span>Connect online</span>
              <h2 id="contact-follow-title">Follow Me</h2>
            </div>
            <div className="contact-follow-links">
              <a href={personal.links.github} target="_blank" rel="noopener noreferrer" aria-label="Shohan on GitHub" title="GitHub">
                <FaGithub aria-hidden="true" /><span>GitHub</span>
              </a>
              <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Shohan on LinkedIn" title="LinkedIn">
                <FaLinkedinIn aria-hidden="true" /><span>LinkedIn</span>
              </a>
            </div>
          </section>
        </aside>
      </section>
    </div>
  );
}
