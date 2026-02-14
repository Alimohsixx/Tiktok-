import React, { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import { fetchVideoData } from '../services/tiktokApi';
import { VideoResponse } from '../types';
import { VideoCard } from '../components/VideoCard';
import { InstructionSteps } from '../components/InstructionSteps';

export const Home: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<VideoResponse | null>(null);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    setError(null);
    setVideoData(null);

    try {
      const data = await fetchVideoData(url);
      setVideoData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch video details. Please check the URL.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setVideoData(null);
    setUrl('');
    setError(null);
  };

  return (
    <>
      <div className="relative overflow-hidden bg-slate-900 pb-16 pt-16">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl mix-blend-screen animate-pulse"></div>
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Download TikTok Videos <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              Without Watermark
            </span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Fast, free, and unlimited TikTok video downloader in HD quality. 
            Just paste the link below.
          </p>

          <form onSubmit={handleDownload} className="relative max-w-2xl mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-xl opacity-75 group-hover:opacity-100 blur transition duration-200"></div>
            <div className="relative flex items-center bg-slate-900 rounded-xl p-2">
              <div className="pl-4 text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <input
                type="text"
                className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-500 px-4 py-3 sm:text-lg"
                placeholder="Paste TikTok video link here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <button
                type="submit"
                disabled={isLoading || !url}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 px-6 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Download</span>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center justify-center gap-3 text-red-200 animate-in fade-in slide-in-from-bottom-2">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}

          {videoData && <VideoCard data={videoData} onReset={handleReset} />}
        </div>
      </div>

      <InstructionSteps />
    </>
  );
};