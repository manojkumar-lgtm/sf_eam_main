import { View, Text, TouchableOpacity } from 'react-native'
import React,{useState} from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import CustomProgressBar from './CustomProgressBar';
import Colors from '../constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials } from '../StoreData/Storage';
import { ToastError } from '../utils/Utils';
const NotificationIcon = (props) => {
  const navigation = useNavigation();
  const [loading, setIsloading] = useState(false);
 
  const getNotification = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    try {
      const response = await axios.get(`${baseURL}/woNotifications/list_of_wo_release_notif/?P_USER_NAME=U2069`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )
      const Data = response.data;
      console.log('Notification Data', Data)
      setIsloading(false);
      navigation.navigate('Notifications',{Data});
    }

    catch (error) {
      setIsloading(false);
      ToastError("Error", error);
      // console.log('response catch', error)
    }
  };
  return (
    <View>
        <CustomProgressBar visible={loading}/>
      <TouchableOpacity onPress={getNotification}>
        <Icon name={'notifications-outline'} size={30} color={Colors.BlueLagoon} function="{ee}" />
      </TouchableOpacity>
    </View>
  )
}

export default NotificationIcon;