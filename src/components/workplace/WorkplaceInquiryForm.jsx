import React, { useState } from 'react';
import { Send, CheckCircle2, Building, Mail, Phone, User, MapPin, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { siteConfig } from '../../data/siteConfig';
import { sendEnquiryEmail } from '../../utils/sendEnquiryEmail';

export default function WorkplaceInquiryForm({ preselectedTopic }) {
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    teamSize: '5-15 learners',
    trainingArea: preselectedTopic || 'HSE & Occupational Safety',
    deliveryMode: 'On-Site (At Client Location)',
    requirements: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const result = await sendEnquiryEmail({
      name: `${formData.contactPerson} (${formData.organizationName})`,
      email: formData.email,
      phone: formData.phone,
      topic: `Corporate Proposal — ${formData.trainingArea}`,
      message: `Company: ${formData.organizationName}\nCohort Size: ${formData.teamSize}\nDelivery Mode: ${formData.deliveryMode}\nObjectives: ${formData.requirements || 'N/A'}`,
    });
    setSending(false);
    if (result?.rateLimited) return;
    setSubmitted(true);
    toast.success('Thanks for reaching us! Proposal will be sent within 1 business day.');
  };

  return (
    <section id="corporate-form" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Astutis "Ready to Talk? / Find Your Perfect Fit" Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Corporate Advisory Details */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                READY TO TALK?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Find the Right Solution for Your Team
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Share your training or compliance objectives and our enterprise accounts desk in Islamabad will prepare a tailored syllabus, cohort schedule, and tax-compliant commercial quotation within 24 business hours.
            </p>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-2xs">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                CORPORATE ENQUIRIES DESK
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0F7BFF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Telephone:</strong>{' '}
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-[#0F7BFF] font-semibold">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0F7BFF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Email:</strong>{' '}
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-[#0F7BFF] font-semibold">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0F7BFF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Headquarters:</strong>{' '}
                    <span>{siteConfig.address.full}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={siteConfig.getWhatsAppInquiryLink(preselectedTopic || 'Workplace Training', 'workplace')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs font-bold transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Direct WhatsApp Corporate Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Elevated Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-8 text-center text-slate-900">
                  <div className="w-14 h-14 bg-[#0F7BFF]/10 text-[#0F7BFF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Corporate Request Received</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <span className="font-semibold">{formData.contactPerson}</span>. Our enterprise director will contact{' '}
                    <span className="font-semibold">{formData.organizationName}</span> at {formData.email || formData.phone} with a formal proposal.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#0F7BFF] text-white text-xs font-bold hover:bg-[#0066EB] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Organisation / Company Name *
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="Company Name"
                          value={formData.organizationName}
                          onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Contact Person Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          value={formData.contactPerson}
                          onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Corporate Email *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          required
                          placeholder="name@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Phone / WhatsApp *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          required
                          placeholder="+92 300 1234567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Service / Training Area
                      </label>
                      <select
                        value={formData.trainingArea}
                        onChange={(e) => setFormData({ ...formData, trainingArea: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      >
                        <option value="HSE & Occupational Safety">HSE &amp; Occupational Safety</option>
                        <option value="Customized Corporate Training">Customised Corporate Training</option>
                        <option value="Workplace Consultation & Audit">Workplace Consultation &amp; Audit</option>
                        <option value="Cyber Security Defense">Cyber Security Defense</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Tax & SECP Advisory">Corporate Tax &amp; SECP</option>
                        <option value="General Corporate Services">General Corporate Services</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Cohort / Team Size
                      </label>
                      <select
                        value={formData.teamSize}
                        onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      >
                        <option value="1-5 learners">1 – 5 staff</option>
                        <option value="5-15 learners">5 – 15 staff</option>
                        <option value="15-30 learners">15 – 30 staff</option>
                        <option value="30+ enterprise">30+ enterprise cohort</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Delivery Format
                      </label>
                      <select
                        value={formData.deliveryMode}
                        onChange={(e) => setFormData({ ...formData, deliveryMode: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      >
                        <option value="On-Site (At Client Location)">On-Site (Client Premises)</option>
                        <option value="Live Virtual Classroom">Live Virtual Classroom</option>
                        <option value="MOST Services Islamabad Venue">MOST Islamabad Venue</option>
                        <option value="Hybrid / Blended">Hybrid / Blended</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Objectives or Operational Context
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Outline key site requirements, compliance goals, or preferred schedule..."
                      value={formData.requirements}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      FBR &amp; SECP compliant proposals • Response within 24h
                    </span>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                    >
                      <span>Submit Proposal Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
