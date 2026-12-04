import { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks", "Drinks"];

function CategoryChip({
  category,
  selected,
  onPress,
}: {
  category: string;
  selected: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const progress = useSharedValue(selected ? 1 : 0);

  // Watch for selection changes and animate the colours
  useEffect(() => {
    progress.value = withTiming(selected ? 1 : 0, {
      duration: 250,
    });
  }, [selected]);

  const handlePress = () => {
    onPress();

    // Bounce animation
    scale.value = withSequence(
      withTiming(0.8, { duration: 100 }),
      withSpring(1, {
        damping: 15,
        stiffness: 150,
      }),
    );
  };

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ["#F1EAE6", "#873F30"],
    ),
    transform: [{ scale: scale.value }],
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], ["#49352D", "#FFFFFF"]),
  }));

  return (
    <Animated.View style={[styles.chip, animatedStyle]}>
      <Pressable onPress={handlePress}>
        <Animated.Text style={[styles.chipText, animatedTextStyle]}>
          {category}
        </Animated.Text>
      </Pressable>
    </Animated.View>
  );
}

export default function RecipesScreen() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.categories}>
        {categories.map((category) => (
          <CategoryChip
            key={category}
            category={category}
            selected={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFCFB",
    padding: 20,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  chipText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
