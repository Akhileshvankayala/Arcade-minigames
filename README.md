# 🎮 Mini Arcade Vault

A collection of classic arcade-style mini games built with Next.js, React, and Tailwind CSS. Test your reflexes, memory, and visual skills with these engaging retro-inspired games!

## 🌟 Featured Games

### 🐹 Whack-a-Mole
**Quick reflexes needed! Hit the moles before they disappear.**
- **Objective**: Click on moles as they pop up from holes
- **Duration**: 60-second challenge
- **Difficulty Levels**:
  - Easy: Moles appear for 5 seconds
  - Medium: Moles appear for 3 seconds  
  - Hard: Moles appear for 1 second
- **Features**: Score tracking, visual feedback, mole images

### 🧠 Simon Memory
**Test your memory with the classic color sequence game.**
- **Objective**: Repeat the color sequence shown by the game
- **Mechanics**: Each level adds one more color to remember
- **Features**: 
  - Color-specific sound effects
  - Visual animations for both sequence display and user input
  - Progressive difficulty
  - Level tracking
- **Challenge**: One mistake and you're out!

### ⚡ Reaction Tester
**Test your lightning-fast reflexes with the bulb grid challenge.**
- **Objective**: Click on illuminated bulbs as quickly as possible
- **Features**: Speed testing, reaction time measurement
- **Challenge**: How fast are your reflexes?

### 🎨 Color Spotter
**Find the different colored box before time runs out!**
- **Objective**: Identify the box with a slightly different color
- **Features**: Visual perception challenge, time pressure
- **Challenge**: Test your color discrimination skills

## 🎨 Design Philosophy

The application features a natural, earth-toned color palette inspired by forest themes:
- **Deep Forest Green** (#043915) - Backgrounds and depth
- **Medium Green** (#4C763B) - Primary elements and buttons
- **Light Green** (#B0CE88) - Secondary text and accents
- **Soft Yellow** (#FFFD8F) - Highlights and interactive elements

This design choice creates a calm, professional appearance that's easy on the eyes during extended play sessions.

## 🚀 Technologies Used

- **Framework**: Next.js 15.2.4
- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Audio**: HTML5 Audio API for sound effects

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with global styles
│   ├── page.tsx            # Home page with game selection
│   └── globals.css         # Global CSS and Tailwind imports
├── components/
│   ├── games/
│   │   ├── WhackAMoleGame.tsx     # Whack-a-Mole game component
│   │   ├── SimonGame.tsx          # Simon Memory game component
│   │   ├── ReactionTimeGame.tsx   # Reaction Time game component
│   │   └── ColorSpotterGame.tsx   # Color Spotter game component
│   └── ui/                        # Reusable UI components (Radix UI)
├── hooks/
│   └── use-toast.ts        # Toast notification hook
├── lib/
│   └── utils.ts            # Utility functions
└── public/
    ├── blue.mp3            # Sound effect for blue button
    ├── green.mp3           # Sound effect for green button
    ├── red.mp3             # Sound effect for red button
    ├── yellow.mp3          # Sound effect for yellow button
    ├── wrong.mp3           # Sound effect for incorrect answers
    └── mole-hole.jpg       # Mole image for Whack-a-Mole game
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Arcade mini games"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## 🎯 Game Features

### Common Features Across All Games
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: CSS transitions and transforms for enhanced UX
- **Sound Effects**: Audio feedback for user interactions
- **Score Tracking**: Real-time score updates and final score display
- **Natural Theming**: Consistent forest-inspired color scheme
- **Accessibility**: Proper contrast ratios and keyboard navigation

### Whack-a-Mole Specific Features
- **Three Difficulty Levels**: Adjustable mole appearance duration
- **Random Mole Spawning**: Unpredictable mole positions
- **Visual Feedback**: Hit animations and score indicators
- **60-Second Timer**: Automatic game ending
- **High Score Potential**: Unlimited scoring during time limit

### Simon Memory Specific Features
- **Progressive Difficulty**: Each level adds one more color
- **Audio-Visual Feedback**: Both sound and visual cues
- **Color Animation**: Zoom and brightness effects for active colors
- **Memory Challenge**: Increasingly complex sequences
- **Performance Metrics**: Level reached as success indicator

## 🔧 Customization

### Adding New Games
To add a new game to the collection:

1. Create a new component in `components/games/`
2. Follow the existing pattern with `onBack` prop for navigation
3. Add the game to the main page in `app/page.tsx`
4. Update the game selection grid and routing logic

### Modifying Colors
The color scheme is defined using Tailwind CSS custom colors:
- Update colors in the components using the bracket notation: `bg-[#043915]`
- Maintain consistency across all game components
- Test contrast ratios for accessibility

### Adding Sound Effects
1. Place audio files in the `public/` directory
2. Use the HTML5 Audio API to play sounds
3. Implement proper error handling for audio playback
4. Consider browser autoplay policies

## 🎮 How to Play

### Getting Started
1. **Launch the application** in your web browser
2. **Select a game** from the home screen by clicking on any game card
3. **Read the instructions** provided in each game's menu
4. **Choose difficulty** (where applicable) and start playing
5. **Use the back button** to return to the main menu anytime

### Tips for Best Experience
- **Use headphones** for the full audio experience in Simon Memory
- **Play in a well-lit environment** for Color Spotter game
- **Take breaks** between intense sessions to maintain performance
- **Challenge friends** to beat your high scores

## 🌐 Browser Compatibility

- **Chrome**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Mobile browsers**: Responsive design works on all modern mobile browsers

## 📱 Mobile Experience

The application is fully responsive and provides an excellent mobile gaming experience:
- **Touch-friendly buttons**: Optimized button sizes for mobile
- **Responsive layouts**: Adapts to different screen sizes
- **Performance optimized**: Smooth animations on mobile devices
- **Landscape and portrait**: Works in both orientations

## 🔮 Future Enhancements

Potential features for future updates:
- **High Score Persistence**: Local storage for personal bests
- **More Games**: Additional classic arcade games
- **Multiplayer Mode**: Compete with friends online
- **Achievements System**: Unlock badges for accomplishments
- **Custom Themes**: Alternative color schemes
- **Statistics**: Detailed performance analytics

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome! If you find bugs or have ideas for improvements, please feel free to reach out.

## 📄 License

This project is created for educational and entertainment purposes. All game concepts are inspired by classic arcade games.

## 🎉 Acknowledgments

- Inspired by classic arcade games and retro gaming culture
- Built with modern web technologies for optimal performance
- Designed with accessibility and user experience in mind

---

**Built with ❤️ for arcade game enthusiasts**

Enjoy playing and testing your skills with these classic mini games!