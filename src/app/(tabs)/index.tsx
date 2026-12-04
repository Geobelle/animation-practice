import { Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const scale = useSharedValue(1);

  const handlePress = () => {
    scale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1, {
        damping: 22,
        stiffness: 150,
      }),
    );
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={animatedStyle}>
        <Pressable style={styles.box} onPress={handlePress}>
          <Text style={styles.text}>Press Me</Text>
        </Pressable>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: 200,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#873F30",
    paddingVertical: 4,
    paddingHorizontal: 2,
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
