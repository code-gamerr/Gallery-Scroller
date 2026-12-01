/**
 * Gallery Scroller - Accessible image gallery with keyboard navigation
 */

// Configuration
export const SCROLL_AMOUNT = 900;

// Module state
let galleryState = {
    scrollContainer: null,
    backBtn: null,
    nextBtn: null,
    prefersReducedMotion: false,
};

/**
 * Initialize gallery state
 */
export function initState() {
    galleryState = {
        scrollContainer: document.querySelector('.gallery'),
        backBtn: document.getElementById('backBtn'),
        nextBtn: document.getElementById('nextBtn'),
        prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
    return galleryState;
}

/**
 * Get current state (for testing)
 */
export function getState() {
    return galleryState;
}

/**
 * Set state (for testing)
 */
export function setState(newState) {
    galleryState = { ...galleryState, ...newState };
}

/**
 * Lazy load images using Intersection Observer
 */
export function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img.lazy');
    
    if ('IntersectionObserver' in window && typeof IntersectionObserver === 'function') {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px',
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            img.removeAttribute('data-src');
        });
    }
}

/**
 * Scroll the gallery by a specified amount
 * @param {number} amount - Positive for right, negative for left
 */
export function scrollGallery(amount) {
    const { scrollContainer, prefersReducedMotion } = galleryState;
    if (!scrollContainer) return;
    
    const currentScroll = scrollContainer.scrollLeft;
    const targetScroll = currentScroll + amount;
    
    if (prefersReducedMotion) {
        scrollContainer.scrollLeft = targetScroll;
    } else {
        scrollContainer.style.scrollBehavior = 'smooth';
        scrollContainer.scrollLeft = targetScroll;
    }
}

/**
 * Handle wheel/trackpad scrolling
 * @param {WheelEvent} evt
 */
export function handleWheel(evt) {
    const { scrollContainer } = galleryState;
    if (!scrollContainer) return;
    
    evt.preventDefault();
    scrollContainer.style.scrollBehavior = 'auto';
    scrollContainer.scrollLeft += evt.deltaY;
}

/**
 * Handle keyboard navigation
 * @param {KeyboardEvent} evt
 */
export function handleKeyboard(evt) {
    const { scrollContainer } = galleryState;
    if (!scrollContainer) return;
    
    const focusWithinGallery = scrollContainer.contains(document.activeElement) || 
                               document.activeElement === scrollContainer;
    
    if (!focusWithinGallery) return;
    
    switch (evt.key) {
        case 'ArrowLeft':
            evt.preventDefault();
            scrollGallery(-SCROLL_AMOUNT);
            break;
        case 'ArrowRight':
            evt.preventDefault();
            scrollGallery(SCROLL_AMOUNT);
            break;
        case 'Home':
            evt.preventDefault();
            scrollContainer.scrollLeft = 0;
            break;
        case 'End':
            evt.preventDefault();
            scrollContainer.scrollLeft = scrollContainer.scrollWidth;
            break;
    }
}

/**
 * Update button states based on scroll position
 */
export function updateButtonStates() {
    const { scrollContainer, backBtn, nextBtn } = galleryState;
    if (!scrollContainer || !backBtn || !nextBtn) return;
    
    const isAtStart = scrollContainer.scrollLeft <= 0;
    const isAtEnd = scrollContainer.scrollLeft >= 
                    scrollContainer.scrollWidth - scrollContainer.clientWidth - 1;
    
    backBtn.disabled = isAtStart;
    nextBtn.disabled = isAtEnd;
    
    backBtn.setAttribute('aria-disabled', isAtStart.toString());
    nextBtn.setAttribute('aria-disabled', isAtEnd.toString());
}

/**
 * Initialize the gallery
 */
export function initGallery() {
    initState();
    const { scrollContainer, backBtn, nextBtn } = galleryState;
    
    if (!scrollContainer || !backBtn || !nextBtn) {
        console.error('Required gallery elements not found');
        return;
    }
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Wheel/trackpad scrolling
    scrollContainer.addEventListener('wheel', handleWheel);
    
    // Button clicks
    nextBtn.addEventListener('click', () => scrollGallery(SCROLL_AMOUNT));
    backBtn.addEventListener('click', () => scrollGallery(-SCROLL_AMOUNT));
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
    scrollContainer.addEventListener('keydown', handleKeyboard);
    
    // Update button states on scroll
    scrollContainer.addEventListener('scroll', updateButtonStates);
    
    // Initial button state
    updateButtonStates();
    
    // Update on window resize
    window.addEventListener('resize', updateButtonStates);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
} else {
    initGallery();
}