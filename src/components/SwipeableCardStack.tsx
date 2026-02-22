import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HorizontalCarouselProps {
  children: React.ReactElement[];
  onCardChange?: (index: number) => void;
  className?: string;
}

interface TouchState {
  startX: number;
  startTime: number;
  currentX: number;
  isDragging: boolean;
}

export default function HorizontalCarousel({ 
  children, 
  onCardChange,
  className = '' 
}: HorizontalCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);
  const [touchState, setTouchState] = useState<TouchState>({
    startX: 0,
    startTime: 0,
    currentX: 0,
    isDragging: false
  });

  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const swipeThreshold = 80; // Distance needed to trigger swipe
  const velocityThreshold = 0.5; // Minimum velocity for quick swipes

  // Get actual dimensions from CSS variables
  const getCardDimensions = useCallback(() => {
    const style = getComputedStyle(document.documentElement);
    const cardWidth = parseInt(style.getPropertyValue('--carousel-card-width')) || 320;
    const cardGap = parseInt(style.getPropertyValue('--carousel-gap')) || 24;
    const containerPadding = parseInt(style.getPropertyValue('--carousel-container-padding')) || 24;
    
    return { cardWidth, cardGap, containerPadding };
  }, []);

  // Hide instructions after 3 seconds or first interaction
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Update carousel position - simplified for single card display
  const updateCarouselPosition = useCallback((index: number, immediate = false) => {
    if (!trackRef.current) return;
    
    const { cardWidth, cardGap } = getCardDimensions();
    
    // Calculate offset to show the target card
    // Since track starts at containerPadding offset, we move by card + gap for each index
    const offset = -(index * (cardWidth + cardGap));
    
    if (immediate) {
      trackRef.current.style.transition = 'none';
      trackRef.current.style.transform = `translateX(calc(var(--carousel-container-padding) + ${offset}px))`;
      
      // Force reflow and restore transition
      void trackRef.current.offsetHeight;
      trackRef.current.style.transition = '';
    } else {
      trackRef.current.style.transform = `translateX(calc(var(--carousel-container-padding) + ${offset}px))`;
    }
  }, [getCardDimensions]);

  // Navigate to specific card
  const goToCard = useCallback((index: number) => {
    const newIndex = Math.max(0, Math.min(index, children.length - 1));
    setCurrentIndex(newIndex);
    updateCarouselPosition(newIndex);
    onCardChange?.(newIndex);
    setShowInstructions(false);
  }, [children.length, updateCarouselPosition, onCardChange]);

  // Navigate to next card
  const goToNext = useCallback(() => {
    if (currentIndex < children.length - 1) {
      goToCard(currentIndex + 1);
    }
  }, [currentIndex, children.length, goToCard]);

  // Navigate to previous card
  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      goToCard(currentIndex - 1);
    }
  }, [currentIndex, goToCard]);

  // Handle touch/mouse start
  const handleStart = useCallback((clientX: number) => {
    setShowInstructions(false);
    setTouchState({
      startX: clientX,
      startTime: Date.now(),
      currentX: clientX,
      isDragging: true
    });

    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
    }
  }, []);

  // Handle touch/mouse move
  const handleMove = useCallback((clientX: number) => {
    if (!touchState.isDragging || !trackRef.current) return;

    const deltaX = clientX - touchState.startX;
    const { cardWidth, cardGap } = getCardDimensions();
    
    // Calculate base position for current card
    const baseOffset = -(currentIndex * (cardWidth + cardGap));
    
    // Apply drag with resistance at boundaries
    let resistedOffset = baseOffset + deltaX;
    
    // Add resistance when dragging beyond boundaries
    if (currentIndex === 0 && deltaX > 0) {
      resistedOffset = baseOffset + deltaX * 0.3; // Resistance when pulling right on first card
    } else if (currentIndex === children.length - 1 && deltaX < 0) {
      resistedOffset = baseOffset + deltaX * 0.3; // Resistance when pulling left on last card
    }

    setTouchState(prev => ({
      ...prev,
      currentX: clientX
    }));

    trackRef.current.style.transform = `translateX(calc(var(--carousel-container-padding) + ${resistedOffset}px))`;
  }, [touchState.isDragging, touchState.startX, currentIndex, children.length, getCardDimensions]);

  // Handle touch/mouse end
  const handleEnd = useCallback(() => {
    if (!touchState.isDragging || !trackRef.current) return;

    const deltaX = touchState.currentX - touchState.startX;
    const deltaTime = Date.now() - touchState.startTime;
    const velocity = Math.abs(deltaX) / deltaTime;

    setTouchState(prev => ({ ...prev, isDragging: false }));

    // Restore transition
    trackRef.current.style.transition = '';

    // Determine if we should change cards based on distance or velocity
    const shouldSwipe = Math.abs(deltaX) > swipeThreshold || velocity > velocityThreshold;

    if (shouldSwipe) {
      if (deltaX > 0 && currentIndex > 0) {
        // Swipe right - go to previous card
        goToPrevious();
      } else if (deltaX < 0 && currentIndex < children.length - 1) {
        // Swipe left - go to next card
        goToNext();
      } else {
        // Snap back to current position
        updateCarouselPosition(currentIndex);
      }
    } else {
      // Snap back to current position
      updateCarouselPosition(currentIndex);
    }
  }, [touchState, currentIndex, children.length, goToPrevious, goToNext, updateCarouselPosition]);

  // Touch event handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleStart(touch.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleMove(touch.clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault();
    handleEnd();
  };

  // Mouse event handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    e.preventDefault();
    handleMove(e.clientX);
  }, [handleMove]);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    e.preventDefault();
    handleEnd();
  }, [handleEnd]);

  // Attach global mouse events when dragging
  useEffect(() => {
    if (touchState.isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [touchState.isDragging, handleMouseMove, handleMouseUp]);

  // Initialize carousel position and handle resize
  useEffect(() => {
    const handleResize = () => {
      updateCarouselPosition(currentIndex, true);
    };

    // Initial positioning
    updateCarouselPosition(currentIndex, true);
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [updateCarouselPosition, currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [goToPrevious, goToNext]);

  if (children.length === 0) {
    return null;
  }

  return (
    <div className={`card-carousel-container ${className}`} ref={containerRef}>
      {/* Carousel Track */}
      <div
        ref={trackRef}
        className="card-carousel-track"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {children.map((child, index) => (
          <div
            key={index}
            className={`carousel-card ${index === currentIndex ? 'active' : ''} ${touchState.isDragging ? 'dragging' : ''}`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      

      {/* Progress Indicators */}
      

      {/* Instructions Overlay */}
      {showInstructions && (
        <div className="carousel-instructions">
          <div className="carousel-instruction-content">
            <p className="text-sm font-medium">
              Swipe to explore
            </p>
            <div className="carousel-instruction-arrows">
              <ChevronLeft className="carousel-arrow left" />
              <ChevronRight className="carousel-arrow right" />
            </div>
            <p className="text-xs mt-2 opacity-80">
              ← Previous • Next →
            </p>
          </div>
        </div>
      )}

      {/* Card Counter */}
      <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs font-medium z-20">
        {currentIndex + 1} / {children.length}
      </div>
    </div>
  );
}

// Hook for managing carousel functionality
export function useHorizontalCarousel(initialCards: any[]) {
  const [cards] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewedCards, setViewedCards] = useState<Set<number>>(new Set([0]));

  const handleCardChange = useCallback((index: number) => {
    setCurrentIndex(index);
    setViewedCards(prev => new Set([...prev, index]));
  }, []);

  const resetCarousel = useCallback(() => {
    setCurrentIndex(0);
    setViewedCards(new Set([0]));
  }, []);

  return {
    cards,
    currentIndex,
    viewedCards,
    handleCardChange,
    resetCarousel
  };
}