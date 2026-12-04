import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function SkeletonShimmer() {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: 1500 }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(progress.value, [0, 1], [-200, 200]),
      },
    ],
  }));
  const AnimatedLinearGradient =
    Animated.createAnimatedComponent(LinearGradient);
  return (
    <View style={styles.skeleton}>
      <AnimatedLinearGradient
        colors={["#E8E8E8", "#FFFFFF", "#E8E8E8"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[StyleSheet.absoluteFill, animatedStyle]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    width: "100%",
    height: " 100%",
    backgroundColor: "#E8E8E8",
    borderRadius: 16,
    overflow: "hidden",
  },
});
