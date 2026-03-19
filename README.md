# Facebook Follow Button - HTML/JavaScript Version

A vanilla JavaScript implementation of a customizable Facebook follow button component.

## Files

- **index.html** - Main HTML file with demo page
- **styles.css** - All styling for the buttons and demo page
- **script.js** - JavaScript class and initialization code

## Installation

1. Save all three files in the same directory
2. Open `index.html` in a web browser

## Usage

### Basic Usage

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="my-button"></div>
    
    <script src="script.js"></script>
    <script>
        const button = new FacebookFollowButton({
            variant: 'primary',
            size: 'medium'
        });
        button.mount('#my-button');
    </script>
</body>
</html>
```

### Options

```javascript
new FacebookFollowButton({
    pageUrl: "https://www.facebook.com/tcdamai.gai/",  // Facebook page URL
    pageName: "TcDamai.Gai",                             // Page name for display
    variant: "primary",                                  // primary, secondary, or outline
    size: "medium",                                      // small, medium, or large
    showIcon: true,                                      // Show Facebook icon
    showCount: false,                                    // Show follower count badge
    followerCount: "12.5K",                             // Follower count text
    className: "custom-class",                          // Additional CSS class
    onClick: function(e) { /* ... */ }                  // Custom click handler
})
```

### Button Variants

1. **Primary** - Blue Facebook button (default)
2. **Secondary** - Light gray button
3. **Outline** - Transparent with blue border

### Button Sizes

1. **Small** - Compact button
2. **Medium** - Standard button (default)
3. **Large** - Large button

## Features

✅ Customizable variants (primary, secondary, outline)  
✅ Multiple sizes (small, medium, large)  
✅ Optional follower count display  
✅ Hover effects and animations  
✅ No dependencies - pure vanilla JavaScript  
✅ Responsive design  
✅ Easy to integrate  

## Example

```javascript
// Create a primary button with follower count
const btn = new FacebookFollowButton({
    variant: 'primary',
    size: 'medium',
    showCount: true,
    followerCount: '12.5K',
    onClick: function(e) {
        console.log('Button clicked!');
    }
});

// Mount to any element
btn.mount('#button-container');
```

## Styling

All styling is handled by CSS classes. You can customize the appearance by modifying `styles.css`:

- `.custom-facebook-follow-button` - Main button class
- `.facebook-btn-primary` - Primary variant
- `.facebook-btn-secondary` - Secondary variant
- `.facebook-btn-outline` - Outline variant
- `.facebook-btn-small` - Small size
- `.facebook-btn-large` - Large size

## Browser Support

Works in all modern browsers that support:
- ES6 Classes
- SVG
- CSS Grid

## License

Free to use and modify for personal and commercial projects.
