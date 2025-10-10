import { Ionicons } from "@expo/vector-icons";
import { ResizeMode, Video } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState, useEffect, useRef } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useFocusEffect } from "@react-navigation/native";

import CreatorOrderModal from "@/components/modals/CreatorOrderModal";
import EmptyState from "@/components/EmptyState";
import {
  useGetVedioCreatersQuery,
  useGetVediosQuery,
} from "@/store/api/global/videoCreator";
import { useGetUserQuery } from "@/store/api/user/user";

const ArtistProfile = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [modalVisible, setModalVisible] = useState(false);
  const [videoLoadingStates, setVideoLoadingStates] = useState<{
    [key: string]: boolean;
  }>({});
  const [videoErrorStates, setVideoErrorStates] = useState<{
    [key: string]: boolean;
  }>({});
  const videoRefs = useRef<{ [key: string]: Video }>({});

  const { data, isLoading: isFetching } = useGetVedioCreatersQuery(id);
  const { data: vedios, isLoading } = useGetVediosQuery(id);
  const { data: user } = useGetUserQuery();

  const isOwnProfile =
    user?.video_creator_id && user.video_creator_id === Number(id);

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        Object.values(videoRefs.current).forEach(async (videoRef) => {
          if (videoRef) {
            try {
              const status = await videoRef.getStatusAsync();
              if (status.isLoaded && status.isPlaying) {
                await videoRef.pauseAsync();
              }
            } catch (error) {
              // Ignore errors
            }
          }
        });
      };
    }, [])
  );

  useEffect(() => {
    const currentVideoRefs = videoRefs.current;
    return () => {
      Object.values(currentVideoRefs).forEach((videoRef) => {
        if (videoRef) {
          videoRef.unloadAsync().catch(() => {
            // Ignore errors during cleanup
          });
        }
      });
    };
  }, []);

  const handleVideoLoadStart = (videoId: string) => {
    setVideoLoadingStates((prev) => ({ ...prev, [videoId]: true }));
    setVideoErrorStates((prev) => ({ ...prev, [videoId]: false }));
  };

  const handleVideoLoad = (videoId: string) => {
    setVideoLoadingStates((prev) => ({ ...prev, [videoId]: false }));
  };

  const handleVideoError = (videoId: string) => {
    setVideoLoadingStates((prev) => ({ ...prev, [videoId]: false }));
    setVideoErrorStates((prev) => ({ ...prev, [videoId]: true }));
  };

  if (isFetching) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <ActivityIndicator size="large" color="#f9a826" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={["#4f46e5", "#6d28d9"]}
        className="pt-12 pb-10 px-5"
      >
        <StatusBar barStyle="light-content" />
        <View className="flex-row justify-between items-center mb-8">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/20 justify-center items-center"
          >
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        <View className="items-center mb-6">
          <Image
            source={{
              uri:
                "https://api.cloudwavproduction.com/storage/" +
                data?.profile_image,
            }}
            className="w-36 h-36 rounded-full border-4 border-white"
          />
          <Text className="text-2xl font-bold text-white mt-2">
            {data?.name}
          </Text>
          <Text className="text-sm text-white/90">{data?.division}</Text>

          {!isOwnProfile && (
            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              className="bg-green-500 rounded-full px-5 py-3 mt-3 shadow-md"
            >
              <Text className="text-white font-semibold">
                {t("artistProfile.orderNow")}
              </Text>
            </TouchableOpacity>
          )}

          {isOwnProfile && (
            <View className="bg-gray-500 rounded-full px-5 py-3 mt-3 shadow-md">
              <Text className="text-white font-semibold text-center">
                {t("artistProfile.thisIsYourProfile")}
              </Text>
            </View>
          )}
        </View>
      </LinearGradient>

      <FlatList
        data={vedios?.videos ?? []}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          padding: 20,
          flexGrow: 1,
          ...((!vedios?.videos || vedios.videos.length === 0) && {
            justifyContent: "center",
          }),
        }}
        ListHeaderComponent={() =>
          vedios?.videos && vedios.videos.length > 0 ? (
            <Text className="text-xl font-bold text-gray-800 mb-4">
              {t("artistProfile.videos")}
            </Text>
          ) : null
        }
        ListEmptyComponent={
          !isLoading && (!vedios?.videos || vedios.videos.length === 0) ? (
            <EmptyState
              icon="videocam-outline"
              title={t("artistProfile.noVideosFound")}
              subtitle={t("artistProfile.noVideosSubtitle")}
            />
          ) : null
        }
        renderItem={({ item }) => {
          const videoId = item.id.toString();
          const isLoading = videoLoadingStates[videoId];
          const hasError = videoErrorStates[videoId];

          return (
            <View className="bg-white rounded-2xl shadow-md mb-5 overflow-hidden">
              <View
                style={{
                  width: "100%",
                  height: 220,
                  backgroundColor: "black",
                  position: "relative",
                }}
              >
                {isLoading && (
                  <View className="absolute inset-0 justify-center items-center bg-black/50 z-10">
                    <ActivityIndicator size="large" color="#f9a826" />
                    <Text className="text-white mt-2 text-sm">
                      {t("artistProfile.loadingVideo")}
                    </Text>
                  </View>
                )}

                {hasError && (
                  <View className="absolute inset-0 justify-center items-center bg-black/50 z-10">
                    <Ionicons
                      name="alert-circle-outline"
                      size={48}
                      color="#ef4444"
                    />
                    <Text className="text-white mt-2 text-sm text-center">
                      {t("artistProfile.failedToLoadVideo")}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        setVideoErrorStates((prev) => ({
                          ...prev,
                          [videoId]: false,
                        }));
                        setVideoLoadingStates((prev) => ({
                          ...prev,
                          [videoId]: true,
                        }));
                      }}
                      className="mt-2 px-4 py-2 bg-red-500 rounded-lg"
                    >
                      <Text className="text-white text-sm">
                        {t("artistProfile.retry")}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                <Video
                  ref={(ref) => {
                    if (ref) {
                      videoRefs.current[videoId] = ref;
                    }
                  }}
                  source={{ uri: item.url }}
                  useNativeControls
                  shouldPlay={false}
                  resizeMode={ResizeMode.CONTAIN}
                  style={{
                    width: "100%",
                    height: 220,
                    backgroundColor: "black",
                  }}
                  onLoadStart={() => handleVideoLoadStart(videoId)}
                  onLoad={() => handleVideoLoad(videoId)}
                  onError={() => handleVideoError(videoId)}
                  // Performance optimizations for expo-av
                  isLooping={false}
                  isMuted={false}
                  shouldCorrectPitch={true}
                  progressUpdateIntervalMillis={1000}
                  positionMillis={0}
                />
              </View>
              <View className="p-4">
                <Text className="text-lg font-semibold text-gray-900">
                  {item.title}
                </Text>
                <Text className="text-sm text-gray-500 mt-1">
                  {new Date(item.created_at).toDateString()}
                </Text>
              </View>
            </View>
          );
        }}
      />

      {!isOwnProfile && (
        <CreatorOrderModal
          visible={modalVisible}
          id={id}
          name={data?.name ?? ""}
          private_price={String(data?.private_price) ?? "0"}
          bussiness_price={String(data?.bussiness_price) ?? "0"}
          onClose={() => setModalVisible(false)}
        />
      )}
    </View>
  );
};

export default ArtistProfile;
