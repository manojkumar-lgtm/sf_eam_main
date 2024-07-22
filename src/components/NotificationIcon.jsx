import { View, Text ,TouchableOpacity} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import Colors from '../constants/Colors';
const NotificationIcon = (props) => {
    const navigation = useNavigation();

    const InformationPage = () => {
        navigation.navigate('Notifications');
      };
  return (
    <View>
    <TouchableOpacity onPress ={InformationPage}>
    <Icon name={'notifications-outline'} size={30} color={Colors.BlueLagoon }  function ="{ee}" />
    </TouchableOpacity>
   
    </View>
  )
}

export default NotificationIcon