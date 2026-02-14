import React from 'react';
import { VideoResponse } from '../types';
import { Download, Music, Video, ExternalLink } from 'lucide-react';

interface VideoCardProps {
  data: VideoResponse;
  onReset: () => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ data, onReset }) => {
  const { title, thumbnail, medias, duration } = data;

  // Filter for video and audio specifically if available, or just take all medias
  const videos = medias?.filter(m => m.extension === 'mp4' || m.videoAvailable) || [];
  const audios = medias?.filter(m => m.extension === 'mp3' || m.audioAvailable) || [];

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 mt-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row">
        
        {/* Thumbnail Section */}
        <div className="md:w-2/5 relative group">
          <img 
            src={thumbnail || 'https://picsum.photos/400/600'} 
            alt={title} 
            className="w-full h-64 md:h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <a 
              href={data.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium flex items-center gap-2 hover:bg-white/30"
            >
              View on TikTok <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          {duration && (
            <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white font-mono">
              {new Date(duration * 1000).toISOString().substring(14, 19)}
            </div>
          )}
        </div>

        {/* Info & Downloads Section */}
        <div className="md:w-3/5 p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2" title={title}>
            {title || "TikTok Video"}
          </h3>
          
          <div className="flex-1 space-y-4 mt-4">
            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Video Downloads
            </div>
            
            {videos.length > 0 ? (
              videos.map((vid, idx) => (
                <a
                  key={idx}
                  href={vid.url}
                  target="_blank" 
                  rel="noreferrer" // Often these APIs require direct navigation or handled via backend proxy, but direct link usually works for download
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-700 hover:bg-slate-600 border border-slate-600 transition-all group"
                  download
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/20 rounded-full text-cyan-400 group-hover:text-cyan-300">
                      <Video className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white font-medium capitalize">
                        {vid.quality || 'HD'} Video
                      </span>
                      <span className="text-xs text-slate-400">
                        {vid.formattedSize || vid.extension} 
                      </span>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-slate-400 group-hover:text-white" />
                </a>
              ))
            ) : (
              <div className="text-slate-500 italic">No video stream found.</div>
            )}

            {audios.length > 0 && (
              <>
                <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-4">
                  Audio
                </div>
                {audios.map((aud, idx) => (
                  <a
                    key={idx}
                    href={aud.url}
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-700 hover:bg-slate-600 border border-slate-600 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-pink-500/20 rounded-full text-pink-400 group-hover:text-pink-300">
                        <Music className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white font-medium">Audio Only</span>
                        <span className="text-xs text-slate-400">MP3</span>
                      </div>
                    </div>
                    <Download className="w-5 h-5 text-slate-400 group-hover:text-white" />
                  </a>
                ))}
              </>
            )}
          </div>

          <button
            onClick={onReset}
            className="mt-6 text-center text-sm text-slate-500 hover:text-white transition-colors"
          >
            Download another video
          </button>
        </div>
      </div>
    </div>
  );
};