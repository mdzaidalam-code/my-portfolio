import { Mail } from "lucide-react"

import { profile, contactForm } from '../data/portfolio'
import { useEffect, useState } from "react";

const FORM_ID = contactForm.formspreeId;

export default function Contact() {
    const [status, setStatus] = useState("idle");

        useEffect(() => {
            if (status !== "success" && status !== "error") return;

            const timer = setTimeout(() => setStatus("idle"), 5000); // 5000 ms = 5 seconds
            return () => clearTimeout(timer);
        }, [status]);
    

    async function handleSubmit(e) {
        e.preventDefault();

        setStatus("sending");

        const form = e.currentTarget;

        try {
            const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {

                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
            })
            if (!res.ok) throw new Error("Request Failed");
            form.reset();
            setStatus("success")
        }
        catch {
            setStatus("error")
        }
    }

    const inputClass =
        "w-full rounded-md border border-line bg-midnight-soft px-4 py-3 text-slate-100 placeholder-slate-600 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/40 focus:ring-offset-2 focus:ring-offset-midnight";

    return (
        <section id="contact" className="px-6 py-24 border-b border-line">
            <div className="mx-auto max-w-6xl">
                <h2 className='text-3xl font-semibold text-emerald-400 font-mono' >
                    05.<span className='text-white'> Contact Me</span>
                </h2>
                <div className='mt-2 w-24 h-px bg-linear-to-r from-emerald-400 to-transparent' />

                <div className="mt-10 grid gap-10 md:grid-cols-5">
                    <div className="md:col-span-2 space-y-6">
                        <p className="text-slate-400 leading-relaxed">
                            {contactForm.message}
                        </p>

                        <a href={`mailto:${profile.email}`} className="inline-flex gap-5 items-center text-emerald-500 hover:text-emerald-400" >
                            <Mail size={20} /> {profile.email}
                        </a>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 md:col-span-3">
                        <input name="name" required placeholder="Your name" className={inputClass} />
                        <input name="email" type="email" required placeholder="Your email" className={inputClass} />
                        <textarea name="message" required placeholder="Your message" rows={5} className={inputClass} />

                        <button type="submit" disabled={status === "sending"} className="glow-emerald px-6 py-3 rounded-md text-midnight bg-emerald-500 font-medium transition hover:bg-emerald-400 disabled:opacity-60">
                            {status === "sending" ? "Sending..." : "Send Message"}
                        </button>

                        {status === "success" && (
                            <p className="text-sm text-cyan-500">
                                {contactForm.sent_message}
                            </p>
                        )}

                        {status === "error" && (
                            <p className="text-sm text-red-500">
                                {contactForm.failed_message}
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )

}