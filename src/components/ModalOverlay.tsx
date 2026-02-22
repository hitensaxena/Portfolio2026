import { useEffect, useRef, useCallback } from 'react';

/**
 * ModalOverlay Component - Optimized with Mobile-First Design
 * 
 * Enhanced modal overlay with improved accessibility, performance, and mobile UX
 * All original functionality and animations preserved with better code organization
 */

// Modal configuration
const MODAL_CONFIG = {
  animations: {
    duration: 300,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    delays: {
      focus: 100,
      entrance: 16 // One frame delay for smooth animation
    }
  },
  accessibility: {
    focusableSelectors: [
      'button',
      '[href]',
      'input',
      'select', 
      'textarea',
      '[tabindex]:not([tabindex="-1"])'
    ].join(', ')
  }
};

// Animation styles configuration
const ANIMATION_STYLES = {
  overlay: {
    transition: `opacity ${MODAL_CONFIG.animations.duration}ms ${MODAL_CONFIG.animations.easing}`,
    willChange: 'opacity'
  },
  backdrop: {
    transition: `opacity ${MODAL_CONFIG.animations.duration}ms ${MODAL_CONFIG.animations.easing}, backdrop-filter ${MODAL_CONFIG.animations.duration}ms ${MODAL_CONFIG.animations.easing}`,
    willChange: 'opacity, backdrop-filter'
  },
  container: {
    transition: `transform ${MODAL_CONFIG.animations.duration}ms ${MODAL_CONFIG.animations.easing}, opacity ${MODAL_CONFIG.animations.duration}ms ${MODAL_CONFIG.animations.easing}`,
    willChange: 'transform, opacity'
  }
};

// Modal overlay props interface
interface ModalOverlayProps {
  children: React.ReactNode;
  onClose: () => void;
  type?: 'full' | 'constrained';
  className?: string;
}

// Enhanced focus management hook
function useFocusManagement(
  containerRef: React.RefObject<HTMLDivElement>,
  onClose: () => void
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Find focusable elements
    const focusableElements = container.querySelectorAll(
      MODAL_CONFIG.accessibility.focusableSelectors
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    // Focus first element with delay
    if (firstElement) {
      const timeoutId = setTimeout(() => {
        firstElement.focus();
      }, MODAL_CONFIG.animations.delays.focus);

      return () => clearTimeout(timeoutId);
    }

    // Trap focus within modal
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    container.addEventListener('keydown', handleTabKey);
    return () => container.removeEventListener('keydown', handleTabKey);
  }, [containerRef]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);
}

// Enhanced entrance animation hook
function useEntranceAnimation(
  overlayRef: React.RefObject<HTMLDivElement>,
  backdropRef: React.RefObject<HTMLDivElement>,
  containerRef: React.RefObject<HTMLDivElement>,
  type: string
) {
  useEffect(() => {
    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const container = containerRef.current;

    if (!overlay || !backdrop || !container) return;

    // Initial setup
    overlay.style.display = 'flex';
    
    // Force reflow for smooth animation
    overlay.offsetHeight;
    
    // Animate entrance
    const animateEntrance = () => {
      overlay.style.opacity = '1';
      backdrop.style.opacity = '1';
      backdrop.style.backdropFilter = 'blur(8px)';
      container.style.transform = 'translateY(0) scale(1)';
      container.style.opacity = '1';
    };

    const timeoutId = setTimeout(animateEntrance, MODAL_CONFIG.animations.delays.entrance);

    // Cleanup function for exit animation
    return () => {
      clearTimeout(timeoutId);
      if (overlay && overlay.style.display !== 'none') {
        overlay.style.opacity = '0';
        if (backdrop) {
          backdrop.style.opacity = '0';
          backdrop.style.backdropFilter = 'blur(0px)';
        }
        if (container) {
          container.style.transform = 'translateY(20px) scale(0.95)';
          container.style.opacity = '0';
        }
      }
    };
  }, [overlayRef, backdropRef, containerRef, type]);
}

// Safe calculation helper
function safeCalculateScrollbarWidth(): number {
  try {
    if (typeof window === 'undefined') return 0;
    
    const innerWidth = window.innerWidth;
    const clientWidth = document.documentElement.clientWidth;
    
    // Ensure both values are valid numbers
    if (!isFinite(innerWidth) || !isFinite(clientWidth)) {
      return 0;
    }
    
    const scrollbarWidth = innerWidth - clientWidth;
    
    // Return 0 if calculation results in invalid number
    return isFinite(scrollbarWidth) && scrollbarWidth >= 0 ? scrollbarWidth : 0;
  } catch (error) {
    console.warn('Failed to calculate scrollbar width:', error);
    return 0;
  }
}

// Enhanced body scroll lock hook
function useBodyScrollLock() {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    
    // Get scrollbar width to prevent layout shift with safe calculation
    const scrollbarWidth = safeCalculateScrollbarWidth();
    
    // Apply scroll lock
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    
    return () => {
      document.body.style.overflow = originalStyle;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, []);
}

// Main modal overlay component
export default function ModalOverlay({ 
  children, 
  onClose, 
  type = 'full',
  className = ''
}: ModalOverlayProps) {
  // Refs for DOM elements
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Enhanced backdrop click handler
  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === backdropRef.current) {
      onClose();
    }
  }, [onClose]);

  // Custom hooks for functionality
  useFocusManagement(containerRef, onClose);
  useEntranceAnimation(overlayRef, backdropRef, containerRef, type);
  useBodyScrollLock();

  // Modal container classes
  const containerClasses = [
    'modal-container',
    type === 'full' ? 'modal-full-screen' : 'modal-constrained',
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={overlayRef}
      className="modal-overlay-container"
      style={{
        display: 'none',
        opacity: '0',
        ...ANIMATION_STYLES.overlay
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      {/* Enhanced backdrop */}
      <div
        ref={backdropRef}
        className="modal-backdrop"
        onClick={handleBackdropClick}
        style={{
          opacity: '0',
          backdropFilter: 'blur(0px)',
          ...ANIMATION_STYLES.backdrop
        }}
        aria-hidden="true"
      />

      {/* Modal positioning container */}
      <div className="modal-positioning">
        {/* Modal container */}
        <div
          ref={containerRef}
          className={containerClasses}
          style={{
            transform: 'translateY(20px) scale(0.95)',
            opacity: '0',
            ...ANIMATION_STYLES.container
          }}
          role="document"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

// Enhanced types export for better TypeScript support
export type { ModalOverlayProps };

// Configuration export for consistency across modals
export { MODAL_CONFIG };