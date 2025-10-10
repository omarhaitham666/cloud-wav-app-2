import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import GlobalAudioService from '@/services/globalAudioService';

interface Song {
  id: string;
  title: string;
  artist_name?: string;
  artist?: string;
  cover_url: string;
  song_url: string;
}

interface FloatingPlayerContextType {
  isVisible: boolean;
  currentSong: Song | null;
  isPlaying: boolean;
  showPlayer: (song: Song) => void;
  hidePlayer: () => void;
  togglePlayPause: () => void;
  playSong: () => void;
  pauseSong: () => void;
  setCurrentSong: (song: Song | null) => void;
  setIsPlaying: (playing: boolean) => void;
}

const FloatingPlayerContext = createContext<FloatingPlayerContextType | undefined>(undefined);

export const useFloatingPlayer = () => {
  const context = useContext(FloatingPlayerContext);
  if (!context) {
    throw new Error('useFloatingPlayer must be used within a FloatingPlayerProvider');
  }
  return context;
};

interface FloatingPlayerProviderProps {
  children: React.ReactNode;
}

export const FloatingPlayerProvider: React.FC<FloatingPlayerProviderProps> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioService = GlobalAudioService.getInstance();

  useEffect(() => {
    // Initialize audio service
    audioService.initialize();

    // Set up callbacks
    audioService.setCallbacks({
      onPlaybackStateChange: (playing) => {
        setIsPlaying(playing);
      },
      onSongChange: (song) => {
        setCurrentSong(song);
        if (song) {
          setIsVisible(true);
        }
      },
      onError: (error) => {
        console.error('Audio service error:', error);
      },
    });

    return () => {
      // Cleanup
      audioService.unload();
    };
  }, []);

  const showPlayer = useCallback(async (song: Song) => {
    try {
      const success = await audioService.loadSong(song);
      if (success) {
        setCurrentSong(song);
        setIsVisible(true);
      }
    } catch (error) {
      console.error('Failed to load song:', error);
    }
  }, [audioService]);

  const hidePlayer = useCallback(async () => {
    await audioService.unload();
    setIsVisible(false);
    setCurrentSong(null);
    setIsPlaying(false);
  }, [audioService]);

  const togglePlayPause = useCallback(async () => {
    if (isPlaying) {
      await audioService.pause();
    } else {
      await audioService.play();
    }
  }, [isPlaying, audioService]);

  const playSong = useCallback(async () => {
    await audioService.play();
  }, [audioService]);

  const pauseSong = useCallback(async () => {
    await audioService.pause();
  }, [audioService]);

  const value: FloatingPlayerContextType = {
    isVisible,
    currentSong,
    isPlaying,
    showPlayer,
    hidePlayer,
    togglePlayPause,
    playSong,
    pauseSong,
    setCurrentSong,
    setIsPlaying,
  };

  return (
    <FloatingPlayerContext.Provider value={value}>
      {children}
    </FloatingPlayerContext.Provider>
  );
};
