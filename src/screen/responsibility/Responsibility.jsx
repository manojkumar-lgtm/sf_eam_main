import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Colors from '../../constants/Colors';
import {fontScale, hp, wp} from '../../constants/Styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';

const Responsibility = ({navigation}) => {
  const [checkEnterprice, setCheckEnterprice] = useState(false);
  const [checkMaintaince, setCheckMaintaince] = useState(false);

  const handleClick = () => {
    navigation.navigate('Menu');
  };
  const handleCheckEnterprice= (checkEnterprice) => {
    setCheckEnterprice(!checkEnterprice);
    setCheckMaintaince(checkEnterprice);
  };

  const handleCheckMaintaince= (checkEnterprice) => {
    setCheckEnterprice(checkEnterprice);
    setCheckMaintaince(!checkEnterprice);
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity
      onPress={handleClick}
      style={styles.cardContainer}>
        <TouchableOpacity
          onPress={() => handleCheckEnterprice(checkEnterprice)}
          style={{
            marginEnd: 10,
          }}>
          <Fontisto
            name={checkEnterprice ? 'radio-btn-active' : 'radio-btn-passive'}
            color={Colors.white}
            size={wp(6)}
            // style={styles.icon}
          />
        </TouchableOpacity>
        <Text style={styles.cardText}>Enterprice Asset Management</Text>

        <AntDesign
          name={'arrowright'}
          color={Colors.white}
          size={wp(7)}
          style={styles.icon}
        />
      </TouchableOpacity>

      <TouchableOpacity 
      onPress={handleClick}
      style={styles.cardContainer}>
        <TouchableOpacity
          onPress={() => handleCheckMaintaince(checkMaintaince)}
          style={{
            marginEnd: 10,
          }}>
          <Fontisto
            name={checkMaintaince ? 'radio-btn-active' : 'radio-btn-passive'}
            color={Colors.white}
            size={wp(6)}
            // style={styles.icon}
          />
        </TouchableOpacity>
        <Text style={styles.cardText}>Maintence Super User</Text>

        <AntDesign
          name={'arrowright'}
          color={Colors.white}
          size={wp(7)}
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4f99ba',
    borderRadius: 10,
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
    marginTop:20
  },
  cardText: {
    fontFamily: 'Mulish-Bold',
    color: Colors.white,
    fontSize: fontScale(16),
  },
  icon: {
    position: 'absolute',
    right: wp(3),
    alignSelf: 'center',
  },
});

export default Responsibility;
