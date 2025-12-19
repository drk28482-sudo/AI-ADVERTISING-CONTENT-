import React, { useState } from 'react';
import { GeneratedAd } from '../types';
import { Copy, Download, Check } from 'lucide-react';

interface AdCardProps {
  ad: GeneratedAd;
  index: number;
}

export const AdCard: React.FC<AdCardProps> = ({ ad, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = `${ad.headline}\n\n${ad.body}\n\n${ad.cta}\n\n${ad.hashtags ? ad.hashtags.join(' ') : ''}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const text = `Headline: ${ad.headline}\n\nBody:\n${ad.body}\n\nCTA: ${ad.cta}\n\nHashtags: ${ad.hashtags ? ad.hashtags.join(' ') : 'N/A'}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ad-copy-variation-${index + 1}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full transition-all hover:shadow-md">
      <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex justify-between items-center">
        <span className="text-sm font-semibold text-indigo-900 uppercase tracking-wider bg-indigo-200/50 px-2 py-1 rounded">
          Variation {index + 1}
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
            title="Copy to Clipboard"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
            title="Download as Text"
          >
            <Download size={18} />
          </button>
        </div>
      </div>
      
      <div className="p-6 flex-grow flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-1">Headline</h3>
          <p className="text-lg font-bold text-slate-800 leading-tight">{ad.headline}</p>
        </div>
        
        <div className="flex-grow">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-1">Body</h3>
          <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{ad.body}</p>
        </div>

        {ad.hashtags && ad.hashtags.length > 0 && (
          <div>
            <div className="flex flex-wrap gap-2">
              {ad.hashtags.map((tag, i) => (
                <span key={i} className="text-indigo-600 text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-slate-100">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-1">Call to Action</h3>
          <div className="bg-indigo-600 text-white text-center py-2 px-4 rounded-lg font-medium shadow-sm">
            {ad.cta}
          </div>
        </div>
      </div>
    </div>
  );
};