import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-50)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),

      Animated.timing(translateY, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        damping: 5,
        stiffness: 100,
        mass: 1,
      }),
    ]).start();
  }, []);
  const handlePress = () => {
    scale.setValue(0.8);

    Animated.spring(scale, {
      toValue: 1,
      damping: 5,
      stiffness: 150,
      useNativeDriver: true,
    }).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={handlePress}>
        <Animated.View
          style={[
            styles.box,
            {
              opacity,
              transform: [{ translateY }, { scale }],
            },
          ]}
        />
      </Pressable>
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
    width: 100,
    height: 100,
    borderRadius: 10,
    backgroundColor: "#49352D",
  },
});
