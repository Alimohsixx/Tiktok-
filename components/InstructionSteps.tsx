import React from 'react';
import { Copy, ArrowRight, DownloadCloud } from 'lucide-react';

export const InstructionSteps: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: 'Find & Copy',
      description: 'Find the TikTok video you want to download. Click Share and "Copy Link".',
      icon: <Copy className="w-8 h-8 text-pink-500" />,
      color: 'bg-pink-500/10',
    },
    {
      id: 2,
      title: 'Paste Link',
      description: 'Paste the link into the input field above and hit the Download button.',
      icon: <ArrowRight className="w-8 h-8 text-cyan-400" />,
      color: 'bg-cyan-400/10',
    },
    {
      id: 3,
      title: 'Download Video',
      description: 'Wait for the video to process and download it without a watermark.',
      icon: <DownloadCloud className="w-8 h-8 text-purple-500" />,
      color: 'bg-purple-500/10',
    },
  ];

  return (
    <section className="py-12 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-4">How to Download TikTok Videos</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Follow these simple steps to save your favorite TikToks in HD quality without any watermark.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-white text-center mb-3">
                {step.id}. {step.title}
              </h3>
              <p className="text-slate-400 text-center leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};