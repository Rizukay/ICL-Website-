import { useState, useEffect } from 'react';

// Import images from assets folder (JPEG format)
import campus1 from '@/assets/campus1.jpeg';
import campus3 from '@/assets/campus3.jpeg';
import campus4 from '@/assets/campus4.jpeg';
import campus5 from '@/assets/campus5.jpeg';
import campus6 from '@/assets/campus6.jpeg';
import campus7 from '@/assets/campus7.jpeg';
import campus8 from '@/assets/campus8.jpeg';
import campus10 from '@/assets/campus10.jpeg';
import campus11 from '@/assets/campus11.jpeg';
import campus12 from '@/assets/campus12.jpeg';
import campus13 from '@/assets/campus13.jpeg';
import campus14 from '@/assets/campus14.jpeg';
import campus15 from '@/assets/campus15.jpeg';
import campus16 from '@/assets/campus16.jpeg';

const slides = [
  { image: campus1 },
  { image: campus3 },
  { image: campus4 },
  { image: campus5 },
  { image: campus6 },
  { image: campus7 },
  { image: campus8 },
  { image: campus10 },
  { image: campus11 },
  { image: campus12 },
  { image: campus13 },
  { image: campus14 },
  { image: campus15 },
  { image: campus16 }
];

export const CampusSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[70vh] overflow-hidden rounded-2xl">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide 
              ? 'opacity-100 scale-100 z-10' 
              : 'opacity-0 scale-105 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={`Campus Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-university-gold scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm"
      >
        ‹
      </button>
      
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm"
      >
        ›
      </button>
    </div>
  );
};