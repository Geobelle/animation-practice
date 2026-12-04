import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

type Props = {
  name: React.ComponentProps<typeof Ionicons>["name"];
  color: string;
  bounce: number;
};

export default function AnimatedTabIcon({ name, color, bounce }: Props) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (bounce > 0) {
      scale.value = withSequence(
        withTiming(0.8, { duration: 100 }),
        withSpring(1, {
          damping: 5,
          stiffness: 150,
        }),
      );
    }
  }, [bounce]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Ionicons name={name} size={24} color={color} />
    </Animated.View>
  );
}
