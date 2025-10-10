import { Video } from 'expo-av';
import { useCallback, useEffect, useRef } from 'react';
import { videoManager } from '@/utils/videoManager';

/**
 * Hook to manage video registration and cleanup
 * Automatically registers videos with the global video manager
 * and cleans them up when the component unmounts
 */
export const useVideoManager = () => {
  const videoRefs = useRef<{ [key: string]: Video }>({});

  // Register a video with the manager
  const registerVideo = useCallback((id: string, video: Video) => {
    if (video) {
      videoRefs.current[id] = video;
      videoManager.registerVideo(video);
    }
  }, []);

  // Unregister a specific video
  const unregisterVideo = useCallback((id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      videoManager.unregisterVideo(video);
      delete videoRefs.current[id];
    }
  }, []);

  // Get video ref callback for Video component
  const getVideoRef = useCallback((id: string) => {
    return (video: Video) => {
      registerVideo(id, video);
    };
  }, [registerVideo]);

  // Cleanup all videos when component unmounts
  useEffect(() => {
    return () => {
      Object.values(videoRefs.current).forEach((video) => {
        if (video) {
          videoManager.unregisterVideo(video);
        }
      });
      videoRefs.current = {};
    };
  }, []);

  return {
    registerVideo,
    unregisterVideo,
    getVideoRef,
    videoRefs: videoRefs.current,
  };
};
