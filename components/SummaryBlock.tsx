"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';

interface SummaryBlockProps {
  auditId: string;
  existingSummary?: string;
}

export function SummaryBlock({ auditId, existingSummary }: SummaryBlockProps) {
  const [summary, setSummary] = useState(existingSummary || '');
  const [loading, setLoading] = useState(!existingSummary);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (existingSummary) return;

    async function fetchSummary() {
      try {
        const res = await fetch('/api/summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ auditId })
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        setSummary(data.summary);
      } catch (err) {
        setError(true);
        setSummary("We couldn't generate an AI summary right now, but your data-driven recommendations are ready below.");
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, [auditId, existingSummary]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-3xl p-8 border-primary/20 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <Sparkles size={120} className="text-primary" />
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20 text-primary">
          <Sparkles size={20} />
        </div>
        <h3 className="text-xl font-bold text-white">AI Strategy Insight</h3>
      </div>

      {loading ? (
        <div className="space-y-4">
          <div className="h-4 bg-white/5 rounded w-full animate-pulse" />
          <div className="h-4 bg-white/5 rounded w-5/6 animate-pulse" />
          <div className="h-4 bg-white/5 rounded w-4/6 animate-pulse" />
        </div>
      ) : (
        <p className="text-lg text-white/90 leading-relaxed max-w-4xl relative z-10">
          {summary}
        </p>
      )}

      {error && (
        <div className="mt-4 flex items-center gap-2 text-xs text-amber-400">
          <AlertCircle size={14} />
          Using fallback summary engine.
        </div>
      )}
    </motion.div>
  );
}
