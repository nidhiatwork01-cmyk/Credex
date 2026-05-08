"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { z } from 'zod';

const leadSchema = z.object({
  email: z.string().email(),
  companyName: z.string().min(2),
  role: z.string().min(2),
  teamSize: z.string().optional()
});

interface LeadCaptureProps {
  auditId: string;
  savingsTier: 'Low' | 'Medium' | 'High';
}

export function LeadCapture({ auditId, savingsTier }: LeadCaptureProps) {
  const [formData, setFormData] = useState({
    email: '',
    companyName: '',
    role: '',
    teamSize: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Bot detected

    setLoading(true);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, auditId, savingsTier })
      });
      if (res.ok) setSubmitted(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-8 bg-primary/10 rounded-3xl border border-primary/20 max-w-md"
      >
        <CheckCircle className="mx-auto text-primary mb-4" size={48} />
        <h3 className="text-2xl font-bold text-white mb-2">Audit Saved!</h3>
        <p className="text-muted-foreground">
          We&apos;ve sent a copy to <span className="text-white">{formData.email}</span>. One of our specialists will reach out shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-xl glass rounded-3xl p-8 shadow-2xl relative">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Unlock the Full Implementation Plan</h3>
        <p className="text-muted-foreground">
          {savingsTier === 'High'
            ? "Your savings are massive. Enter your details to get a free consultation on migrating to Credex."
            : "Get the detailed step-by-step guide to executing these savings."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot */}
        <input
          type="text"
          className="hidden"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            required
            type="text"
            placeholder="Company Name"
            className="bg-black/40 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-primary transition-all"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          />
          <input
            required
            type="text"
            placeholder="Your Role"
            className="bg-black/40 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-primary transition-all"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
        </div>

        <input
          required
          type="email"
          placeholder="Work Email"
          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-primary transition-all"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <select
          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-primary transition-all"
          value={formData.teamSize}
          onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
        >
          <option value="">Select Team Size (Optional)</option>
          <option value="1-10">1-10 people</option>
          <option value="11-50">11-50 people</option>
          <option value="51-200">51-200 people</option>
          <option value="200+">200+ people</option>
        </select>

        <button
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? 'Sending...' : (
            <>Get Detailed Report <Send size={18} /></>
          )}
        </button>
      </form>
    </div>
  );
}
