import { View, Text ,TouchableOpacity} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constants/Colors';
import {useTranslation} from 'react-i18next';
const LogoutIcon = (props) => {
  const { t,i18n } = useTranslation();
    const navigation = useNavigation();
    const LogoutUser = async() => {
        navigation.navigate('LoginPage');
      };
  return (
    <View>
    <TouchableOpacity onPress ={LogoutUser}>
    <Icon name={'exit-outline'} size={30} color={Colors.BlueLagoon }  function ="{ee}" style={{ transform: [{rotateY:i18n.language === 'ar'? '180deg':'0deg' }] }} />
    </TouchableOpacity>
    </View>
  )
}

export default LogoutIcon;