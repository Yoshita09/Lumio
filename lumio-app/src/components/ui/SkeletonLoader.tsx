import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated, ViewStyle, DimensionValue } from 'react-native';
import { colors } from '../../tokens/colors';
import { borderRadius as br } from '../../tokens/spacing';

interface SkeletonLoaderProps {
  width: DimensionValue;
  height: number;
  borderRadius?: number;
  testID?: string;
  style?: ViewStyle;
}

export default function SkeletonLoader({
  width,
  height,
  borderRadius = br.md,
  testID,
  style,
}: SkeletonLoaderProps) {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerAnim]);

  const backgroundColor = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.surface, colors.surfaceLight],
  });

  return (
    <Animated.View
      testID={testID}
      style={[
        { width, height, borderRadius, backgroundColor },
        style,
      ]}
    />
  );
}
