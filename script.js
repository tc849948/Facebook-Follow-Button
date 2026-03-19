/**
 * Facebook Follow Button Component
 * A vanilla JavaScript implementation of a customizable Facebook follow button
 */

class FacebookFollowButton {
    constructor(options = {}) {
        // Default options
        this.pageUrl = options.pageUrl || 'https://www.facebook.com/tcdamai.gai/';
        this.pageName = options.pageName || 'TcDamai.Gai';
        this.layout = options.layout || 'standard';
        this.showFaces = options.showFaces !== undefined ? options.showFaces : true;
        this.width = options.width || '300';
        this.height = options.height || '80';
        this.colorScheme = options.colorScheme || 'light';
        this.size = options.size || 'medium'; // small, medium, large
        this.kidsMode = options.kidsMode || false;
        this.variant = options.variant || 'primary'; // primary, secondary, outline
        this.showIcon = options.showIcon !== undefined ? options.showIcon : true;
        this.showCount = options.showCount || false;
        this.followerCount = options.followerCount || null;
        this.onClick = options.onClick || null;
        this.className = options.className || '';
    }

    /**
     * Get size styles based on the size option
     */
    getSizeStyles() {
        const sizes = {
            small: { padding: '6px 12px', fontSize: '12px', iconSize: 16 },
            medium: { padding: '8px 16px', fontSize: '14px', iconSize: 20 },
            large: { padding: '12px 24px', fontSize: '16px', iconSize: 24 }
        };
        return sizes[this.size] || sizes.medium;
    }

    /**
     * Get variant styles based on the variant option
     */
    getVariantStyles() {
        const variants = {
            primary: {
                backgroundColor: '#1877f2',
                color: 'white',
                border: '1px solid #1877f2',
                hoverBg: '#166fe5'
            },
            secondary: {
                backgroundColor: '#f0f2f5',
                color: '#050505',
                border: '1px solid #f0f2f5',
                hoverBg: '#e4e6e9'
            },
            outline: {
                backgroundColor: 'transparent',
                color: '#1877f2',
                border: '1px solid #1877f2',
                hoverBg: '#e7f3ff'
            }
        };
        return variants[this.variant] || variants.primary;
    }

    /**
     * Create the Facebook SVG icon
     */
    createIcon() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', '20');
        svg.setAttribute('height', '20');
        svg.setAttribute('fill', this.variant === 'primary' ? 'white' : '#1877f2');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z');

        svg.appendChild(path);
        return svg;
    }

    /**
     * Create the follower count badge
     */
    createCountBadge() {
        const span = document.createElement('span');
        span.className = 'facebook-follower-count';
        span.textContent = this.followerCount;
        return span;
    }

    /**
     * Apply inline styles to an element
     */
    applyStyles(element, styles) {
        Object.assign(element.style, styles);
    }

    /**
     * Create and return the button element
     */
    render() {
        const sizeStyles = this.getSizeStyles();
        const variantStyles = this.getVariantStyles();

        // Create the button element
        const button = document.createElement('a');
        button.href = this.pageUrl;
        button.target = '_blank';
        button.rel = 'noopener noreferrer';
        
        // Add classes
        button.className = `custom-facebook-follow-button facebook-btn-${this.variant} facebook-btn-${this.size}`;
        if (this.className) {
            button.classList.add(this.className);
        }

        // Apply inline styles
        const buttonStyles = {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: sizeStyles.padding,
            fontSize: sizeStyles.fontSize,
            fontWeight: '500',
            backgroundColor: variantStyles.backgroundColor,
            color: variantStyles.color,
            border: variantStyles.border,
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            textDecoration: 'none',
            fontFamily: 'Arial, sans-serif',
        };

        this.applyStyles(button, buttonStyles);

        // Add icon if enabled
        if (this.showIcon) {
            const icon = this.createIcon();
            button.appendChild(icon);
        }

        // Add "Follow" text
        const span = document.createElement('span');
        span.textContent = 'Follow';
        button.appendChild(span);

        // Add follower count if enabled
        if (this.showCount && this.followerCount) {
            const badge = this.createCountBadge();
            button.appendChild(badge);
        }

        // Add hover effects
        button.addEventListener('mouseenter', (e) => {
            e.currentTarget.style.backgroundColor = variantStyles.hoverBg;
            if (this.variant === 'outline') {
                e.currentTarget.style.backgroundColor = variantStyles.hoverBg;
            }
        });

        button.addEventListener('mouseleave', (e) => {
            e.currentTarget.style.backgroundColor = variantStyles.backgroundColor;
        });

        // Add custom click handler if provided
        if (this.onClick) {
            button.addEventListener('click', this.onClick);
        }

        return button;
    }

    /**
     * Mount the button to a DOM element
     */
    mount(selector) {
        const container = document.querySelector(selector);
        if (!container) {
            console.error(`Element with selector "${selector}" not found.`);
            return;
        }
        container.appendChild(this.render());
    }
}

/**
 * Initialize demo buttons when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Primary Button
    const primaryBtn = new FacebookFollowButton({
        variant: 'primary',
        size: 'medium',
        pageName: 'TcDamai.Gai'
    });
    primaryBtn.mount('#primary-button');

    // Secondary Button
    const secondaryBtn = new FacebookFollowButton({
        variant: 'secondary',
        size: 'medium',
        pageName: 'TcDamai.Gai'
    });
    secondaryBtn.mount('#secondary-button');

    // Outline Button
    const outlineBtn = new FacebookFollowButton({
        variant: 'outline',
        size: 'medium',
        pageName: 'TcDamai.Gai'
    });
    outlineBtn.mount('#outline-button');

    // Small Size Button
    const smallBtn = new FacebookFollowButton({
        variant: 'primary',
        size: 'small',
        pageName: 'TcDamai.Gai'
    });
    smallBtn.mount('#small-button');

    // Large Size Button
    const largeBtn = new FacebookFollowButton({
        variant: 'primary',
        size: 'large',
        pageName: 'TcDamai.Gai'
    });
    largeBtn.mount('#large-button');

    // Button with Follower Count
    const countBtn = new FacebookFollowButton({
        variant: 'primary',
        size: 'medium',
        pageName: 'TcDamai.Gai',
        showCount: true,
        followerCount: '12.5K'
    });
    countBtn.mount('#count-button');
});
