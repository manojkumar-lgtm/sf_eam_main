import React from 'react';
import { View, Switch, StyleSheet, Text } from 'react-native';
import Colors from '../constants/Colors';

const CustomAndroidSwitch = ({ value, onChange ,containerStyle}) => {
  return (
    <View style={[styles.container,{...containerStyle}]}>
      <View style={styles.switchWrapper}>
        <Switch
          value={value}
          onValueChange={onChange}
          thumbColor={value ? '#ffffff' : '#ffffff'} // Color of the switch knob
          trackColor={{ false: '#d3d3d3', true: Colors.BlueLagoon }} // Color of the track
          ios_backgroundColor="#d3d3d3" // Background color for iOS (not visible on Android)
          style={styles.switch}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchWrapper: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }], // Scale the switch to increase size
    marginHorizontal: 10,
  },
  switch: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }], // Ensure the switch scales with the wrapper
  },
  switchText: {
    fontSize: 14,
    color: '#000',
  },
});

export default CustomAndroidSwitch;