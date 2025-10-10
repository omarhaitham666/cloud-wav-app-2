import { Audio } from "expo-av";
import * as Notifications from "expo-notifications";

interface Song {
  id: string;
  title: string;
  artist_name?: string;
  artist?: string;
  cover_url: string;
  song_url: string;
}

interface GlobalAudioServiceCallbacks {
  onPlaybackStateChange?: (isPlaying: boolean) => void;
  onSongChange?: (song: Song | null) => void;
  onError?: (error: string) => void;
}

class GlobalAudioService {
  private static instance: GlobalAudioService;
  private sound: Audio.Sound | null = null;
  private currentSong: Song | null = null;
  private isPlaying: boolean = false;
  private callbacks: GlobalAudioServiceCallbacks = {};
  private positionUpdateInterval: NodeJS.Timeout | null = null;

  private constructor() {}

  static getInstance(): GlobalAudioService {
    if (!GlobalAudioService.instance) {
      GlobalAudioService.instance = new GlobalAudioService();
    }
    return GlobalAudioService.instance;
  }

  async initialize() {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      console.error("Failed to initialize audio service:", error);
    }
  }

  setCallbacks(callbacks: GlobalAudioServiceCallbacks) {
    this.callbacks = callbacks;
  }

  async loadSong(song: Song) {
    try {
      // Unload previous song if exists
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
      }

      if (!song.song_url || !song.song_url.trim()) {
        throw new Error("Invalid audio URL");
      }

      const { sound } = await Audio.Sound.createAsync(
        { uri: song.song_url.trim() },
        {
          shouldPlay: false,
          isLooping: false,
          volume: 1.0,
          rate: 1.0,
          shouldCorrectPitch: true,
        }
      );

      this.sound = sound;
      this.currentSong = song;
      this.callbacks.onSongChange?.(song);

      // Set up status update listener
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          if (status.isPlaying !== undefined && status.isPlaying !== this.isPlaying) {
            this.isPlaying = status.isPlaying;
            this.callbacks.onPlaybackStateChange?.(status.isPlaying);
          }
        } else if (status.error) {
          const errorMessage = `Audio error: ${status.error}`;
          this.callbacks.onError?.(errorMessage);
        }
      });

      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to load song";
      this.callbacks.onError?.(errorMessage);
      return false;
    }
  }

  async play() {
    if (!this.sound) return false;

    try {
      await this.sound.playAsync();
      this.isPlaying = true;
      this.callbacks.onPlaybackStateChange?.(true);
      this.startPositionTracking();
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to play";
      this.callbacks.onError?.(errorMessage);
      return false;
    }
  }

  async pause() {
    if (!this.sound) return false;

    try {
      await this.sound.pauseAsync();
      this.isPlaying = false;
      this.callbacks.onPlaybackStateChange?.(false);
      this.stopPositionTracking();
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to pause";
      this.callbacks.onError?.(errorMessage);
      return false;
    }
  }

  async stop() {
    if (!this.sound) return false;

    try {
      await this.sound.stopAsync();
      await this.sound.setPositionAsync(0);
      this.isPlaying = false;
      this.callbacks.onPlaybackStateChange?.(false);
      this.stopPositionTracking();
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to stop";
      this.callbacks.onError?.(errorMessage);
      return false;
    }
  }

  async seekTo(positionMillis: number) {
    if (!this.sound) return false;

    try {
      await this.sound.setPositionAsync(positionMillis);
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to seek";
      this.callbacks.onError?.(errorMessage);
      return false;
    }
  }

  async unload() {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
      }
      this.currentSong = null;
      this.isPlaying = false;
      this.stopPositionTracking();
      this.callbacks.onSongChange?.(null);
      this.callbacks.onPlaybackStateChange?.(false);
    } catch (error) {
      console.error("Failed to unload audio:", error);
    }
  }

  getCurrentSong(): Song | null {
    return this.currentSong;
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }

  private startPositionTracking() {
    this.stopPositionTracking();
    this.positionUpdateInterval = setInterval(async () => {
      if (this.sound && this.isPlaying) {
        try {
          const status = await this.sound.getStatusAsync();
          if (status.isLoaded) {
            const position = status.positionMillis || 0;
            const duration = status.durationMillis || 0;
            
            // Check if song ended
            if (position >= duration - 100) {
              await this.stop();
            }
          }
        } catch (error) {
          console.error("Error tracking position:", error);
        }
      }
    }, 1000);
  }

  private stopPositionTracking() {
    if (this.positionUpdateInterval) {
      clearInterval(this.positionUpdateInterval);
      this.positionUpdateInterval = null;
    }
  }
}

export default GlobalAudioService;
