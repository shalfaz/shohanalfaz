"use client";

import { FormEvent, useState } from "react";
import { FaCheck, FaCopy, FaGithub, FaLinkedinIn, FaLocationDot, FaPaperPlane } from "react-icons/fa6";
import { personal } from "@/data/portfolio";

export function HomeContactSection() {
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
    const message = String(formData.get("message") ?? "").trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    setMailtoDraft(`mailto:${personal.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(body)}`);
    setFormStatus("Your message is ready as a draft. Open it in your email app to send.");
  };

  return (
    <section className="section-wrap home-contact-preview" aria-labelledby="home-contact-title">
      <header className="home-contact-heading">
        <p className="eyebrow"><span />Get In Touch</p>
        <h2 id="home-contact-title">Let&apos;s talk about your project.</h2>
      </header>
      <div className="contact-layout home-contact-layout">
        <article className="contact-form-card">
          <div className="contact-card-heading">
            <span>Send a message</span>
            <h3>How can I help?</h3>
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
                <label htmlFor="home-contact-name">Name</label>
                <input id="home-contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
              </div>
              <div className="contact-field">
                <label htmlFor="home-contact-email">Email</label>
                <input id="home-contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="home-contact-message">Message</label>
                <textarea id="home-contact-message" name="message" rows={4} placeholder="Share a few details..." required />
              </div>
            </div>
            <div className="contact-form-footer">
              <button className="button button-primary contact-submit" type="submit">
                Submit <FaPaperPlane aria-hidden="true" />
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
          <section className="contact-info-card" aria-labelledby="home-contact-info-title">
            <div className="contact-card-heading">
              <span>Reach me directly</span>
              <h3 id="home-contact-info-title">Contact Info</h3>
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

          <section className="contact-follow-card" aria-labelledby="home-contact-social-title">
            <div className="contact-card-heading">
              <span>Connect online</span>
              <h3 id="home-contact-social-title">Social Links</h3>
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
      </div>
    </section>
  );
}
