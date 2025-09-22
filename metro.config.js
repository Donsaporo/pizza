// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Add 'mjs' to source extensions to handle ESM modules
config.resolver.sourceExts = [...config.resolver.sourceExts, 'mjs'];

// Set explicit project root
config.projectRoot = __dirname;

// Watch node_modules to ensure all files are monitored
config.watchFolders = [
  path.resolve(__dirname, 'node_modules'),
  __dirname,
];

// Simplified and safer symbolicator configuration
config.symbolicator = {
  customizeFrame: (frame) => {
    try {
      // Only process if frame has a file property and it's a string
      if (frame && typeof frame.file === 'string' && frame.file.length > 0) {
        // Only clean query parameters from HTTP/HTTPS URLs, not file paths
        if (frame.file.startsWith('http') && frame.file.includes('?')) {
          frame.file = frame.file.split('?')[0];
        }
      }
      return frame;
    } catch (error) {
      // If any error occurs, return the frame unchanged but collapsed
      return { ...frame, collapse: true };
    }
  },
  shouldSymbolicate: () => true,
};

module.exports = config;