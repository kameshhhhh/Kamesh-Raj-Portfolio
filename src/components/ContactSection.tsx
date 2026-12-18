import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';

const SERVICE_OPTIONS = [
  'Digital Marketing Strategy',
  'Social Media Management',
  'Performance Marketing & Paid Ads',
  'Website / E-commerce Development',
  'SEO & Search Marketing',
  'Creative Production & Content',
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (type: 'email' | 'phone', value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.message.trim()) {
      setError('Please share a brief overview of your project or goal.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:kameshraj246@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${formData.service} — ${formData.brand || formData.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nBrand: ${formData.brand}\nService: ${formData.service}\n\n${formData.message}`
  )}`;

  return (
    <footer id="contact" className="bg-[#050505] pt-20 lg:pt-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 pb-20 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Closing Statement & Direct Contact */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                Contact
              </p>
              <h2 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-[#F4F0ED] sm:text-6xl lg:text-7xl text-balance">
                Have Something{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Worth Building?
                </span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#B8B2AC]">
                Let&apos;s turn your next idea into something impactful. Available
                for senior marketing leadership, brand retainers, e-commerce
                launches, and performance campaigns in Dubai and internationally.
              </p>

              {/* Direct Contact Channels */}
              <div className="mt-10 divide-y divide-[#F4F0ED]/10 border-t border-b border-[#F4F0ED]/10">
                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#FF3B0A]" />
                    <a
                      href="mailto:kameshraj246@gmail.com"
                      className="text-sm font-medium text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors"
                    >
                      kameshraj246@gmail.com
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'kameshraj246@gmail.com')}
                    className="inline-flex items-center gap-1.5 text-xs text-[#9A948E] hover:text-[#F4F0ED] transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF3B0A]" />
                        <span className="text-[#FF3B0A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#FF3B0A]" />
                    <a
                      href="tel:+971547844198"
                      className="text-sm font-medium text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors tabular-nums"
                    >
                      +971 54 784 4198
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', '+971 54 784 4198')}
                    className="inline-flex items-center gap-1.5 text-xs text-[#9A948E] hover:text-[#F4F0ED] transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF3B0A]" />
                        <span className="text-[#FF3B0A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <MapPin className="h-4 w-4 text-[#FF3B0A]" />
                  <span className="text-sm text-[#D0CAC4]">
                    Dubai, United Arab Emirates
                  </span>
                </div>
              </div>

              {/* Social Links Placeholders */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="text-[#F4F0ED]/20" aria-hidden="true">
                  /
                </span>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors"
                >
                  <span>Instagram Profile</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-6">
            <Reveal delayMs={80}>
              <div className="border border-[#F4F0ED]/12 bg-[#111111] p-6 sm:p-10">
                {submitted ? (
                  <div className="py-8">
                    <span className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                      Inquiry Ready
                    </span>
                    <h3 className="mt-3 font-display text-4xl tracking-tight text-[#F4F0ED]">
                      Thank you, {formData.name}.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D0CAC4]">
                      Your project brief for{' '}
                      <span className="text-[#F4F0ED] font-medium">
                        {formData.service}
                      </span>{' '}
                      has been recorded. You can also launch your email client
                      directly below to send it straight to Kamesh&apos;s inbox.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <a
                        href={mailtoHref}
                        className="inline-flex h-11 items-center gap-2 bg-[#FF3B0A] px-6 text-xs font-semibold text-[#F4F0ED] transition-colors hover:bg-[#e23206]"
                      >
                        <span>Send via Email App</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            brand: '',
                            service: SERVICE_OPTIONS[0],
                            message: '',
                          });
                        }}
                        className="inline-flex h-11 items-center border border-[#F4F0ED]/20 px-5 text-xs font-medium text-[#D0CAC4] hover:border-[#F4F0ED] hover:text-[#F4F0ED]"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex items-baseline justify-between border-b border-[#F4F0ED]/10 pb-4">
                      <h3 className="font-display text-2xl tracking-tight text-[#F4F0ED]">
                        Start a Conversation
                      </h3>
                      <span className="font-editorial-italic text-base text-[#FF3B0A]">
                        Let&apos;s talk
                      </span>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="border border-[#FF3B0A]/50 bg-[#FF3B0A]/10 px-4 py-3 text-xs font-medium text-[#F4F0ED]"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#A8A29C]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Full name"
                          className="mt-2 h-11 w-full border border-[#F4F0ED]/15 bg-[#050505] px-3.5 text-sm text-[#F4F0ED] placeholder:text-[#5E5A56] focus:border-[#FF3B0A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#A8A29C]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className="mt-2 h-11 w-full border border-[#F4F0ED]/15 bg-[#050505] px-3.5 text-sm text-[#F4F0ED] placeholder:text-[#5E5A56] focus:border-[#FF3B0A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-brand"
                          className="block text-xs font-medium text-[#A8A29C]"
                        >
                          Brand / Company
                        </label>
                        <input
                          id="contact-brand"
                          type="text"
                          value={formData.brand}
                          onChange={(e) =>
                            setFormData({ ...formData, brand: e.target.value })
                          }
                          placeholder="Company or project name"
                          className="mt-2 h-11 w-full border border-[#F4F0ED]/15 bg-[#050505] px-3.5 text-sm text-[#F4F0ED] placeholder:text-[#5E5A56] focus:border-[#FF3B0A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-medium text-[#A8A29C]"
                        >
                          Primary Focus
                        </label>
                        <select
                          id="contact-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({ ...formData, service: e.target.value })
                          }
                          className="mt-2 h-11 w-full border border-[#F4F0ED]/15 bg-[#050505] px-3.5 text-sm text-[#F4F0ED] focus:border-[#FF3B0A] focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#A8A29C]"
                      >
                        Project Overview *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share your goals, timeline, and target market..."
                        className="mt-2 w-full border border-[#F4F0ED]/15 bg-[#050505] p-3.5 text-sm text-[#F4F0ED] placeholder:text-[#5E5A56] focus:border-[#FF3B0A] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex h-12 items-center gap-2 bg-[#FF3B0A] px-7 text-sm font-semibold text-[#F4F0ED] transition-colors hover:bg-[#e23206] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B0A]"
                      >
                        <span>Let&apos;s Talk</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      <span className="text-xs text-[#9A948E]">
                        Direct response from Dubai, UAE
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Dramatic Visual Transition Into Quiet Editorial Footer */}
        <div className="border-t border-[#F4F0ED]/10 py-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-4xl tracking-tight text-[#FF3B0A] sm:text-5xl">
                LET&apos;S WORK TOGETHER
              </p>
              <p className="mt-1 text-xs text-[#9A948E]">
                Kamesh Raj · Digital Marketing Strategist &amp; Creative
                Professional · Dubai, UAE
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#9A948E]">
              <a href="#home" className="hover:text-[#F4F0ED] transition-colors">
                Top
              </a>
              <a href="#about" className="hover:text-[#F4F0ED] transition-colors">
                About
              </a>
              <a
                href="#expertise"
                className="hover:text-[#F4F0ED] transition-colors"
              >
                Expertise
              </a>
              <a href="#work" className="hover:text-[#F4F0ED] transition-colors">
                Work
              </a>
              <a
                href="#results"
                className="hover:text-[#F4F0ED] transition-colors"
              >
                Results
              </a>
              <span>© {new Date().getFullYear()} Kamesh Raj</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
