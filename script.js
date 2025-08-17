/**
 * Product Gallery Theme Toggle Script
 * Handles light/dark theme switching with localStorage persistence
 */

class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = this.getStoredTheme() || this.getSystemTheme();
        
        this.init();
    }

    /**
     * Initialize the theme manager
     */
    init() {
        this.applyTheme(this.currentTheme);
        this.bindEvents();
        this.setupAccessibility();
    }

    /**
     * Get stored theme from localStorage
     * @returns {string|null} Stored theme or null
     */
    getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (error) {
            console.warn('Could not access localStorage:', error);
            return null;
        }
    }

    /**
     * Get system preferred theme
     * @returns {string} System theme ('dark' or 'light')
     */
    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    /**
     * Apply theme to document
     * @param {string} theme - Theme to apply ('light' or 'dark')
     */
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        this.updateToggleAriaLabel(theme);
        
        // Store theme preference
        try {
            localStorage.setItem('theme', theme);
        } catch (error) {
            console.warn('Could not save theme to localStorage:', error);
        }
    }

    /**
     * Toggle between light and dark themes
     */
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        
        // Add visual feedback
        this.addToggleFeedback();
    }

    /**
     * Add visual feedback to theme toggle button
     */
    addToggleFeedback() {
        this.themeToggle.style.transform = 'scale(0.95)';
        
        requestAnimationFrame(() => {
            this.themeToggle.style.transform = '';
        });
    }

    /**
     * Update aria-label for accessibility
     * @param {string} theme - Current theme
     */
    updateToggleAriaLabel(theme) {
        const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
        this.themeToggle.setAttribute('aria-label', label);
    }

    /**
     * Setup accessibility features
     */
    setupAccessibility() {
        // Add keyboard support
        this.themeToggle.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.toggleTheme();
            }
        });

        // Add focus indicators
        this.themeToggle.addEventListener('focus', () => {
            this.themeToggle.style.outline = '2px solid var(--primary-color)';
            this.themeToggle.style.outlineOffset = '2px';
        });

        this.themeToggle.addEventListener('blur', () => {
            this.themeToggle.style.outline = '';
            this.themeToggle.style.outlineOffset = '';
        });
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
            // Only update if user hasn't manually set a preference
            if (!this.getStoredTheme()) {
                this.applyTheme(event.matches ? 'dark' : 'light');
            }
        });
    }
}

/**
 * Animation Manager for fade-in effects
 */
class AnimationManager {
    constructor() {
        this.cards = document.querySelectorAll('.product-card');
        this.init();
    }

    /**
     * Initialize animations
     */
    init() {
        this.setupIntersectionObserver();
        this.enhanceHoverEffects();
    }

    /**
     * Setup intersection observer for fade-in animations
     */
    setupIntersectionObserver() {
        // Ensure cards are visible immediately
        this.cards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        });
        
        // Check if user prefers reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });

        this.cards.forEach(card => {
            observer.observe(card);
        });
    }

    /**
     * Enhance hover effects with additional animations
     */
    enhanceHoverEffects() {
        this.cards.forEach(card => {
            const overlay = card.querySelector('.card-overlay');
            const ctaButton = card.querySelector('.cta-button');

            card.addEventListener('mouseenter', () => {
                this.animateCardHover(card, true);
            });

            card.addEventListener('mouseleave', () => {
                this.animateCardHover(card, false);
            });

            // Add button click animation
            if (ctaButton) {
                ctaButton.addEventListener('click', (event) => {
                    event.preventDefault();
                    this.animateButtonClick(ctaButton);
                });
            }
        });
    }

    /**
     * Animate card hover effects
     * @param {Element} card - Card element
     * @param {boolean} isHovering - Whether mouse is hovering
     */
    animateCardHover(card, isHovering) {
        const image = card.querySelector('.product-image');
        
        if (isHovering) {
            card.style.transform = 'translateY(-10px)';
            if (image) {
                image.style.transform = 'scale(1.05)';
            }
        } else {
            card.style.transform = 'translateY(0)';
            if (image) {
                image.style.transform = 'scale(1)';
            }
        }
    }

    /**
     * Animate button click
     * @param {Element} button - Button element
     */
    animateButtonClick(button) {
        button.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            
            // Simulate adding to cart action
            this.showAddToCartFeedback(button);
        }, 150);
    }

    /**
     * Show feedback when item is added to cart
     * @param {Element} button - Button element
     */
    showAddToCartFeedback(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i data-feather="check"></i> Added!';
        button.style.background = 'var(--secondary-color)';
        
        // Re-initialize feather icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            
            // Re-initialize feather icons
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }, 2000);
    }
}

/**
 * Utility functions
 */
class Utils {
    /**
     * Debounce function to limit function calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} Debounced function
     */
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Check if device supports hover
     * @returns {boolean} Whether device supports hover
     */
    static supportsHover() {
        return window.matchMedia('(hover: hover)').matches;
    }

    /**
     * Get user's motion preferences
     * @returns {boolean} Whether user prefers reduced motion
     */
    static prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
}

/**
 * Initialize application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Initialize theme management
        new ThemeManager();
        
        // Initialize animations
        new AnimationManager();
        
        // Add resize handler for responsive behavior
        const handleResize = Utils.debounce(() => {
            // Recalculate any size-dependent animations or layouts
            document.dispatchEvent(new CustomEvent('resize-handled'));
        }, 250);
        
        window.addEventListener('resize', handleResize);
        
        // Log successful initialization
        console.log('Product Gallery initialized successfully');
        
    } catch (error) {
        console.error('Error initializing Product Gallery:', error);
        
        // Fallback: Ensure basic functionality works
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', newTheme);
            });
        }
    }
});

/**
 * Handle page visibility changes
 */
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Page became visible again, refresh any time-sensitive elements
        document.dispatchEvent(new CustomEvent('page-visible'));
    }
});

/**
 * Export classes for potential future use
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ThemeManager,
        AnimationManager,
        Utils
    };
}
