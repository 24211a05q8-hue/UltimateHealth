import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View, useColorScheme } from "react-native";

export default function ArticleCardSkeleton() {
  const shimmer = useRef(new Animated.Value(0)).current;
  const isDark = useColorScheme() === "dark";

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const translateX = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  const baseColor = isDark ? "#2a2a2a" : "#e5e5e5";
  const highlightColor = isDark ? "#3a3a3a" : "#f5f5f5";

  return (
    <View style={[styles.card, { backgroundColor: baseColor }]}>
      <View style={[styles.image, { backgroundColor: highlightColor }]} />

      <View style={[styles.lineLarge, { backgroundColor: highlightColor }]} />
      <View style={[styles.lineMedium, { backgroundColor: highlightColor }]} />
      <View style={[styles.lineSmall, { backgroundColor: highlightColor }]} />

      <Animated.View style={[styles.shimmer, { transform: [{ translateX }] }]}>
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.4)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
  },
  image: {
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  lineLarge: {
    height: 14,
    width: "80%",
    marginBottom: 8,
    borderRadius: 6,
  },
  lineMedium: {
    height: 12,
    width: "60%",
    marginBottom: 8,
    borderRadius: 6,
  },
  lineSmall: {
    height: 10,
    width: "40%",
    borderRadius: 6,
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
  },
});
