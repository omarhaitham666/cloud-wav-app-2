import { AppFonts } from "@/utils/fonts";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React, { useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: screenWidth } = Dimensions.get("window");
const isSmallDevice = screenWidth < 375;

interface Song {
  id: string;
  title: string;
  artist_name?: string;
  artist?: string;
  cover_url: string;
  song_url: string;
}

interface FloatingMiniPlayerProps {
  song: Song;
  isPlaying: boolean;
  onPlayPause: () => void;
  onHide: () => void;
  isRTL?: boolean;
}

const FloatingMiniPlayer: React.FC<FloatingMiniPlayerProps> = ({
  song,
  isPlaying,
  onPlayPause,
  onHide,
  isRTL = false,
}) => {
  const { t } = useTranslation();

  const handleGoToSong = useCallback(() => {
    router.push({
      pathname: "/song/[id]",
      params: { id: song.id },
    });
  }, [song.id]);

  return (
    <View
      className="absolute bottom-20 left-4 right-4 bg-gray-900/95 rounded-2xl border border-gray-700/50"
      style={{
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        direction: isRTL ? "rtl" : "ltr",
      }}
    >
      <View
        className={`flex-row items-center ${
          isRTL ? "flex-row-reverse" : ""
        }`}
        style={{
          padding: isSmallDevice ? 12 : 16,
          gap: isSmallDevice ? 12 : 16,
        }}
      >
        {/* Song Cover */}
        <TouchableOpacity
          onPress={handleGoToSong}
          activeOpacity={0.8}
          style={{
            width: isSmallDevice ? 48 : 56,
            height: isSmallDevice ? 48 : 56,
            borderRadius: isSmallDevice ? 12 : 14,
            overflow: "hidden",
          }}
        >
          <Image
            source={{ uri: song.cover_url }}
            style={{
              width: "100%",
              height: "100%",
            }}
            resizeMode="cover"
          />
        </TouchableOpacity>

        {/* Song Info */}
        <TouchableOpacity
          onPress={handleGoToSong}
          className="flex-1"
          activeOpacity={0.8}
        >
          <Text
            className="text-white"
            style={{
              fontSize: isSmallDevice ? 14 : 16,
              fontFamily: AppFonts.semibold,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
            numberOfLines={1}
          >
            {song.title}
          </Text>
          <Text
            className="text-gray-400 mt-1"
            style={{
              fontSize: isSmallDevice ? 12 : 14,
              fontFamily: AppFonts.medium,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
            numberOfLines={1}
          >
            {song.artist_name || song.artist || "Unknown Artist"}
          </Text>
        </TouchableOpacity>

        {/* Play/Pause Button */}
        <TouchableOpacity
          onPress={onPlayPause}
          className="bg-orange-500 rounded-full"
          style={{
            padding: isSmallDevice ? 10 : 12,
          }}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={isSmallDevice ? 20 : 24}
            color="white"
          />
        </TouchableOpacity>

        {/* Hide Button */}
        <TouchableOpacity
          onPress={onHide}
          className="bg-gray-700/50 rounded-full"
          style={{
            padding: isSmallDevice ? 8 : 10,
          }}
          activeOpacity={0.7}
        >
          <Ionicons
            name="close"
            size={isSmallDevice ? 16 : 18}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FloatingMiniPlayer;
