# 🎮 Tic-Tac-Toe Game

A modern, visually stunning tic-tac-toe game with smooth animations and premium design.

![Tic-Tac-Toe Game](https://img.shields.io/badge/Game-Tic--Tac--Toe-blue?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### Core Gameplay
- ✅ **Two-player mode** - Play with a friend locally
- ✅ **Win detection** - Automatic detection of winning combinations
- ✅ **Draw detection** - Recognizes when the game ends in a tie
- ✅ **Score tracking** - Keeps track of wins for each player and ties
- ✅ **Turn indicator** - Clear visual indicator of whose turn it is

### User Experience
- 🎨 **Modern design** - Premium, vibrant aesthetics with gradients
- ✨ **Smooth animations** - Micro-interactions and transitions throughout
- 📱 **Responsive layout** - Works beautifully on all device sizes
- ⌨️ **Keyboard support** - Play using number keys, reset with 'R', close modal with 'Esc'
- 🎯 **Visual feedback** - Hover effects, winning cell highlights, and more

### Design Highlights
- **Glassmorphism effects** with backdrop blur
- **Vibrant color gradients** for a modern look
- **Poppins font** from Google Fonts for clean typography
- **Smooth pop-in animations** when placing marks
- **Winning cell highlights** with glowing effects
- **Beautiful result modal** with celebration icons

## 🚀 Getting Started

### Installation

1. Clone or download this repository
2. No build process required - it's pure HTML, CSS, and JavaScript!

### Running the Game

Simply open `index.html` in your web browser:

```bash
# Option 1: Open directly
open index.html

# Option 2: Use a local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000
```

## 🎮 How to Play

### Mouse Controls
1. **Start Playing**: Click on any empty cell to place your mark
2. **New Game**: Click the "New Game" button to reset the board
3. **Play Again**: After a game ends, click "Play Again" in the modal

### Keyboard Controls (Enhancement)
- **Number Keys (1-9)**: Select cells directly
  - 1, 2, 3 = Top row (left to right)
  - 4, 5, 6 = Middle row (left to right)
  - 7, 8, 9 = Bottom row (left to right)
- **R Key**: Reset the game
- **Escape Key**: Close the result modal

### Game Rules
- Players alternate between X and O
- First player to get 3 in a row (horizontally, vertically, or diagonally) wins
- If all cells are filled with no winner, the game is a draw
- Scores persist across multiple rounds

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --player-x-color: #667eea;  /* Player X color */
    --player-o-color: #f5576c;  /* Player O color */
    --bg-primary: #0f0e17;      /* Background color */
    /* ... more variables ... */
}
```

### Adjusting Animations

Modify the animation timings:

```css
:root {
    --transition-fast: 0.2s ease;
    --transition-base: 0.3s ease;
    --transition-slow: 0.5s ease;
}
```

### Changing Fonts

Replace the Google Font in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

Then update the CSS variable:

```css
:root {
    --font-family: 'YourFont', sans-serif;
}
```

## 📁 Project Structure

```
tictactoe/
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # Game logic and interactivity
└── README.md       # This file
```

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid, Flexbox, and CSS Variables
- **Vanilla JavaScript** - No frameworks or libraries required

### Browser Support
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (not supported)

### Performance
- **60fps animations** - Smooth transitions on all devices
- **Lightweight** - No external dependencies
- **Fast load times** - Minimal file sizes

## 🎯 Future Enhancements

Potential features to add:

- [ ] **AI opponent** - Single-player mode
- [ ] **Difficulty levels** - Easy, Medium, Hard AI
- [ ] **Sound effects** - Audio feedback for moves and wins
- [ ] **Theme toggle** - Light/dark mode switcher
- [ ] **Game history** - View past games
- [ ] **Online multiplayer** - Play with friends remotely
- [ ] **Animations library** - More elaborate entrance/exit effects
- [ ] **Custom player names** - Personalize the experience

## 📝 License

This project is open source and available for anyone to use and modify.

## 🙏 Credits

- **Design & Development**: Created following modern web design best practices
- **Font**: [Poppins](https://fonts.google.com/specimen/Poppins) by Google Fonts
- **Icons**: Reset icon using inline SVG

## 🎉 Enjoy!

Have fun playing Tic-Tac-Toe! If you have any questions or suggestions, feel free to reach out.

---

**Made with ❤️ and lots of CSS animations**
