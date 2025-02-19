import { View, Text, TouchableOpacity,StyleSheet} from 'react-native'
import React,{useState,useEffect} from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';
import CustomProgressBar from './CustomProgressBar';
import Colors from '../constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials,getApiAuthCredentials,getNotificationCount} from '../StoreData/Storage';
import { ToastError } from '../utils/Utils';
import { useTranslation } from 'react-i18next';
const NotificationIcon = (props) => {
  const route = useRoute();
console.log(route.name);

  const navigation = useNavigation();
  const routename= navigation.getState().index
  const [loading, setIsloading] = useState(false); 
  const { t, i18n } = useTranslation();
  const [count ,setCount]  = useState('');
  useEffect(()=>{
    // console.log("ROUTNAME ====>", routename)
    const notifications = async ()=>{
      
      const  notificationCount = await getNotification(false);
      // setCount(notificationCount)
    }
    notifications();
   
  },[routename])
  const getNotification = async (navi=true) => {
    if(navi){setIsloading(true);}
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    try {
      const response = await axios.get(`${baseURL}/woNotifications/list_of_wo_release_notif/?P_USER_NAME=${credentials.username}`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )
      const Data = response.data;
      console.log("Notification URL ====> ", `${baseURL}/woNotifications/list_of_wo_release_notif/?P_USER_NAME=${credentials.username}`);
      setIsloading(false);
     const  {LIST_OF_WO_RELEASE_NOTIF} = response.data.OutputParameters;
     if(navi){
      if(LIST_OF_WO_RELEASE_NOTIF !== null)
      {
        setCount(LIST_OF_WO_RELEASE_NOTIF.Row.length)
        navigation.navigate('Notifications', {Data, "from": "NOTIFICATION_ICON"});
      }
      else{
        ToastError(t('Error'),t('No Notifications Found'));
     //   navigation.navigate('Notifications',{[Data]});
      }
    }else{
      if(LIST_OF_WO_RELEASE_NOTIF !== null)
      {
      setCount(LIST_OF_WO_RELEASE_NOTIF.Row.length)
      }
    }
    
    }
    catch (error) {
      setIsloading(false);
      ToastError('Error',error.toString());
    }
  };
  return (
    <View>
        <CustomProgressBar visible={loading}/>
      <TouchableOpacity onPress={getNotification}>
        <Icon name={'notifications-outline'} size={30} color={Colors.BlueLagoon} function="{ee}" />
        <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{count}</Text>
          </View>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  iconContainer: {
    position: 'relative',
  },
  badgeContainer: {
    position: 'absolute',
    right: -5, // Adjust this value to place the badge on the right side
    top: -4, // Adjust this value to move the badge higher or lower
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default NotificationIcon;