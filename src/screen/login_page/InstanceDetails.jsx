import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import images from '../../assets/images/index';
import TextInputField from '../../components/TextInputField';
import { Button, Switch } from 'react-native-paper';
import { fontScale, hp, wp } from '../../constants/Styles';
import Icon from 'react-native-vector-icons/Ionicons';
import i18n from '../../Translation/i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setLocalVariable } from '../../StoreData/Storage';
import { ToastSuccess, ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import CustomSwitch from '../../components/CustomSwitch';

const InstanceDetails = ({ navigation, route }) => {
  console.log('route', route)
  const { t, i18n } = useTranslation();
  const [urlInput, setUrlInput] = useState('');
  const [loading, setIsloading] = useState(false);
  const [isSwitchOn, setIsSwitchOn] = useState('');
  const baseURL = route.params.URL;
  console.log('baseURL0', baseURL)

  const handleURLChange = (value) => { setUrlInput(value) }
  const onToggleSwitch = (value) => {
    console.log("Switch clicked",value);
    setIsSwitchOn(value);
    console.log('isSwitchOn',value)
  }

  useEffect(() => {
    getURL();
  }, []);

  const getURL = async () => {
    const baseURL = await AsyncStorage.getItem('instance_url');
    console.log("baseURL ===>", baseURL);
    setUrlInput(baseURL);
  }

  const GoBackToLoginPage = () => {
    navigation.navigate('LoginPage')
  }

  const handleSetURL = async () => {
    setIsloading(true);
    if (urlInput) {
      // console.log('urlInput',urlInput)
      setIsloading(false);
      await setLocalVariable("instance_url", urlInput);
      // setUrlInput(urlInput);
      ToastSuccess('Successfully saved the base url');
      GoBackToLoginPage();
    } else {
      setIsloading(false);
      ToastError('Please enter a valid URL');
    }
  }



  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <Image source={images.loginLogo} style={styles.logo} />

      <View style={styles.switchContainer}>
        <Text style={styles.switchText}>Reset Default Responsibility</Text>
        <CustomSwitch value={isSwitchOn} onChange={onToggleSwitch} containerStyle={{
          marginStart: wp(3)
        }} />
      </View>

      <TextInputField
        label={t('Instance URL')}
        value={urlInput ? urlInput : baseURL}
        onChangeText={(value) => handleURLChange(value)}
      />
      {/* <Text>{baseURL}</Text> */}

      <TouchableOpacity onPress={handleSetURL}>
        <Button
          mode="contained"
          style={styles.btnStyle}>
          <Text
            style={{
              fontSize: i18n.language === 'en' ? fontScale(16) : fontScale(15),
            }}>
            {t('Save')}
          </Text>
        </Button>
      </TouchableOpacity>

      <TouchableOpacity onPress={GoBackToLoginPage} style={{ alignSelf: i18n.language === 'en' ? 'flex-start' : 'flex-end', marginTop: hp(22) }}>
        <Icon name={i18n.language === 'en' ? 'arrow-back' : 'arrow-forward'} size={wp(8)} color={Colors.BlueLagoon} />
      </TouchableOpacity>
      <Image
        source={images.Login_Page_Background_Image}
        resizeMode='contain'
        style={[styles.backGroundImage, {
          right: i18n.language === 'en' ? 0 : null,
          left: i18n.language !== 'en' ? wp(14) : null,
        }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: Colors.white, flex: 1, padding: 20, transform: i18n.language !== 'en' ? [{ scaleX: -1 }] : [{ scaleX: 1 }], },
  logo: {
    height: hp(20),
    width: hp(30),
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop: hp(8),
    backgroundColor: '#FFFFFF',
  },
  btnStyle: {
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: Colors.BlueLagoon,
    marginTop: hp(5),
    width: '100%',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  backGroundImage: {
    position: 'absolute',
    bottom: 0,
    height: hp(40),
    width: hp(40),
    zIndex: -1,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginStart: wp(5),
    marginVertical: hp(3)
  },
  switchText: {
    fontSize: fontScale(14),
    fontFamily: 'Mulish-Bold'
  }
});

export default InstanceDetails;
