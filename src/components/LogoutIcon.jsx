import { View, Text ,TouchableOpacity} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constants/Colors';
import {useTranslation} from 'react-i18next';
import { ToastError } from '../utils/Utils';
import { getUserId ,setLocalVariable} from '../StoreData/Storage';

const LogoutIcon = (props) => {
  const { t,i18n } = useTranslation();
    const navigation = useNavigation();
    const LogoutUser = async () => {  
      const baseURL = await AsyncStorage.getItem('instance_url'); 
    
      await AsyncStorage.clear();
      console.log('baseUrl',baseURL)
      await setLocalVariable("instance_url", baseURL);
        navigation.navigate('LoginPage',{'From':'UserLogout'});
      // } catch (error) {
      //   ToastError(t('Error'),t('Error during logout'));
      // }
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