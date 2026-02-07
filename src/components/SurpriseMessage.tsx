import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface SurpriseMessageProps {
  isOpen: boolean;
  onClose: () => void;
}

function SurpriseMessage({ isOpen, onClose }: SurpriseMessageProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShowContent(true), 100);
    } else {
      setShowContent(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={`relative transform transition-all duration-500 ${
          showContent ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 p-3 rounded-full bg-white hover:bg-gray-100 transition-colors shadow-lg z-20"
        >
          <X className="w-6 h-6 text-rose-600" />
        </button>

        <div className="relative inline-block">
          <div className="absolute -inset-4 bg-gradient-to-r from-rose-400 via-pink-400 to-red-400 blur-2xl opacity-50 animate-pulse rounded-2xl"></div>
          <img
            src="/1000032688.JPG"
            alt="Proposal Moment"
            className={`relative w-full max-w-2xl h-auto rounded-2xl shadow-2xl object-cover transition-all duration-1000 ${
              showContent ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
            style={{
              animation: showContent ? 'zoomInImage 1.2s ease-out forwards' : 'none',
            }}
          />

          <div className="absolute inset-0 rounded-2xl border-4 border-white/30 pointer-events-none"></div>
        </div>

        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-3 text-3xl animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <span className="animate-bounce">💍</span>
          <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>💕</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💍</span>
        </div>
      </div>

      <style>{`
        @keyframes zoomInImage {
          from {
            transform: scale(0.3) rotateY(180deg);
            opacity: 0;
            filter: blur(10px);
          }
          to {
            transform: scale(1) rotateY(0deg);
            opacity: 1;
            filter: blur(0px);
          }
        }
      `}</style>
    </div>
  );
}

export default SurpriseMessage;
