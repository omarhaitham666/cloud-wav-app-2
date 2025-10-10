import CustomHeader from "@/components/CustomHeader";
import EmptyState from "@/components/EmptyState";
import ServicesSection from "@/components/ServicesSection";
import { SongCard } from "@/components/cards/SongCard";
import { useAuthRefresh } from "@/hooks/useAuthRefresh";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import { useGetTrendSongQuery } from "@/store/api/global/song";
import { useGetUserQuery } from "@/store/api/user/user";
import { getResponsiveSpacing, getSafeAreaInsets } from "@/utils/animations";
import { AppFonts } from "@/utils/fonts";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const HomePage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const { data, isLoading, refetch } = useGetTrendSongQuery();
  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useGetUserQuery();

  // Debug user data
  console.log("User data in home:", {
    userData,
    userLoading,
    userError,
    hasProfileImage: !!userData?.profile_image,
    userRole: userData?.role,
    shouldShowProfile:
      userData?.profile_image &&
      (userData?.role?.includes("artist") ||
        userData?.role?.includes("videoCreator") ||
        userData?.role?.includes("user,artist") ||
        userData?.role?.includes("user,videoCreator") ||
        userData?.role?.includes("user,artist,videoCreator")),
  });

  const spacing = getResponsiveSpacing();
  const safeArea = getSafeAreaInsets();

  useAuthRefresh(() => {
    refetch();
  });

  const { refreshControl, scrollViewRef, TopLoader } = usePullToRefresh({
    onRefresh: async () => {
      await refetch();
    },
    scrollToTopOnRefresh: true,
    showTopLoader: true,
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <TopLoader />
      <View style={{ flex: 1 }}>
        <ScrollView
          ref={scrollViewRef}
          refreshControl={refreshControl as any}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: safeArea.bottom + 20 }}
        >
          <View>
            <ImageBackground
              source={require("../../../assets/images/Rectangle.png")}
              resizeMode="cover"
              className="w-full"
              style={{
                height: 350,
                padding: spacing.padding.medium,
                paddingTop: safeArea.top + spacing.padding.medium,
              }}
            >
              <View className="flex-row justify-end items-center mb-4">
                <CustomHeader transparent colorIcon="white" />
              </View>

              <View className="items-center ">
                <View
                  className="bg-white rounded-full p-4 shadow-lg"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.25,
                    shadowRadius: 8,
                    elevation: 8,
                  }}
                >
                  {!userLoading &&
                  userData?.profile_image &&
                  (userData?.role?.includes("artist") ||
                    userData?.role?.includes("videoCreator") ||
                    userData?.role?.includes("user,artist") ||
                    userData?.role?.includes("user,videoCreator") ||
                    userData?.role?.includes("user,artist,videoCreator")) ? (
                    <Image
                      source={{ uri: userData.profile_image }}
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 30,
                      }}
                      resizeMode="cover"
                      onError={(error) => {
                        console.log("Profile image load error:", error);
                      }}
                      onLoad={() => {
                        console.log("Profile image loaded successfully");
                      }}
                    />
                  ) : (
                    <Image
                      source={require("../../../assets/images/logo.png")}
                      style={{
                        width: 60,
                        height: 60,
                      }}
                      resizeMode="contain"
                    />
                  )}
                </View>
              </View>

              <View className="flex-1 justify-center">
                <Text
                  className="text-white mb-2"
                  style={{
                    fontSize: spacing.fontSize.small,
                    fontFamily: AppFonts.semibold,
                    textAlign: "left",
                  }}
                >
                  {t("home.brand")}
                </Text>

                <Text
                  className="text-white leading-7 mb-3"
                  style={{
                    fontSize: spacing.fontSize.xlarge,
                    fontFamily: AppFonts.semibold,
                    textAlign: "left",
                  }}
                >
                  {t("home.hero.title")}
                </Text>

                <Text
                  className="text-white mb-6"
                  style={{
                    fontSize: spacing.fontSize.medium,
                    fontFamily: AppFonts.semibold,
                    textAlign: "left",
                  }}
                >
                  {t("home.hero.subtitle")}
                </Text>

                <View className="flex-row items-center">
                  <TouchableOpacity
                    onPress={() => router.push("/music")}
                    className="bg-white flex-row items-center gap-3 px-6 py-3 rounded-full shadow-lg"
                    style={{
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.3,
                      shadowRadius: 8,
                      elevation: 8,
                    }}
                  >
                    <Text
                      className="text-red-500"
                      style={{
                        fontSize: spacing.fontSize.small,
                        fontFamily: AppFonts.semibold,
                      }}
                    >
                      {t("home.buttons.play")}
                    </Text>
                    <Ionicons
                      name="play"
                      size={spacing.iconSize.small}
                      color="red"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </ImageBackground>
          </View>

          <View>
            <ServicesSection />
          </View>

          <View
            className="mb-16"
            style={{
              marginHorizontal: spacing.padding.medium,
              marginTop: spacing.margin.large,
            }}
          >
            <Text
              className="mb-4"
              style={{
                fontSize: spacing.fontSize.xlarge,
                fontFamily: AppFonts.semibold,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("home.sections.trendingSongs")}
            </Text>

            {isLoading ? (
              <View className="flex-1 justify-center items-center my-8">
                <ActivityIndicator size="large" color="#0000ff" />
              </View>
            ) : data && data.length > 0 ? (
              <FlatList
                data={data}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: spacing.padding.medium }}
                renderItem={({ item, index }) => (
                  <View style={{ marginRight: spacing.margin.small }}>
                    <SongCard
                      id={item.id}
                      key={item.id}
                      title={item.title}
                      artist={item.artist}
                      audio_url={item.audio_url}
                      cover_url={item.cover_url}
                      debug_path={item.debug_path}
                      isInAlbom={false}
                    />
                  </View>
                )}
              />
            ) : (
              <EmptyState
                icon="musical-notes-outline"
                titleKey="home.noSongsFound"
                subtitleKey="home.noSongsFoundSubtitle"
                isRTL={isRTL}
                spacing={spacing}
              />
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomePage;
