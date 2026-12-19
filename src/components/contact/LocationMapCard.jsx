import React from 'react';
import { Navigation, Building2, CheckCircle2 } from 'lucide-react';

export default function LocationMapCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-sm flex flex-col justify-between">
      <div>
        <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0F7BFF] flex items-center justify-center border border-blue-100">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">Head Office Location</h3>
            <p className="text-xs text-slate-500">I-8 Markaz, Islamabad</p>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-slate-700 mb-5">
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
            <strong className="block text-slate-900 mb-1">Office Address:</strong>
            <span>Suite 30, 3rd Floor, Twin City Plaza, I-8 Markaz, Islamabad 44000, Pakistan</span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
            <strong className="block text-slate-900 mb-1">Key Landmarks:</strong>
            <span>Centrally located in I-8 Markaz commercial hub, directly accessible via Islamabad Expressway and Faizabad Interchange.</span>
          </div>
        </div>

        <div className="space-y-2 text-xs text-slate-600 mb-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0098D4] shrink-0" />
            <span>Visitor parking available at Twin City Plaza</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0098D4] shrink-0" />
            <span>5 minutes from Faizabad Metro Bus Station</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0098D4] shrink-0" />
            <span>Elevator access to 3rd Floor suites</span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <a
          href="https://maps.google.com/?q=Twin+City+Plaza+I-8+Markaz+Islamabad"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs font-bold transition-all"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open Directions on Google Maps</span>
        </a>
      </div>
    </div>
  );
}
