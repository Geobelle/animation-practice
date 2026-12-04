import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RecipesScreen() {
  const [heartPressed, setHeartPressed] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const scale = useSharedValue(1);

  const rotation = useSharedValue(0);
  const bookmarkScale = useSharedValue(1);

  const handlePress = () => {
    setHeartPressed((prev) => !prev);
    scale.value = withSequence(
      withTiming(0.5, { duration: 100 }),
      withSpring(1, {
        damping: 15,
        stiffness: 150,
      }),
    );
  };
  const handleBookmarkPress = () => {
    setBookmarked((prev) => !prev);

    bookmarkScale.value = withSequence(
      withTiming(1.3, { duration: 150 }),
      withSpring(1),
    );

    rotation.value = withSequence(
      withTiming(-45, { duration: 250 }),
      withSpring(0),
    );
  };
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const bookmarkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: bookmarkScale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ marginBottom: 50 }}>
        <Animated.View style={animatedStyle}>
          <Pressable style={styles.box} onPress={handlePress}>
            {heartPressed ? (
              <Ionicons name="heart" size={40} color="#FF0000" />
            ) : (
              <Ionicons name="heart-outline" size={40} color="#873F30" />
            )}
          </Pressable>
        </Animated.View>
      </View>

      <Animated.View style={bookmarkAnimatedStyle}>
        <Pressable onPress={handleBookmarkPress}>
          {bookmarked ? (
            <Ionicons name="bookmark" size={40} color="#873F30" />
          ) : (
            <Ionicons name="bookmark-outline" size={40} color="#873F30" />
          )}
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
    justifyContent: "center",
    alignItems: "center",
  },
});
