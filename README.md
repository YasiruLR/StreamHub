# 📺 Live TV Player

A simple React.js web application that allows users to watch live TV channels using tv.garden embeds.

## Features

- **Clean Interface**: Modern, responsive design with Tailwind CSS
- **Channel Selection**: Dropdown menu to choose from available channels
- **Live Streaming**: Embedded tv.garden player for seamless viewing
- **Real-time Updates**: Dynamic iframe source updates when switching channels
- **Mobile Friendly**: Responsive design that works on all devices

## Available Channels

- ABC TV
- BBC News  
- Sports 1

## Technologies Used

- React.js (Functional Components with Hooks)
- Tailwind CSS for styling
- tv.garden embed integration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd live-tv-player
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
  ├── App.js          # Main application component
  ├── index.js        # Entry point
  ├── index.css       # Tailwind CSS imports
  └── ...
public/
  ├── index.html      # HTML template
  ├── manifest.json   # PWA manifest
  └── ...
```

## Channel Configuration

Channels are configured in the `App.js` file as an array of objects:

```javascript
const channels = [
  { id: "abc", name: "ABC TV" },
  { id: "bbc", name: "BBC News" },
  { id: "sports1", name: "Sports 1" }
];
```

To add more channels, simply extend this array with new channel objects.

## License

This project is open source and available under the [MIT License](LICENSE).