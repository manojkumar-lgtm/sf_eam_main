import { View, Text ,TouchableOpacity} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constants/Colors';
const LogoutIcon = (props) => {
    const navigation = useNavigation();
    const LogoutUser = async() => {
        navigation.navigate('LoginPage');
      };
  return (
    <View>
    <TouchableOpacity onPress ={LogoutUser}>
    <Icon name={'exit-outline'} size={30} color={Colors.BlueLagoon }  function ="{ee}" />
    </TouchableOpacity>
    </View>
  )
}

export default LogoutIcon;