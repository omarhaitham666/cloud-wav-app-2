import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { AppFonts } from "@/utils/fonts";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  iconSize?: number;
  iconColor?: string;
  title?: string;
  subtitle?: string;
  titleKey?: string;
  subtitleKey?: string;
  isRTL?: boolean;
  spacing?: {
    fontSize: {
      small: number;
      medium: number;
    };
  };
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "musical-notes-outline",
  iconSize = 64,
  iconColor = "#9CA3AF",
  title,
  subtitle,
  titleKey,
  subtitleKey,
  isRTL = false,
  spacing,
}) => {
  const { t } = useTranslation();

  const displayTitle = title || (titleKey ? t(titleKey) : "No items found");
  const displaySubtitle =
    subtitle || (subtitleKey ? t(subtitleKey) : "Check back later");

  return (
    <View className="flex-1 justify-center items-center my-8 py-12">
      <Ionicons name={icon} size={iconSize} color={iconColor} />
      <Text
        className="text-gray-500 text-center mt-4"
        style={{
          fontSize: spacing?.fontSize?.medium || 16,
          fontFamily: AppFonts.medium,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {displayTitle}
      </Text>
      <Text
        className="text-gray-400 text-center mt-2"
        style={{
          fontSize: spacing?.fontSize?.small || 14,
          fontFamily: AppFonts.regular,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {displaySubtitle}
      </Text>
    </View>
  );
};

export default EmptyState;
