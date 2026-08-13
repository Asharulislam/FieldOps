import AppImages from "@/core/constants/AppImages";
import { ImageBackground, StyleSheet, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScreenBackground({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return (
    <SafeAreaView style={[styles.safe, style]}>
      <ImageBackground
        source={AppImages.onboardingBg}
        style={styles.bg}
        resizeMode="cover"
      >
        {children}
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },
});
