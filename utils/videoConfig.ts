// Video configuration for optimal performance with expo-av
export const VIDEO_CONFIG = {
  // Performance settings for expo-av
  performance: {
    isLooping: false, // Don't loop videos for better performance
    isMuted: false, // Keep audio enabled
    shouldCorrectPitch: true, // Correct pitch for better audio quality
    progressUpdateIntervalMillis: 1000, // Update progress every second
    positionMillis: 0, // Start from beginning
  },

  // Loading optimizations
  loading: {
    resizeMode: "contain" as const, // Maintain aspect ratio
    useNativeControls: true, // Use native controls for better performance
    shouldPlay: false, // Don't autoplay for better loading
  },

  // Error handling
  errorHandling: {
    maxRetries: 3, // Maximum retry attempts
    retryDelay: 2000, // Delay between retries (2 seconds)
  },
};

// Video quality presets for different network conditions
export const VIDEO_QUALITY_PRESETS = {
  low: {
    bitrate: 500000, // 500 kbps
    width: 640,
    height: 360,
  },
  medium: {
    bitrate: 1000000, // 1 Mbps
    width: 854,
    height: 480,
  },
  high: {
    bitrate: 2500000, // 2.5 Mbps
    width: 1280,
    height: 720,
  },
  auto: {
    // Let the player decide based on network conditions
    bitrate: undefined,
    width: undefined,
    height: undefined,
  },
};
