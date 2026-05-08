"use client";

import { Share2, Link as LinkIcon, Check } from 'lucide-react';
import { useState } from 'react';

interface ShareButtonProps {
  auditId: string;
  savings: number;
}

export function ShareButton({ auditId, savings }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/audit/${auditId}`;
  const shareText = `I just found $${(savings * 12).toLocaleString()} in annual AI savings with SpendLogic! Check out your audit:`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SpendLogic AI Audit',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.error(err);
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleShare}
        className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-full backdrop-blur-md border border-white/10 transition-all group"
        title="Share Audit"
      >
        <Share2 size={24} className="group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={copyToClipboard}
        className="bg-white/10 hover:bg-white/20 text-white p-4 rounded-full backdrop-blur-md border border-white/10 transition-all group relative"
        title="Copy Link"
      >
        {copied ? (
          <Check size={24} className="text-primary" />
        ) : (
          <LinkIcon size={24} className="group-hover:scale-110 transition-transform" />
        )}
      </button>
    </div>
  );
}
