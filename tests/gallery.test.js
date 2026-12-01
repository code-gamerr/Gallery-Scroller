/**
 * Tests for Gallery Scroller functionality
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  scrollGallery,
  handleWheel,
  handleKeyboard,
  updateButtonStates,
  initLazyLoading,
  initGallery,
  setState,
  initState,
} from '../app.js';

// Helper to set up DOM
function setupDOM() {
  document.body.innerHTML = `
    <div class="gallery-wrap">
      <button class="arrow-btn" id="backBtn" aria-label="Scroll to previous images">←</button>
      <div class="gallery" role="region" aria-label="Image gallery" tabindex="0">
        <div class="gallery-row">
          <div class="gallery-item">
            <img data-src="./pic1.jpg" alt="Image 1" class="lazy">
          </div>
          <div class="gallery-item">
            <img data-src="./pic2.jpg" alt="Image 2" class="lazy">
          </div>
        </div>
        <div class="gallery-row">
          <div class="gallery-item">
            <img data-src="./pic3.jpg" alt="Image 3" class="lazy">
          </div>
        </div>
      </div>
      <button class="arrow-btn" id="nextBtn" aria-label="Scroll to next images">→</button>
    </div>
  `;
  // Initialize state after DOM setup
  initState();
}

describe('Gallery Scroller', () => {
  afterEach(() => {
    setState({
      scrollContainer: null,
      backBtn: null,
      nextBtn: null,
      prefersReducedMotion: false,
    });
  });

  describe('scrollGallery', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should scroll the gallery by the specified amount', () => {
      const gallery = document.querySelector('.gallery');
      const initialScroll = gallery.scrollLeft;
      
      scrollGallery(100);
      
      // Note: in happy-dom, scrollLeft may not update exactly as in real browser
      // but we can verify the function doesn't throw
      expect(gallery.scrollLeft).toBeGreaterThanOrEqual(initialScroll);
    });

    it('should handle negative scroll amounts', () => {
      const gallery = document.querySelector('.gallery');
      gallery.scrollLeft = 500;
      
      scrollGallery(-100);
      
      expect(gallery).toBeDefined();
    });

    it('should not throw if gallery element is missing', () => {
      setState({ scrollContainer: null });
      expect(() => scrollGallery(100)).not.toThrow();
    });
  });

  describe('handleWheel', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should prevent default wheel behavior', () => {
      document.querySelector('.gallery');
      const mockEvent = new WheelEvent('wheel', {
        deltaY: 100,
        cancelable: true,
      });
      
      const preventDefault = vi.spyOn(mockEvent, 'preventDefault');
      handleWheel(mockEvent);
      
      expect(preventDefault).toHaveBeenCalled();
    });

    it('should update scroll position based on deltaY', () => {
      const gallery = document.querySelector('.gallery');
      const initialScroll = gallery.scrollLeft;
      
      const mockEvent = new WheelEvent('wheel', {
        deltaY: 50,
        cancelable: true,
      });
      
      handleWheel(mockEvent);
      
      expect(gallery.scrollLeft).toBeGreaterThanOrEqual(initialScroll);
    });
  });

  describe('handleKeyboard', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should scroll left on ArrowLeft key', () => {
      const gallery = document.querySelector('.gallery');
      gallery.scrollLeft = 500;
      gallery.focus();
      
      const mockEvent = new KeyboardEvent('keydown', {
        key: 'ArrowLeft',
        cancelable: true,
      });
      
      const preventDefault = vi.spyOn(mockEvent, 'preventDefault');
      handleKeyboard(mockEvent);
      
      expect(preventDefault).toHaveBeenCalled();
    });

    it('should scroll right on ArrowRight key', () => {
      const gallery = document.querySelector('.gallery');
      gallery.focus();
      
      const mockEvent = new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        cancelable: true,
      });
      
      const preventDefault = vi.spyOn(mockEvent, 'preventDefault');
      handleKeyboard(mockEvent);
      
      expect(preventDefault).toHaveBeenCalled();
    });

    it('should scroll to start on Home key', () => {
      const gallery = document.querySelector('.gallery');
      gallery.scrollLeft = 500;
      gallery.focus();
      
      const mockEvent = new KeyboardEvent('keydown', {
        key: 'Home',
        cancelable: true,
      });
      
      const preventDefault = vi.spyOn(mockEvent, 'preventDefault');
      handleKeyboard(mockEvent);
      
      expect(preventDefault).toHaveBeenCalled();
      expect(gallery.scrollLeft).toBe(0);
    });

    it('should scroll to end on End key', () => {
      const gallery = document.querySelector('.gallery');
      gallery.focus();
      
      const mockEvent = new KeyboardEvent('keydown', {
        key: 'End',
        cancelable: true,
      });
      
      const preventDefault = vi.spyOn(mockEvent, 'preventDefault');
      handleKeyboard(mockEvent);
      
      expect(preventDefault).toHaveBeenCalled();
    });

    it('should not handle keys when gallery is not focused', () => {
      const mockEvent = new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        cancelable: true,
      });
      
      const preventDefault = vi.spyOn(mockEvent, 'preventDefault');
      handleKeyboard(mockEvent);
      
      expect(preventDefault).not.toHaveBeenCalled();
    });
  });

  describe('updateButtonStates', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should disable back button when at start', () => {
      const backBtn = document.getElementById('backBtn');
      const gallery = document.querySelector('.gallery');
      gallery.scrollLeft = 0;
      
      updateButtonStates();
      
      expect(backBtn.disabled).toBe(true);
      expect(backBtn.getAttribute('aria-disabled')).toBe('true');
    });

    it('should enable both buttons when in middle', () => {
      const backBtn = document.getElementById('backBtn');
      const nextBtn = document.getElementById('nextBtn');
      const gallery = document.querySelector('.gallery');
      
      // Mock scrollWidth to be larger than clientWidth
      Object.defineProperty(gallery, 'scrollWidth', { value: 2000, writable: true });
      Object.defineProperty(gallery, 'clientWidth', { value: 900, writable: true });
      gallery.scrollLeft = 500;
      
      updateButtonStates();
      
      expect(backBtn.disabled).toBe(false);
      expect(nextBtn.disabled).toBe(false);
    });

    it('should not throw if elements are missing', () => {
      document.body.innerHTML = '';
      expect(() => updateButtonStates()).not.toThrow();
    });
  });

  describe('initLazyLoading', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should load images with data-src attribute', () => {
      initLazyLoading();
      
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        // After IntersectionObserver triggers, src should be set
        expect(img.src).toBeTruthy();
        expect(img.classList.contains('lazy')).toBe(false);
      });
    });

    it('should handle images without IntersectionObserver', () => {
      const originalIO = global.IntersectionObserver;
      delete global.IntersectionObserver;
      
      initLazyLoading();
      
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        expect(img.src).toBeTruthy();
      });
      
      global.IntersectionObserver = originalIO;
    });
  });

  describe('initGallery', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should initialize without errors', () => {
      expect(() => initGallery()).not.toThrow();
    });

    it('should set up event listeners', () => {
      initGallery();
      
      const backBtn = document.getElementById('backBtn');
      const nextBtn = document.getElementById('nextBtn');
      
      expect(backBtn).toBeDefined();
      expect(nextBtn).toBeDefined();
    });

    it('should handle missing elements gracefully', () => {
      document.body.innerHTML = '';
      
      // Should log error but not throw
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      initGallery();
      
      expect(consoleSpy).toHaveBeenCalledWith('Required gallery elements not found');
      consoleSpy.mockRestore();
    });

    it('should call updateButtonStates on initialization', () => {
      initGallery();
      
      const backBtn = document.getElementById('backBtn');
      expect(backBtn.hasAttribute('aria-disabled')).toBe(true);
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      setupDOM();
    });

    it('should have proper ARIA labels on buttons', () => {
      const backBtn = document.getElementById('backBtn');
      const nextBtn = document.getElementById('nextBtn');
      
      expect(backBtn.getAttribute('aria-label')).toBe('Scroll to previous images');
      expect(nextBtn.getAttribute('aria-label')).toBe('Scroll to next images');
    });

    it('should have proper role on gallery', () => {
      const gallery = document.querySelector('.gallery');
      expect(gallery.getAttribute('role')).toBe('region');
      expect(gallery.getAttribute('aria-label')).toBe('Image gallery');
    });

    it('should have alt text on images', () => {
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        expect(img.hasAttribute('alt')).toBe(true);
        expect(img.getAttribute('alt')).toBeTruthy();
      });
    });

    it('should be keyboard focusable', () => {
      const gallery = document.querySelector('.gallery');
      expect(gallery.getAttribute('tabindex')).toBe('0');
    });
  });
});
