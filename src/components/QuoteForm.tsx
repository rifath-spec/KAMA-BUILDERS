import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useApp } from '../context/AppContext';
import { CheckCircle, Shield, Clock, Landmark, Loader2, ArrowRight, ClipboardCheck, AlertTriangle } from 'lucide-react';

const quoteSchema = z.object({
  name: z.string().min(2, { message: 'Contact name must be at least 2 characters.' }),
  company: z.string().min(2, { message: 'Corporate/Entity name must be specified.' }),
  email: z.string().email({ message: 'A valid commercial email is required.' }),
  phone: z.string().min(7, { message: 'Contact number must be specified.' }),
  project_type: z.string().min(1, { message: 'Please select an architectural/industrial classification.' }),
  location: z.string().min(3, { message: 'Site coordinate/location is required.' }),
  budget: z.string().min(1, { message: 'Estimated capital allocation range is required.' }),
  timeline: z.string().min(1, { message: 'Estimated project execution window is required.' }),
  message: z.string().min(10, { message: 'Please write a brief brief outlining target requirements.' }),
  attachment: z.string().optional()
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export default function QuoteForm() {
  const { submitQuoteRequest } = useApp();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      project_type: 'Commercial Tower',
      budget: '$10M - $50M',
      timeline: '12 - 18 Months'
    }
  });

  const onSubmit = async (values: QuoteFormValues) => {
    try {
      setSubmitting(true);
      setErrorMsg(null);
      const success = await submitQuoteRequest(values);
      if (success) {
        setSubmitted(true);
        reset();
      } else {
        setErrorMsg('Failed to submit quote request. Please verify internet connectivity and retry.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('An unexpected connection error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div id="quote-success-panel" className="bg-navy border border-white/5 rounded-sm p-8 text-center max-w-2xl mx-auto space-y-6 shadow-2xl animate-[fadeIn_0.5s_ease-out] hover:border-gold/25 transition-all">
        <div className="mx-auto w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/30">
          <CheckCircle className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-white tracking-tight font-poppins uppercase">Proposal Request Initiated</h3>
          <p className="text-gray-300 text-sm leading-relaxed font-inter">
            Your technical request has been indexed successfully. An industrial estimating specialist will review the specifications, site coordinates, and budget profiles before dispatching a response within 48 business hours.
          </p>
        </div>
        <div className="border-t border-white/10 pt-5 text-left space-y-3.5">
          <div className="flex items-center space-x-3 text-xs text-gray-400 font-inter">
            <Shield className="h-4 w-4 text-gold shrink-0" />
            <span>Secure encryption and absolute client confidentiality guaranteed.</span>
          </div>
          <div className="flex items-center space-x-3 text-xs text-gray-400 font-inter">
            <Clock className="h-4 w-4 text-gold shrink-0" />
            <span>Assigned Ticket ID: APX-EST-{Date.now().toString().slice(-6)}</span>
          </div>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="w-full bg-white/5 hover:bg-gold hover:text-navy text-white font-semibold py-3.5 rounded-sm text-xs font-poppins uppercase tracking-widest cursor-pointer transition-all"
        >
          Submit Another Commercial Proposal
        </button>
      </div>
    );
  }

  return (
    <div id="quote-form-container" className="bg-navy border border-white/5 rounded-sm p-6 sm:p-8 shadow-2xl space-y-6 hover:border-gold/20 transition-all">
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 text-gold text-[9px] font-poppins uppercase tracking-widest bg-gold/10 px-2.5 py-1 rounded-sm">
          <Landmark className="h-3.5 w-3.5" />
          <span>Industrial Estimating & Feasibility</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-poppins uppercase">Request Technical Proposal</h2>
        <p className="text-gray-300 text-sm leading-relaxed font-inter">
          Provide your core project parameters below. Our engineering and estimation team will analyze coordinates, perform high-level structural breakdowns, and return an initial feasibility envelope.
        </p>
      </div>

      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-sm p-4 flex items-start space-x-3 text-sm text-red-400 font-inter">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Row 1: Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Contact Name</label>
            <input
              type="text"
              {...register('name')}
              placeholder="Elena Rostova"
              className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                errors.name ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
              }`}
            />
            {errors.name && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Company / Entity</label>
            <input
              type="text"
              {...register('company')}
              placeholder="e.g. Solaria Living Group"
              className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                errors.company ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
              }`}
            />
            {errors.company && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.company.message}</p>}
          </div>
        </div>

        {/* Row 2: Communication */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Commercial Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="corporate@domain.com"
              className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                errors.email ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
              }`}
            />
            {errors.email && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.email.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Phone Number</label>
            <input
              type="text"
              {...register('phone')}
              placeholder="+1 (555) 238-9011"
              className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
              }`}
            />
            {errors.phone && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Row 3: Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Project Classification</label>
            <select
              {...register('project_type')}
              className="w-full bg-navy-dark border border-white/10 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-gold font-inter"
            >
              <option value="Commercial Tower">Commercial Tower / Complex</option>
              <option value="Industrial Gigafactory">Industrial Gigafactory / Warehouse</option>
              <option value="Civil Bridge / Freeway">Civil Bridge / Highway Infrastructure</option>
              <option value="Luxury Residential Villa">Luxury Residential Estate</option>
              <option value="Hospital / Healthcare Clinic">Hospital / Healthcare Campus</option>
              <option value="Other Heavy Works">Other Heavy Engineering Works</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Site Location / Coordinates</label>
            <input
              type="text"
              {...register('location')}
              placeholder="City, State, Country or Coordinates"
              className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                errors.location ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
              }`}
            />
            {errors.location && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.location.message}</p>}
          </div>
        </div>

        {/* Row 4: Budget & Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Capital Envelope Budget</label>
            <select
              {...register('budget')}
              className="w-full bg-navy-dark border border-white/10 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-gold font-inter"
            >
              <option value="$1M - $10M">$1 Million - $10 Million</option>
              <option value="$10M - $50M">$10 Million - $50 Million</option>
              <option value="$50M - $100M">$50 Million - $100 Million</option>
              <option value="$100M+">$100 Million + (Mega Project Class)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Execution Window Timeline</label>
            <select
              {...register('timeline')}
              className="w-full bg-navy-dark border border-white/10 text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-gold font-inter"
            >
              <option value="Under 12 Months">Under 12 Months</option>
              <option value="12 - 18 Months">12 - 18 Months</option>
              <option value="18 - 30 Months">18 - 30 Months</option>
              <option value="30+ Months">30+ Months (Long-term phase)</option>
            </select>
          </div>
        </div>

        {/* Upload simulated field */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Concept schematics & site surveys (Simulated PDF/CAD)</label>
          <div className="border border-dashed border-white/10 hover:border-gold/50 rounded-sm p-5 text-center bg-navy-dark/50 transition-colors cursor-pointer">
            <ClipboardCheck className="h-7 w-7 text-gray-500 mx-auto mb-2" />
            <span className="block text-xs font-semibold text-gray-300 font-inter">Drag and drop structural briefs or click to browse</span>
            <span className="block text-[10px] text-gray-500 mt-1 font-inter">Accepts PDF, DWG, DXF up to 25MB. Real storage simulation.</span>
          </div>
        </div>

        {/* Core Description Text */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Detailed Scope & Requirements</label>
          <textarea
            {...register('message')}
            rows={4}
            placeholder="Outline foundation constraints, structural specs, seismic requirements, and any specific materials required..."
            className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
              errors.message ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
            }`}
          />
          {errors.message && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.message.message}</p>}
        </div>

        {/* Submission Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gold hover:bg-white disabled:bg-navy-dark text-navy font-bold uppercase tracking-widest py-4 rounded-sm text-xs cursor-pointer shadow-md transition-all flex items-center justify-center gap-1.5 font-poppins"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-navy" />
              Processing parameters...
            </>
          ) : (
            <>
              Initialize Cost Evaluation
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
