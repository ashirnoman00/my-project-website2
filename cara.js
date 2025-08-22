class ServicesCarousel {
    constructor() {
        this.track = document.querySelector('.services-carousel-track');
        this.cards = document.querySelectorAll('.service-carousel-card');
        this.dots = document.querySelectorAll('.dot');
        this.currentIndex = 2; // Start with middle card active
        this.totalCards = this.cards.length;
        this.autoPlayInterval = null;
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.startAutoPlay();
        this.updateCarousel();
    }
    
    setupEventListeners() {
        // Dot navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                if (!this.isTransitioning) {
                    this.goToSlide(index);
                }
            });
        });
        
        // Card click navigation
        this.cards.forEach((card, index) => {
            card.addEventListener('click', () => {
                if (!this.isTransitioning && index !== this.currentIndex) {
                    this.goToSlide(index);
                }
            });
        });
        
        // Pause auto-play on hover
        const wrapper = document.querySelector('.services-carousel-wrapper');
        wrapper.addEventListener('mouseenter', () => this.pauseAutoPlay());
        wrapper.addEventListener('mouseleave', () => this.startAutoPlay());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.previousSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });
        
        // Touch/swipe support
        this.setupTouchEvents();
    }
    
    setupTouchEvents() {
        let startX = 0;
        let endX = 0;
        
        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.track.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) { // Minimum swipe distance
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
        });
    }
    
    goToSlide(index) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        this.currentIndex = index;
        this.updateCarousel();
        
        setTimeout(() => {
            this.isTransitioning = false;
        }, 600);
    }
    
    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.totalCards;
        this.goToSlide(nextIndex);
    }
    
    previousSlide() {
        const prevIndex = (this.currentIndex - 1 + this.totalCards) % this.totalCards;
        this.goToSlide(prevIndex);
    }
    
    updateCarousel() {
        // Update card positions and styles
        this.cards.forEach((card, index) => {
            const position = this.getCardPosition(index);
            const scale = this.getCardScale(index);
            const opacity = this.getCardOpacity(index);
            const zIndex = this.getCardZIndex(index);
            
            card.style.transform = `translateX(${position}px) scale(${scale})`;
            card.style.opacity = opacity;
            card.style.zIndex = zIndex;
            
            // Add/remove center class for special styling
            if (index === this.currentIndex) {
                card.classList.add('center-card');
            } else {
                card.classList.remove('center-card');
            }
        });
        
        // Update dots
        this.dots.forEach((dot, index) => {
            if (index === this.currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    getCardPosition(index) {
        const positions = [-400, -200, 0, 200, 400];
        const centerIndex = this.currentIndex;
        let relativeIndex = index - centerIndex;
        
        // Handle wrapping
        if (relativeIndex > 2) relativeIndex -= this.totalCards;
        if (relativeIndex < -2) relativeIndex += this.totalCards;
        
        return positions[relativeIndex + 2] || 0;
    }
    
    getCardScale(index) {
        const scales = [0.8, 0.9, 1.1, 0.9, 0.8];
        const centerIndex = this.currentIndex;
        let relativeIndex = index - centerIndex;
        
        if (relativeIndex > 2) relativeIndex -= this.totalCards;
        if (relativeIndex < -2) relativeIndex += this.totalCards;
        
        return scales[relativeIndex + 2] || 0.8;
    }
    
    getCardOpacity(index) {
        const opacities = [0.6, 0.8, 1, 0.8, 0.6];
        const centerIndex = this.currentIndex;
        let relativeIndex = index - centerIndex;
        
        if (relativeIndex > 2) relativeIndex -= this.totalCards;
        if (relativeIndex < -2) relativeIndex += this.totalCards;
        
        return opacities[relativeIndex + 2] || 0.6;
    }
    
    getCardZIndex(index) {
        const zIndexes = [1, 2, 3, 2, 1];
        const centerIndex = this.currentIndex;
        let relativeIndex = index - centerIndex;
        
        if (relativeIndex > 2) relativeIndex -= this.totalCards;
        if (relativeIndex < -2) relativeIndex += this.totalCards;
        
        return zIndexes[relativeIndex + 2] || 1;
    }
    
    startAutoPlay() {
        this.pauseAutoPlay(); // Clear any existing interval
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 4000); // Change slide every 4 seconds
    }
    
    pauseAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ServicesCarousel();
});

// Handle window resize
window.addEventListener('resize', () => {
    // Reinitialize carousel on resize for responsive behavior
    const carousel = new ServicesCarousel();
});