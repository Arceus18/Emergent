import React from 'react';
import { X } from 'lucide-react';

const VideoModal = ({ videoKey, onClose }) => {
  if (!videoKey) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95">
      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-10 bg-red-600 hover:bg-red-700 rounded-full p-3 transition-colors"
      >
        <X className="text-white w-6 h-6" />
      </button>

      <div className="w-full max-w-6xl aspect-video px-4">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg"
        />
      </div>
    </div>
  );
};

export default VideoModal;