import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useApp } from '../context/AppContext';
import { Check, UploadCloud, AlertCircle, Loader2 } from 'lucide-react';

const appSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'A valid email address is required.' }),
  phone: z.string().min(7, { message: 'A contact number is required.' }),
  cover_letter: z.string().optional()
});

type AppFormValues = z.infer<typeof appSchema>;

interface CareerApplicationFormProps {
  careerId: string;
  careerTitle: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CareerApplicationForm({ careerId, careerTitle, onSuccess, onCancel }: CareerApplicationFormProps) {
  const { submitApplication } = useApp();
  const [submitting, setSubmitting] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<AppFormValues>();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setFileError('File exceeds 10MB limit.');
        setFileName(null);
      } else {
        setFileName(file.name);
        setFileError(null);
      }
    }
  };

  const onSubmit = async (values: AppFormValues) => {
    if (!fileName) {
      setFileError('Please attach your CV/Resume to proceed.');
      return;
    }
    
    try {
      setSubmitting(true);
      const success = await submitApplication({
        career_id: careerId,
        name: values.name,
        email: values.email,
        phone: values.phone,
        resume: fileName,
        cover_letter: values.cover_letter || ''
      });
      if (success) {
        onSuccess();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="career-app-modal" className="bg-navy border border-white/10 rounded-sm p-5 sm:p-7 max-w-lg w-full space-y-5 shadow-2xl animate-[fadeIn_0.3s_ease]">
      <div>
        <span className="text-[10px] uppercase tracking-widest font-bold text-gold font-poppins">Employment Application</span>
        <h3 className="text-xl font-bold text-white mt-0.5 truncate font-poppins uppercase tracking-tight">{careerTitle}</h3>
        <p className="text-xs text-gray-400 mt-1 font-inter">
          Complete the credentials form below. Our recruiting coordinators will review your background and reach out in 3-5 business days.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Full Name</label>
          <input
            type="text"
            required
            {...register('name')}
            placeholder="Elena Rostova"
            className="w-full bg-navy-dark border border-white/10 focus:border-gold rounded-sm px-3 py-2 text-sm text-white focus:outline-none font-inter"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Email Address</label>
            <input
              type="email"
              required
              {...register('email')}
              placeholder="elena@domain.com"
              className="w-full bg-navy-dark border border-white/10 focus:border-gold rounded-sm px-3 py-2 text-sm text-white focus:outline-none font-inter"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Phone Number</label>
            <input
              type="text"
              required
              {...register('phone')}
              placeholder="+1 (555) 302-1100"
              className="w-full bg-navy-dark border border-white/10 focus:border-gold rounded-sm px-3 py-2 text-sm text-white focus:outline-none font-inter"
            />
          </div>
        </div>

        {/* CV File Upload simulation */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">CV / Resume Upload</label>
          <div className="relative border border-dashed border-white/10 hover:border-gold bg-navy-dark rounded-sm px-4 py-4 text-center cursor-pointer transition-colors">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            {fileName ? (
              <div className="flex items-center justify-center space-x-2 text-emerald-400 text-xs font-semibold font-inter">
                <Check className="h-4 w-4" />
                <span className="truncate max-w-[200px]">{fileName}</span>
              </div>
            ) : (
              <div className="space-y-1">
                <UploadCloud className="h-6 w-6 text-gray-500 mx-auto" />
                <span className="block text-xs font-semibold text-gray-300 font-inter">Drag/Drop or click to select file</span>
                <span className="block text-[9px] text-gray-500 font-inter">PDF, Word Document up to 10MB</span>
              </div>
            )}
          </div>
          {fileError && (
            <div className="flex items-center space-x-1.5 text-xs text-red-400 mt-1 font-inter">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{fileError}</span>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-poppins">Cover Statement (Optional)</label>
          <textarea
            {...register('cover_letter')}
            rows={3}
            placeholder="Briefly state your core technical competency and fit for this role..."
            className="w-full bg-navy-dark border border-white/10 focus:border-gold rounded-sm px-3 py-2 text-sm text-white focus:outline-none font-inter"
          />
        </div>

        <div className="flex items-center space-x-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold py-2.5 rounded-sm text-xs transition-colors cursor-pointer font-poppins uppercase tracking-wider"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-gold hover:bg-white disabled:bg-navy-dark text-navy font-bold uppercase tracking-widest py-2.5 rounded-sm text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer font-poppins"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-navy" />
                Uploading...
              </>
            ) : (
              'Submit Application'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
