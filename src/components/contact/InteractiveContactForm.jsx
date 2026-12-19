import React, { useState } from 'react';
import { Send, CheckCircle2, User, Mail, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import { sendEnquiryEmail } from '../../utils/sendEnquiryEmail';

export default function InteractiveContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'HSE Qualifications',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const result = await sendEnquiryEmail({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      topic: formData.subject,
      message: formData.message,
    });
    setSending(false);
    if (result?.rateLimited) return;
    setSubmitted(true);
    toast.success('Thanks for reaching us! An advisor will contact you within 1 business day.');
  };

  return (
    <div id="contact-form" className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 shadow-sm scroll-mt-24">
      <div className="mb-8">
        <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
        <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
          LEAVE IT WITH US
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Direct Online Enquiry
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
          Complete the form below and an advisor from our Islamabad desk will respond with qualification syllabi, confirmed fee schedules, or corporate proposals.
        </p>
      </div>

      {submitted ? (
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-8 text-center text-slate-900">
          <div className="w-14 h-14 bg-[#0F7BFF]/10 text-[#0F7BFF] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Message Sent Successfully</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
            Thank you, <span className="font-semibold">{formData.name}</span>. Your enquiry regarding{' '}
            <span className="font-semibold">{formData.subject}</span> has been assigned to our admissions team. We will contact you at{' '}
            {formData.email || formData.phone}.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-6 py-2.5 rounded-full bg-[#0F7BFF] text-white text-xs font-bold hover:bg-[#0066EB] transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Phone / WhatsApp *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  required
                  placeholder="+92 3XX XXXXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Subject / Department
              </label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
              >
                <option value="HSE Qualifications">HSE Qualifications (IOSH, OTHM, AOSH, ICTQual)</option>
                <option value="Cyber Security Diplomas">Cyber Security Diplomas (OTHM L4, L5)</option>
                <option value="Information Technology">Information Technology (OTHM L3–L7)</option>
                <option value="Artificial Intelligence">Artificial Intelligence (OTHM Level 7)</option>
                <option value="Corporate Workplace Training">Corporate Workplace Training</option>
                <option value="SECP & FBR Tax Advisory">SECP &amp; FBR Tax Advisory</option>
                <option value="Certificate Verification">Certificate Verification</option>
                <option value="General Information">General Information</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Your Message *
            </label>
            <textarea
              rows={4}
              required
              placeholder="Describe your qualification goals, preferred learning format, or corporate requirements..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Response within 24 business hours • Strict data privacy
            </span>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <span>Submit Enquiry</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
