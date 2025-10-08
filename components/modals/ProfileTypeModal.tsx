import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { AppFonts } from "@/utils/fonts";
import { useTranslation } from "react-i18next";

interface ProfileTypeModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectArtist: () => void;
  onSelectVideoCreator: () => void;
}

const ProfileTypeModal: React.FC<ProfileTypeModalProps> = ({
  visible,
  onClose,
  onSelectArtist,
  onSelectVideoCreator,
}) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={["#1A1A2E", "#16213E", "#0F3460"]}
            style={styles.modalContent}
          >
            <View style={styles.header}>
              <Text
                style={[styles.title, { textAlign: isRTL ? "right" : "left" }]}
              >
                {t("profile.user.selectProfileType") || "Select Profile Type"}
              </Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <Text
              style={[styles.subtitle, { textAlign: isRTL ? "right" : "left" }]}
            >
              {t("profile.user.selectProfileTypeMessage") ||
                "Choose which profile you want to update. You'll then be able to select a profile image."}
            </Text>

            <View style={styles.optionsContainer}>
              <TouchableOpacity
                onPress={onSelectArtist}
                style={styles.optionButton}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#10B981", "#059669"]}
                  style={styles.optionGradient}
                >
                  <FontAwesome5 name="music" size={32} color="white" />
                  <Text style={styles.optionTitle}>
                    {t("profile.user.updateArtistProfile") ||
                      "Update Artist Profile"}
                  </Text>
                  <Text style={styles.optionDescription}>
                    {t("profile.user.updateArtistProfileDesc") ||
                      "Update your artist information and profile image"}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={onSelectVideoCreator}
                style={styles.optionButton}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#8B5CF6", "#7C3AED"]}
                  style={styles.optionGradient}
                >
                  <Ionicons name="videocam" size={32} color="white" />
                  <Text style={styles.optionTitle}>
                    {t("profile.user.updateVideoCreatorProfile") ||
                      "Update Video Creator Profile"}
                  </Text>
                  <Text style={styles.optionDescription}>
                    {t("profile.user.updateVideoCreatorProfileDesc") ||
                      "Update your video creator information and profile image"}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    width: "100%",
    maxWidth: 400,
  },
  modalContent: {
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: AppFonts.bold,
    color: "white",
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: AppFonts.medium,
    color: "#A0AEC0",
    marginBottom: 24,
    lineHeight: 22,
  },
  optionsContainer: {
    gap: 16,
  },
  optionButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  optionGradient: {
    padding: 20,
    alignItems: "center",
    borderRadius: 12,
  },
  optionTitle: {
    fontSize: 18,
    fontFamily: AppFonts.bold,
    color: "white",
    marginTop: 12,
    marginBottom: 8,
    textAlign: "center",
  },
  optionDescription: {
    fontSize: 14,
    fontFamily: AppFonts.medium,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    lineHeight: 20,
  },
});

export default ProfileTypeModal;
