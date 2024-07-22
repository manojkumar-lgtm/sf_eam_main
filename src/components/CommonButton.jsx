import {View, Text, StyleSheet,TouchableOpacity} from 'react-native';
import React from 'react';
import {fontScale, hp, wp} from '../constants/Styles';
import Colors from '../constants/Colors';

const CommonButton = ({label, btnField, onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor:
            btnField === 'isNotCancelBtn' ? '#008AA9' : '#4F5152',
          //   marginLeft: i18n.language === 'en' ? 10 : 15,
          //   marginRight: i18n.language === 'en' ? 50 : 35,
        },
      ]}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    borderRadius: 8,

    marginTop: hp(2.5),
    width: wp(35),
    height: hp(5),
    justifyContent: 'center',

    alignItems: 'center',
    shadowColor: 'black',
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 5,

    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  text: {
    fontSize: fontScale(16),
    fontFamily: 'Mulish-Bold',
    color: Colors.white,
    textAlign: 'center',
    marginTop: -2,
  },
});

export default CommonButton;
