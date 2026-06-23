"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const topic = String(formData.get("topic") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`THE ISMA support: ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    );

    setSubmitted(true);
    window.location.href = `mailto:hello@theisma.co.uk?subject=${subject}&body=${body}`;
  };

  return (
    <form
      className="rounded-[2rem] bg-white p-6 shadow-[0_24px_70px_rgba(47,74,61,0.12)] md:p-8"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-[#222222]">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-2 h-12 w-full rounded-2xl border border-[#2F4A3D]/15 bg-[#F8F4EC]/55 px-4 text-sm outline-none transition focus:border-[#2F4A3D]"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-[#222222]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 h-12 w-full rounded-2xl border border-[#2F4A3D]/15 bg-[#F8F4EC]/55 px-4 text-sm outline-none transition focus:border-[#2F4A3D]"
          />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="topic" className="text-sm font-medium text-[#222222]">
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          className="mt-2 h-12 w-full rounded-2xl border border-[#2F4A3D]/15 bg-[#F8F4EC]/55 px-4 text-sm outline-none transition focus:border-[#2F4A3D]"
        >
          <option>Product question</option>
          <option>Delivery</option>
          <option>Returns</option>
          <option>Wholesale or partnership</option>
        </select>
      </div>
      <div className="mt-4">
        <label htmlFor="message" className="text-sm font-medium text-[#222222]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full rounded-2xl border border-[#2F4A3D]/15 bg-[#F8F4EC]/55 px-4 py-3 text-sm outline-none transition focus:border-[#2F4A3D]"
        />
      </div>
      <Button type="submit" className="mt-5 w-full sm:w-auto">
        Send message
      </Button>
      {submitted ? (
        <p className="mt-4 text-sm font-medium text-[#2F4A3D]">
          Your email app should open with the message ready to send to customer
          care.
        </p>
      ) : null}
    </form>
  );
}
