import React, { useState } from 'react';
import { Search, CheckCircle2, User, Hash, Mail, Phone, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { siteConfig } from '../../data/siteConfig';
import { sendEnquiryEmail } from '../../utils/sendEnquiryEmail';

export default function VerificationForm() {
  const [formData, setFormData] = useState({
    candidateName: '',
    registrationId: '',
    awardingBody: 'OTHM Qualifications',
    courseName: '',
    requestorName: '',
    requestorEmail: '',
    requestorType: 'Employer / Background Check Agency',
    additionalNotes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const result = await sendEnquiryEmail({
      name: formData.requestorName,
      email: formData.requestorEmail,
      phone: 'Verification Request',
      topic: `Certificate Verification — ${formData.candidateName} (${formData.registrationId})`,
      message: `Candidate: ${formData.candidateName}\nLearner ID: ${formData.registrationId}\nAwarding Body: ${formData.awardingBody}\nQualification: ${formData.courseName}\nRequestor Affiliation: ${formData.requestorType}\nNotes: ${formData.additionalNotes || 'N/A'}`,
    });
    setSending(false);
    if (result?.rateLimited) return;
    setSubmitted(true);
    toast.success('Thanks for reaching us! Verification query sent to Academic Registry.');
  };

  return (
    <section id="verify-form" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Astutis Split Layout: Left Registry Metadata + Right Clean Form Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                CENTRE RECORDS CHECK
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Centre Verification Request
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Submit learner registration details for manual verification against our approved centre cohort registry. Official written confirmation letters are issued to employers, universities, and background screening agencies within 48 to 72 business hours.
            </p>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-2xs">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                ACADEMIC REGISTRY DESK
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0F7BFF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Turnaround Time:</strong>{' '}
                    <span>2 – 3 Business Days (Expedited HR checks available)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0F7BFF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Registry Email:</strong>{' '}
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-[#0F7BFF] font-semibold">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0F7BFF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Islamabad Office:</strong>{' '}
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-[#0F7BFF] font-semibold">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Verification Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-8 text-center text-slate-900">
                  <div className="w-14 h-14 bg-[#0F7BFF]/10 text-[#0F7BFF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Verification Query Logged</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <span className="font-semibold">{formData.requestorName}</span>. Your verification query for candidate{' '}
                    <span className="font-semibold">{formData.candidateName}</span> (ID:{' '}
                    <span className="font-semibold">{formData.registrationId}</span>) has been routed to our Academic Registry. Confirmation will be sent to{' '}
                    <span className="font-semibold">{formData.requestorEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#0F7BFF] text-white text-xs font-bold hover:bg-[#0066EB] transition-colors cursor-pointer"
                  >
                    Submit Another Verification Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Candidate Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="Name as printed on certificate"
                          value={formData.candidateName}
                          onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Learner / Registration ID *
                      </label>
                      <div className="relative">
                        <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. OTHM-2025-XXXX"
                          value={formData.registrationId}
                          onChange={(e) => setFormData({ ...formData, registrationId: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Awarding Body *
                      </label>
                      <select
                        value={formData.awardingBody}
                        onChange={(e) => setFormData({ ...formData, awardingBody: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      >
                        <option value="OTHM Qualifications">OTHM Qualifications (UK)</option>
                        <option value="IOSH (Managing Safely)">IOSH (Institution of Occupational Safety)</option>
                        <option value="AOSH Awarding Body">AOSH Awarding Body</option>
                        <option value="ICTQual AB">ICTQual AB</option>
                        <option value="MOST Corporate Certificate">MOST Corporate Training Certificate</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Qualification Title *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. OTHM Level 6 Diploma in OHS"
                        value={formData.courseName}
                        onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Requestor Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={formData.requestorName}
                        onChange={(e) => setFormData({ ...formData, requestorName: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Requestor Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="hr@company.com"
                        value={formData.requestorEmail}
                        onChange={(e) => setFormData({ ...formData, requestorEmail: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Affiliation
                      </label>
                      <select
                        value={formData.requestorType}
                        onChange={(e) => setFormData({ ...formData, requestorType: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] bg-white text-sm"
                      >
                        <option value="Employer / Background Check Agency">Employer / HR Agency</option>
                        <option value="Academic Institute / University">University Admissions</option>
                        <option value="Student / Candidate">Candidate / Alumni</option>
                        <option value="Embassy / Visa Authority">Immigration / Embassy</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Include completion year, certificate serial number, or verification reference..."
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#0F7BFF] focus:ring-2 focus:ring-[#0F7BFF]/15 bg-white text-sm"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Official Academic Registry • Islamabad Campus
                    </span>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Submit Verification Query</span>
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
