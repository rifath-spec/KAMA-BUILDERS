import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, CheckSquare, Loader2, Clock, Globe } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'A valid email address is required.' }),
  phone: z.string().min(7, { message: 'Phone number is required.' }),
  message: z.string().min(10, { message: 'Message must contain at least 10 characters.' })
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const { submitContactMessage, data } = useApp();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      setSubmitting(true);
      const success = await submitContactMessage(values);
      if (success) {
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const info = data?.company_info || {
    address: "KAMA Corporate HQ, 45 Galle Road, Colombo 03, Sri Lanka",
    phone: "+94 (11) 555-KAMA",
    email: "corporate@kamabuilders.com"
  };

  return (
    <div id="contact-page-module" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Column 1: Office info & Details */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-poppins uppercase">Global Headquarters</h2>
          <p className="text-gray-300 text-sm leading-relaxed font-inter">
            KAMA BUILDERS (PVT) LTD maintains global contracting offices and regional logistics depots. Contact our main corporate center directly for strategic partnerships.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-start space-x-4 bg-navy-dark p-4 rounded-sm border border-white/5">
            <div className="p-3 bg-gold/10 text-gold rounded-sm">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-poppins">Mailing Address</span>
              <span className="text-white text-sm font-medium font-inter">{info.address}</span>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-navy-dark p-4 rounded-sm border border-white/5">
            <div className="p-3 bg-gold/10 text-gold rounded-sm">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-poppins">Business Lines</span>
              <span className="text-white text-sm font-medium font-inter">{info.phone}</span>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-navy-dark p-4 rounded-sm border border-white/5">
            <div className="p-3 bg-gold/10 text-gold rounded-sm">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-poppins">Electronic Inquiries</span>
              <span className="text-white text-sm font-medium font-inter">{info.email}</span>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-navy-dark p-4 rounded-sm border border-white/5">
            <div className="p-3 bg-gold/10 text-gold rounded-sm">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-poppins">Operational Hours</span>
              <span className="text-white text-sm font-medium font-inter">Monday - Friday: 08:00 AM - 05:00 PM EST</span>
            </div>
          </div>
        </div>

        {/* Floating WhatsApp indicator */}
        <div className="bg-emerald-500/10 border border-emerald-500/15 rounded-sm p-5 flex items-center space-x-4">
          <Globe className="h-8 w-8 text-emerald-400" />
          <div>
            <span className="block text-xs font-bold text-emerald-400 uppercase tracking-widest font-poppins">Rapid WhatsApp Support</span>
            <span className="text-gray-300 text-sm block mt-0.5 font-inter">Need instant support on active sites? Ping us.</span>
            <a
              href={`https://wa.me/${data?.company_info?.whatsapp?.replace(/[^0-9]/g, '') || '94777555262'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-white text-xs font-bold uppercase tracking-wider mt-1 inline-flex items-center gap-1 cursor-pointer font-poppins"
            >
              Start Chat Session →
            </a>
          </div>
        </div>
      </div>

      {/* Column 2: Interactive message submission */}
      <div className="lg:col-span-7 bg-navy border border-white/5 rounded-sm p-6 sm:p-8 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6 font-poppins uppercase tracking-tight">Send Direct Message</h3>
        
        {submitted ? (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-sm p-6 text-center space-y-4 animate-pulse">
            <CheckSquare className="h-10 w-10 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-white font-poppins uppercase">Transmission Successful</h4>
            <p className="text-gray-300 text-sm font-inter">
              Thank you. Your inquiry has been processed and routed to the corresponding department. An administrative specialist will connect with you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Full Name</label>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Email Address</label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="name@domain.com"
                  className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
                  }`}
                />
                {errors.email && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.email.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Phone Number</label>
                <input
                  type="text"
                  {...register('phone')}
                  placeholder="+1 (555) 231-9011"
                  className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                    errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Inquiry / Statement</label>
              <textarea
                {...register('message')}
                rows={5}
                placeholder="Briefly state your requirements, proposal details, or partner queries..."
                className={`w-full bg-navy-dark border text-white rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 font-inter ${
                  errors.message ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-gold focus:ring-gold'
                }`}
              />
              {errors.message && <p className="text-xs text-red-400 mt-0.5 font-inter">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gold hover:bg-white disabled:bg-navy-dark text-navy font-bold uppercase tracking-widest py-3.5 rounded-sm text-xs cursor-pointer shadow-lg transition-all flex items-center justify-center gap-1.5 font-poppins"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin text-navy" />
                  Transmitting inquiry...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
