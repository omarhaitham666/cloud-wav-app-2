import { Video } from 'expo-av';

// Global video manager to track and control all videos
class VideoManager {
  private static instance: VideoManager;
  private activeVideos: Set<Video> = new Set();

  static getInstance(): VideoManager {
    if (!VideoManager.instance) {
      VideoManager.instance = new VideoManager();
    }
    return VideoManager.instance;
  }

  // Register a video component
  registerVideo(video: Video): void {
    this.activeVideos.add(video);
  }

  // Unregister a video component
  unregisterVideo(video: Video): void {
    this.activeVideos.delete(video);
  }

  // Stop all active videos
  async stopAllVideos(): Promise<void> {
    const stopPromises = Array.from(this.activeVideos).map(async (video) => {
      try {
        if (video && typeof video.stopAsync === 'function') {
          await video.stopAsync();
        }
      } catch (error) {
        console.log('Error stopping video:', error);
      }
    });

    await Promise.all(stopPromises);
    this.activeVideos.clear();
  }

  // Pause all active videos
  async pauseAllVideos(): Promise<void> {
    const pausePromises = Array.from(this.activeVideos).map(async (video) => {
      try {
        if (video && typeof video.pauseAsync === 'function') {
          await video.pauseAsync();
        }
      } catch (error) {
        console.log('Error pausing video:', error);
      }
    });

    await Promise.all(pausePromises);
  }

  // Get count of active videos
  getActiveVideoCount(): number {
    return this.activeVideos.size;
  }
}

export const videoManager = VideoManager.getInstance();
