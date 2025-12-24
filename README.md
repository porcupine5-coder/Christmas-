# 🎄 Christmas Gift Website for Shreeya

A beautiful, interactive Christmas gift website built with React, featuring animated gift boxes, personalized content, and magical Christmas elements.

## ✨ Features

- **Personalized Hero Section**: Elegant greeting with animated entrance
- **Interactive Gift Boxes**: 5 unique gift boxes with different content types
- **Snow Animation**: Gentle snowfall effect using react-snowfall
- **Character Galleries**: Image galleries for Nanami and Zoro characters
- **Personal Letter**: Animated envelope opening with heartfelt letter
- **Flower Bouquet**: Animated blooming flowers with loving message
- **Daily Reminders**: Spinning carousel with caring reminders and compliments
- **Smooth Animations**: Framer Motion powered transitions and effects
- **Mobile Responsive**: Touch-friendly interactions for all devices

## 🎁 Gift Box Layout

```
[Box 2 - Zoro]           [Box 5 - Letter (CENTER)]           [Box 3 - Flowers]
                         
         [Box 1 - Nanami]                                      [Box 4 - Reminders]
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd christmas-gift-shreeya
   
   # Or extract the downloaded files
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   - Navigate to `http://localhost:3000`
   - The website will automatically reload when you make changes

## 📁 Project Structure

```
christmas-gift-shreeya/
├── public/
│   ├── photo/
│   │   ├── nanami/          # Nanami character images
│   │   └── zoro/            # Zoro character images
│   ├── text.txt             # Personal letter content
│   └── index.html
├── src/
│   ├── components/
│   │   ├── modals/
│   │   │   ├── ImageModal.jsx
│   │   │   ├── LetterModal.jsx
│   │   │   ├── FlowerModal.jsx
│   │   │   └── CarouselModal.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ChristmasTree.jsx
│   │   ├── GiftBox.jsx
│   │   └── ChristmasScene.jsx
│   ├── config/
│   │   └── giftConfig.js    # Configuration for all gift boxes
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Customization Guide

### Modifying Content

#### 1. Personal Letter
- Edit `public/text.txt` to change the letter content
- The letter will automatically load the new content

#### 2. Character Images
- Replace images in `public/photo/nanami/` for Nanami gallery
- Replace images in `public/photo/zoro/` for Zoro gallery
- Supported formats: JPG, PNG, GIF

#### 3. Daily Reminders
- Edit `src/config/giftConfig.js`
- Modify the `messages` array in `box4` configuration
- Add or remove messages as needed

#### 4. Flower Message
- Edit `src/config/giftConfig.js`
- Change the `message` property in `box3` configuration

### Styling Customization

#### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  christmas: {
    red: '#C41E3A',     // Main red color
    green: '#0F4D2C',   // Christmas green
    gold: '#FFD700',    // Gold accents
    cream: '#FFFAF0',   // Cream background
  }
}
```

#### Fonts
The project uses three font families:
- **Serif**: Playfair Display (headings)
- **Handwriting**: Dancing Script (letter content)
- **Sans**: Inter (body text)

To change fonts, update the Google Fonts link in `public/index.html` and modify `tailwind.config.js`.

### Animation Timing
- Adjust animation delays in component files
- Modify `framer-motion` transition properties
- Change snow density in `ChristmasScene.jsx`

## 🌟 Key Components

### HeroSection
- Animated greeting with Shreeya's name
- Decorative stars and sparkles
- Scroll indicator

### ChristmasScene
- Main interactive area with gift boxes
- Christmas tree, snowman, and reindeer
- Snow animation overlay
- Modal management

### Gift Boxes
- **Box 1 (Nanami)**: Character image gallery
- **Box 2 (Zoro)**: Character image gallery  
- **Box 3 (Flowers)**: Animated flower bouquet
- **Box 4 (Reminders)**: Spinning carousel with messages
- **Box 5 (Letter)**: Personal letter with envelope animation

## 📱 Mobile Responsiveness

The website is fully responsive and includes:
- Touch-friendly interactions
- Optimized layouts for mobile screens
- Readable text sizes on all devices
- Smooth animations on mobile

## 🚀 Deployment

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify
1. Build the project: `npm run build`
2. Drag the `build` folder to Netlify
3. Or connect your Git repository

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/christmas-gift-shreeya",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

## 🛠️ Development

### Available Scripts
- `npm start`: Start development server
- `npm run build`: Build for production
- `npm test`: Run tests
- `npm run eject`: Eject from Create React App

### Dependencies
- **React**: UI framework
- **Framer Motion**: Animation library
- **Tailwind CSS**: Utility-first CSS framework
- **react-snowfall**: Snow animation effect
- **Lucide React**: Icon library

## 🎯 Performance Tips

- Images are lazy-loaded for better performance
- Animations are optimized for 60fps
- Critical assets are preloaded
- Mobile-optimized touch interactions

## 💝 Special Features

- **Envelope Animation**: Multi-step letter opening sequence
- **Flower Blooming**: Staggered flower animations with floating hearts
- **3D Carousel**: Spinning reminder carousel with smooth transitions
- **Pulse Effects**: Glowing gift boxes with hover animations
- **Parallax Elements**: Floating decorative elements

## 🎄 Christmas Magic

This website is designed to create a magical, romantic Christmas experience with:
- Warm, festive color palette
- Smooth, delightful animations
- Personal, heartfelt content
- Interactive discovery elements
- Mobile-friendly design

## 📞 Support

If you encounter any issues:
1. Check that all dependencies are installed
2. Ensure Node.js version is 14 or higher
3. Verify image paths match the file structure
4. Check browser console for any errors

---

**Made with ❤️ for Shreeya's Christmas 2024**

*"Every interaction should feel special and intentional"*