# Daily Inspiration - Chrome Extension

A beautiful and modern Chrome extension that replaces your new tab page with inspirational quotes. Start your day with motivation and wisdom from great minds.

## ✨ Features

- **Beautiful Design**: Modern UI with gradient backgrounds and smooth animations
- **Inspirational Quotes**: Curated collection of motivational quotes from famous personalities
- **Smooth Animations**: Elegant fade transitions when changing quotes
- **Integrated Search**: Quick Google search functionality right from the new tab
- **Privacy-Focused**: No data collection, everything runs locally

## 🎨 Screenshots

The extension features a clean, modern interface with:
- Gradient background with floating animations
- Glass-morphism quote cards with elegant shadows
- Smooth hover effects and transitions
- Compact refresh button with rotation animation
- Integrated search bar with focus effects

## 🚀 Installation

### From Chrome Web Store
1. Visit the [Chrome Web Store listing](https://chrome.google.com/webstore)
2. Click "Add to Chrome"
3. Confirm installation
4. Open a new tab to see your daily inspiration!

### Manual Installation (Developer Mode)
1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension folder
5. The extension will be installed and ready to use

## 📁 Project Structure

```
quote-everyday/
├── icons/
│   └── icon128.png          # Extension icon
├── manifest.json            # Extension configuration
├── newtab.html              # Main HTML structure
├── newtab.js                # Main JavaScript functionality
├── quotes.js                # Quotes database
├── style.css                # Modern CSS styling
├── privacy.md               # Privacy policy
└── README.md                # This file
```

## 🛠️ Development

### Prerequisites
- Chrome browser
- Basic knowledge of HTML, CSS, and JavaScript

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/quote-everyday.git
   cd quote-everyday
   ```

2. Load the extension in Chrome:
   - Open `chrome://extensions/`
   - Enable Developer mode
   - Click "Load unpacked" and select the project folder

**Available Categories**: Success, Life, Perseverance, Motivation, Creativity, Time, Learning, Leadership, Happiness, Dreams, Wisdom, Resilience, Change, Purpose, Innovation, Courage, Gratitude, Persistence, Self-Improvement, Peace, Compassion, Adversity, Humor

### Customizing Styles
Modify `style.css` to change the appearance:
- Update CSS custom properties in `:root` for colors
- Modify gradients and animations
- Adjust responsive breakpoints

## 🎯 Usage

### Getting New Quotes
- Click the compact refresh button (🔄) in the top-right corner of the quote card
- The quote will smoothly fade out and fade in with a new one
- Each quote is randomly selected from our collection
- Quotes span across 20+ categories including Success, Wisdom, Courage, Gratitude, Leadership, and more
- Smart algorithm prevents showing the same quote twice in a row

### Using Search
- Type your search query in the search box
- Press Enter or click the search button
- A new tab will open with Google search results

### Keyboard Shortcuts
- `Ctrl/Cmd + K`: Focus on search input
- `Escape`: Clear search input and unfocus

## 🔒 Privacy

This extension is completely privacy-focused:
- **No data collection**: We don't collect any personal information
- **Local operation**: All quotes are stored locally in the extension
- **No tracking**: No analytics or user tracking
- **Minimal permissions**: No unnecessary permissions required

For detailed privacy information, see [privacy.md](privacy.md).

## 🎨 Design Philosophy

The extension follows modern design principles:
- **Minimalism**: Clean, uncluttered interface
- **Accessibility**: High contrast and readable fonts
- **Responsiveness**: Works on all screen sizes
- **Performance**: Fast loading and smooth animations
- **User Experience**: Intuitive interactions and feedback

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Chromium-based browsers (Edge, Brave, etc.)
- ❌ Firefox (different extension format)
- ❌ Safari (different extension format)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Areas for Contribution
- Adding more inspirational quotes
- Improving animations and transitions
- Adding new features (categories, favorites, etc.)
- Bug fixes and performance improvements
- Documentation improvements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Quotes**: Collected from various inspirational sources
- **Icons**: Font Awesome for beautiful icons
- **Fonts**: Google Fonts (Inter) for modern typography
- **Design**: Inspired by modern web design trends

## 📞 Support

If you encounter any issues or have suggestions:

1. **Check existing issues**: Look through [GitHub Issues](https://github.com/yourusername/quote-everyday/issues)
2. **Create a new issue**: Describe the problem or feature request
3. **Contact**: Reach out through the Chrome Web Store listing

## 🔄 Changelog

### Version 1.0
- **Initial release with major features**
- Modern UI with gradient backgrounds and glass-morphism effects
- **120+ verified inspirational quotes** from world-renowned personalities
- **20+ diverse categories** including Success, Wisdom, Courage, Gratitude, Leadership, and more
- Smooth synchronized animations and transitions
- **Compact refresh button** (24px) positioned elegantly in top-right corner
- Integrated Google search with keyboard shortcuts
- Fully responsive design for all devices
- **Privacy-focused approach** with no data collection
- **Verified quotes only** - no "Unknown" or "Anonymous" authors
- **Smart quote selection** algorithm prevents duplicates
- Professional typography with Inter font family
- **Optimized performance** with instant loading

---

**Made with ❤️ for daily inspiration**

Start your day with motivation and end it with satisfaction! 🚀
