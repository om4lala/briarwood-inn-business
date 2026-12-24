import React, { useState, useRef, TouchEvent, MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ImageSliderProps {
  images: string[];
  alt: string;
  onImageClick?: (index: number) => void;
  showZoomIcon?: boolean;
}

export const ImageSlider: React.FC<ImageSliderProps> = ({
  images,
  alt,
  onImageClick,
  showZoomIcon = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [portraitImages, setPortraitImages] = useState<Record<number, boolean>>({});
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  
  // Drag/Swipe threshold
  const minSwipeDistance = 50;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    } else if (isRightSwipe) {
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
  };

  const handleMouseDown = (e: MouseEvent) => {
    setTouchEnd(null);
    setTouchStart(e.clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (touchStart !== null) {
      setTouchEnd(e.clientX);
    }
  };

  const handleMouseUp = () => {
    if (!touchStart || !touchEnd) {
      setTouchStart(null);
      return;
    }
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    } else if (isRightSwipe) {
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <div 
      className="relative w-full h-full overflow-hidden select-none group"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => setTouchStart(null)}
    >
      {/* Slider viewport */}
      <div 
        className="flex w-full h-full transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, idx) => (
          <div key={idx} className="w-full h-full flex-shrink-0 relative bg-brand-100 overflow-hidden">
            {portraitImages[idx] && (
              <img
                src={img}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-40 select-none pointer-events-none"
              />
            )}
            <img
              src={img}
              loading={idx === 0 ? undefined : "lazy"}
              decoding="async"
              alt={`${alt}, photo ${idx + 1}`}
              referrerPolicy="no-referrer"
              onLoad={(e) => {
                const target = e.currentTarget;
                if (target.naturalHeight > target.naturalWidth) {
                  setPortraitImages((prev) => ({ ...prev, [idx]: true }));
                }
              }}
              className={
                portraitImages[idx]
                  ? "absolute inset-0 w-full h-full object-contain z-10"
                  : "absolute inset-0 w-full h-full object-cover"
              }
            />
          </div>
        ))}
      </div>

      {/* Overlay to trigger enlarge/click */}
      {onImageClick && (
        <div 
          onClick={() => onImageClick(currentIndex)}
          className="absolute inset-0 cursor-zoom-in z-10 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-colors duration-300"
        >
          {showZoomIcon && (
            <div className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <Maximize2 className="h-4 w-4" />
            </div>
          )}
        </div>
      )}

      {/* Prev/Next controls */}
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            id="slider-prev-btn"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full z-20 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-300 opacity-0 group-hover:opacity-100 md:opacity-100"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <button
            onClick={handleNext}
            id="slider-next-btn"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full z-20 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-300 opacity-0 group-hover:opacity-100 md:opacity-100"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Slide index number */}
          <div className="absolute bottom-3 right-4 bg-black/60 text-white px-2.5 py-1 text-xs font-medium rounded-md z-20 backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
};
