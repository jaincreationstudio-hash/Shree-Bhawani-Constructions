import React, { useState } from 'react';
import { ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/shreeBhawaniData';

const PROJECT_TYPES = ['Residential', 'Commercial', 'Renovation', 'Interior', 'Other'] as const;

export const ContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<(typeof PROJECT_TYPES)[number]>('Residential');
  const [projectLocation, setProjectLocation] = useState('');
  const [requirements, setRequirements] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const buildWhatsAppMessage = () => {
    return [
      `Hello ${COMPANY_INFO.firmName},`,
      '',
      '*Project Enquiry*',
      `Full Name: ${fullName.trim()}`,
      `Contact Number: ${contactNumber.trim()}`,
      `Email Address: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Project Location: ${projectLocation.trim()}`,
      `Requirements: ${requirements.trim()}`,
    ].join('\n');
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappIntl}?text=${encodeURIComponent(
    buildWhatsAppMessage(),
  )}`;

  const handleSubmitClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!fullName.trim()) {
      e.preventDefault();
      setValidationError('Please enter your full name.');
      return;
    }
    const digitsOnly = contactNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      e.preventDefault();
      setValidationError('Please enter a valid 10-digit contact number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      e.preventDefault();
      setValidationError('Please enter a valid email address.');
      return;
    }
    if (!projectLocation.trim()) {
      e.preventDefault();
      setValidationError('Please enter your project location.');
      return;
    }
    if (!requirements.trim()) {
      e.preventDefault();
      setValidationError('Please describe your project requirements before submitting via WhatsApp.');
      return;
    }
    setValidationError(null);
  };

  return (
    <div className="py-20 md:py-28 bg-[#F3F0EA] text-[#1E1D1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="pb-8 border-b border-[#1E1D1A]/12 max-w-3xl">
          <p className="text-xs font-sb-mono text-[#9A5B2F]">Office &amp; Project Enquiry</p>
          <h2 className="mt-3 font-sb-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E1D1A]">
            Contact Us
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT SIDE — COMPANY INFORMATION + GOOGLE MAPS DIRECTIONS */}
          <div className="lg:col-span-5 border border-[#1E1D1A]/12 bg-[#FAF7F2] p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-sb-mono text-[#9A5B2F]">Company Information</p>
                <h2 className="mt-2 font-sb-display text-2xl sm:text-3xl font-bold text-[#1E1D1A]">
                  {COMPANY_INFO.firmName}
                </h2>
                <p className="mt-1.5 text-sm text-[#5A5349]">
                  {COMPANY_INFO.engineerName} &amp; {COMPANY_INFO.architectName}
                </p>
              </div>

              <dl className="divide-y divide-[#1E1D1A]/12 border-t border-[#1E1D1A]/12 text-sm">
                <div className="py-3.5">
                  <dt className="text-xs font-sb-mono text-[#5A5349]">Engineer</dt>
                  <dd className="mt-1 font-medium text-[#1E1D1A]">{COMPANY_INFO.engineerName}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-sb-mono text-[#5A5349]">Architect</dt>
                  <dd className="mt-1 font-medium text-[#1E1D1A]">{COMPANY_INFO.architectName}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-sb-mono text-[#5A5349]">Complete Office Address</dt>
                  <dd className="mt-1 leading-relaxed text-[#1E1D1A]">
                    {COMPANY_INFO.officeAddress}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-sb-mono text-[#5A5349]">Office Location</dt>
                  <dd className="mt-1 font-medium text-[#1E1D1A]">{COMPANY_INFO.officeLocation}</dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-sb-mono text-[#5A5349]">Email Address</dt>
                  <dd className="mt-1 font-medium text-[#1E1D1A]">
                    <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline break-all">
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs font-sb-mono text-[#5A5349]">Contact Number</dt>
                    <dd className="mt-1 font-medium tabular-nums text-[#1E1D1A]">
                      <a
                        href={`tel:+91${COMPANY_INFO.contactNumber}`}
                        className="hover:underline"
                      >
                        {COMPANY_INFO.contactNumber}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-sb-mono text-[#5A5349]">WhatsApp Number</dt>
                    <dd className="mt-1 font-medium tabular-nums text-[#1E1D1A]">
                      +91 {COMPANY_INFO.whatsappNumber}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#1E1D1A]/12">
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-5 text-xs sm:text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2.5 transition-colors bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>GET DIRECTIONS TO OUR OFFICE</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE — PROJECT ENQUIRY FORM + WHATSAPP SUBMISSION */}
          <div className="lg:col-span-7 border border-[#1E1D1A]/12 bg-[#FAF7F2] p-7 sm:p-9 md:p-10">
            <div className="mb-7">
              <h2 className="font-sb-display text-3xl sm:text-4xl font-bold text-[#1E1D1A]">
                Let&apos;s Build Your Dream Space
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#5A5349]">
                Planning to build your dream home or commercial space? Share your requirements with
                us. Our team will get in touch with you.
              </p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-sb-mono text-[#5A5349] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#1E1D1A]/12 bg-[#F3F0EA] text-[#1E1D1A] focus:outline-none focus:border-current"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-sb-mono text-[#5A5349] mb-1.5"
                  >
                    Contact Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={contactNumber}
                    onChange={(e) => {
                      setContactNumber(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#1E1D1A]/12 bg-[#F3F0EA] text-[#1E1D1A] focus:outline-none focus:border-current"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-sb-mono text-[#5A5349] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#1E1D1A]/12 bg-[#F3F0EA] text-[#1E1D1A] focus:outline-none focus:border-current"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-sb-mono text-[#5A5349] mb-1.5"
                  >
                    Project Type *
                  </label>
                  <select
                    id="contact-project-type"
                    value={projectType}
                    onChange={(e) =>
                      setProjectType(e.target.value as (typeof PROJECT_TYPES)[number])
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#1E1D1A]/12 bg-[#F3F0EA] text-[#1E1D1A] focus:outline-none focus:border-current"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-location"
                  className="block text-xs font-sb-mono text-[#5A5349] mb-1.5"
                >
                  Project Location *
                </label>
                <input
                  id="contact-location"
                  type="text"
                  required
                  value={projectLocation}
                  onChange={(e) => {
                    setProjectLocation(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="City, locality, or layout name (e.g., Sedam Road, Kalaburagi)"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#1E1D1A]/12 bg-[#F3F0EA] text-[#1E1D1A] focus:outline-none focus:border-current"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-requirements"
                  className="block text-xs font-sb-mono text-[#5A5349] mb-1.5"
                >
                  Your Requirements *
                </label>
                <textarea
                  id="contact-requirements"
                  rows={5}
                  required
                  value={requirements}
                  onChange={(e) => {
                    setRequirements(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="I have a 30 x 40 residential plot. I am planning to construct a G+1 independent house and would like to discuss the architectural design and construction requirements."
                  className="w-full px-3.5 py-3 text-sm leading-relaxed border border-[#1E1D1A]/12 bg-[#F3F0EA] text-[#1E1D1A] focus:outline-none focus:border-current resize-y"
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-medium text-[#DC2626]">
                  {validationError}
                </p>
              )}

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSubmitClick}
                  className="w-full py-4 px-6 text-xs sm:text-sm font-semibold tracking-wide bg-[#16A34A] hover:bg-[#15803D] text-white transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>SUBMIT ENQUIRY VIA WHATSAPP</span>
                </a>
                <p className="mt-2.5 text-xs text-[#5A5349]">
                  Opens WhatsApp directly to{' '}
                  <span className="font-sb-mono text-[#1E1D1A]">
                    +91 {COMPANY_INFO.whatsappNumber}
                  </span>{' '}
                  with your complete formatted enquiry ready to review and send.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
