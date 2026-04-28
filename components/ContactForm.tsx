"use client";

import { useState } from "react";
import { ArrowIcon } from "./icons";

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Thanks — Mike will be in touch shortly.");
  };

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit}>
      <label>
        <span className="label">Name</span>
        <input type="text" name="name" autoComplete="name" />
      </label>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <label>
          <span className="label">Phone</span>
          <input type="tel" name="phone" autoComplete="tel" />
        </label>
        <label>
          <span className="label">Suburb</span>
          <input type="text" name="suburb" />
        </label>
      </div>
      <label>
        <span className="label">Email</span>
        <input type="email" name="email" autoComplete="email" />
      </label>
      <label>
        <span className="label">Tell me about the job</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Rough scope, address, timing, anything weird about access…"
        />
      </label>
      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
          flexWrap: "wrap",
          marginTop: 8,
        }}
      >
        <button type="submit" className="btn btn--primary">
          Send to Mike
          <ArrowIcon />
        </button>
        <span
          className="form-status"
          style={{ fontSize: 13, color: "var(--accent)" }}
        >
          {status}
        </span>
      </div>
    </form>
  );
}
