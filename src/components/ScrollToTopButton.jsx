import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTopButton({ showAboveChat = false }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="ページ最上部へ戻る"
      title="ページ上部へ戻る"
      style={{ 
        backgroundColor: '#059669',
        bottom: showAboveChat ? '80px' : '24px',
        right: '24px'
      }}
      className="fixed z-50 w-11 h-11 rounded-full text-white shadow-2xl hover:bg-emerald-700 transition-all duration-300 transform hover:scale-110 flex items-center justify-center border-2 border-emerald-300 cursor-pointer group"
    >
      <ChevronUp className="w-5 h-5 text-white group-hover:-translate-y-0.5 transition-transform" />
    </button>
  );
}
