import { Audio } from 'expo-av';

/**
 * Initialize audio mode for proper handling of phone calls and meetings
 * This should be called early in your app lifecycle, preferably in App.tsx or _layout.tsx
 */
export const initializeAudioMode = async (): Promise<void> => {
  try {
    console.log('Initializing audio mode for phone call/meeting handling...');
    
    // Request audio permissions
    await Audio.requestPermissionsAsync();
    
    // Configure audio mode for proper focus handling
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
    
    console.log('Audio mode initialized successfully');
  } catch (error) {
    console.error('Failed to initialize audio mode:', error);
    throw error;
  }
};

/**
 * Reset audio mode - useful when resuming from background or after errors
 */
export const resetAudioMode = async (): Promise<void> => {
  try {
    console.log('Resetting audio mode...');
    
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
    
    // Wait for audio system to stabilize
    await new Promise((resolve) => setTimeout(resolve, 200));
    
    console.log('Audio mode reset successfully');
  } catch (error) {
    console.error('Failed to reset audio mode:', error);
    throw error;
  }
};

/**
 * Check if audio focus is available (not being used by phone calls, etc.)
 */
export const checkAudioFocusAvailability = async (): Promise<boolean> => {
  try {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
    return true;
  } catch (err: any) {
    if (
      err.message?.includes("AudioFocusNotAcquiredException") ||
      err.message?.includes("Audio focus could not be acquired") ||
      err.message?.includes("Audio device unavailable")
    ) {
      return false;
    }
    return true;
  }
};
