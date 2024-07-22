import {PixelRatio, StyleSheet} from 'react-native';

import {Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');
const baseFontSize = 16;
const baseWidth = 375;
const baseHeight = 778;

export function wp(percentage) {
  const value = (percentage * width) / 100;
  return Math.round(value);
}

export function hp(percentage) {
  const value = (percentage * height) / 100;
  return Math.round(value);
}

export const fontScale = fontSize => {
  const scale = Math.max(height / baseHeight, 1);
  const newSize = baseFontSize * scale * (fontSize / baseFontSize);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

