import React, {useState, useEffect, useCallback} from 'react';
import {
  I18nManager,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import images from '../../assets/images';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import {SvgXml} from 'react-native-svg';
import RNRestart from 'react-native-restart';
import Icon from 'react-native-vector-icons/Ionicons';
import {TextInput} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import TextInputField from '../../components/TextInputField';
import {fontScale, hp, wp} from '../../constants/Styles';
import {languageChange} from '../../assets/images/SvgImages/ChangeLang';
import {ToastSuccess, ToastError} from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import {
  storeUserCredentials,
  getUserCredentials,
  storeUserId,
  storePersonId,
  getIsResetResponsibility,
  getResponsibilityData,
  getOrgId,
  storeApiAuthCredentials,
  getApiAuthCredentials,
  storeNotificationCount,
  getNotificationCount,
  getUserId,
  getPersonId,
} from '../../StoreData/Storage';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';

const LoginPage = ({navigation, route}) => {
  // console.log('route',route.params.From)
  const {t, i18n} = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [username, setUsername] = useState(''); //U2069
  const [password, setPassword] = useState(''); //A12345
  const [baseURL, setBaseURL] = useState('');

  const GoToInstancePage = async () => {
    const baseURL = await AsyncStorage.getItem('instance_url');
    navigation.navigate('Instance', {baseURL});
    //  navigation.navigate('Search Request',{'from':'ww'})
  };

  useFocusEffect(
    useCallback(() => {
      const getURL = async () => {
        if (route.params?.From === 'UserLogout') {
          setUsername('');
          setPassword('');
        }
      };

      getURL();
    }, [route]),
  );

  useEffect(() => {
    const loadUserCredentials = async () => {
      try {
        const credentials = await getUserCredentials();
        console.log('credentaisl', credentials);
        if (credentials) {
          setUsername(credentials.username);
          setPassword(credentials.password);
        }
      } catch (error) {
        ToastError(t('Error'), t('Error retrieving user credentials'));
      }
    };

    loadUserCredentials();
  }, []);

  useEffect(() => {
    getURL();
  });

  const getURL = async () => {
    const baseURL = await AsyncStorage.getItem('instance_url');
    console.log('baseUrl', baseURL);
    if (!baseURL) {
      GoToInstancePage();
    } else {
      setBaseURL(baseURL);
    }
  };

  const HandleUserAuth = async () => {
    console.log('username', username, password);
    if (!username || !password) {
      ToastError(t('Error'), t('Username or Password cannot be empty'));
      return;
    }
    console.log('usernae', username);
    setIsloading(true);
    await storeApiAuthCredentials('API_AUTH_USER', 'M12345');

    await storeUserCredentials(username, password);
    const authCredentials = await getApiAuthCredentials();

    const credentials = await getUserCredentials();
    const defaultIsResetToggle = await getIsResetResponsibility();
    const responsibilitiesData = await getResponsibilityData();
    console.log('authheader', credentials, authCredentials);
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    const baseURL = await AsyncStorage.getItem('instance_url');

    const payload = {
      VALIDATE_LOGIN_Input: {
        InputParameters: {
          P_USER: username,
          P_PWD: password,
        },
      },
    };

    // console.log("LOGIN SCREEN ===> ", payload, `${baseURL}/userDetails/validate_login/`, authHeader);
    try {
      const response = await axios.post(
        `${baseURL}/userDetails/validate_login/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      // console.log("LOGIN RESPONSE ===> ", response);
      if (response.status === 200) {
        const {X_RET_STATUS} = response.data.OutputParameters;
        const {X_USER_ID} = response.data.OutputParameters;
        await storeUserId(X_USER_ID);
        const {X_PERSON_ID} = response.data.OutputParameters;
        await storePersonId(X_PERSON_ID);
        if ('Y' === X_RET_STATUS) {
          //  await AsyncStorage.setItem('userLoggedIn', 'true');
          getNotification();
          if (
            defaultIsResetToggle === false &&
            responsibilitiesData.data != null
          ) {
            setIsloading(false);
            ToastSuccess(t('Success'), t('Successfully Logged in'));
            navigation.navigate('Menu');
          } else {
            try {
              const ResponsiblityResponse = await axios.get(
                `${baseURL}/userDetails/get_user_resp/?P_USERNAME=${username}&P_ORG_ID=366`,
                {
                  headers: {
                    Authorization: authHeader,
                    'Content-Type': 'application/json',
                  },
                },
              );
              console.log(
                'responsbility url',
                `${baseURL}/userDetails/get_user_resp/?P_USERNAME=${username}`,
              );
              if (ResponsiblityResponse.status === 200) {
                const Data = ResponsiblityResponse.data;
                navigation.navigate('Responsibility', {Data});
              } else {
                setIsloading(false);
                ToastError(
                  t('Error'),
                  t(
                    'You can not access this application. Please contact your system administrator',
                  ),
                );
              }
            } catch {
              setIsloading(false);
              ToastError(t('Error'), t('Failed to get user responsibilities'));
            }
          }
        } else {
          setIsloading(false);
          ToastError(t('Error'), t('Invalid credentials'));
        }
      } else {
        setIsloading(false);
        ToastError(t('Error'), t('Invalid credentials'));
      }
    } catch (error) {
      console.log('goes22');
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };
  const getNotification = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    console.log(
      `XXXXX =========> ${baseURL}/woNotifications/list_of_wo_release_notif/?P_USER_NAME=${credentials.username}`,
    );
    try {
      const response = await axios.get(
        `${baseURL}/woNotifications/list_of_wo_release_notif/?P_USER_NAME=${credentials.username}`,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      //  const Data = response.data;
      setIsloading(false);
      const {LIST_OF_WO_RELEASE_NOTIF} = response.data.OutputParameters;
      // console.log('list of notification', LIST_OF_WO_RELEASE_NOTIF.Row.length);
      if (LIST_OF_WO_RELEASE_NOTIF === null) {
        // ToastError(t('Error'), t('No Notifications Found'));
      } else {
        await storeNotificationCount(LIST_OF_WO_RELEASE_NOTIF.Row.length);
        const notificationCount = await getNotificationCount();
        console.log('notification count get', notificationCount);
      }
    } catch (error) {
      console.log('eeee');
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <Image source={images.appLogo} style={styles.logo} />
      <TextInputField
        label={t('Username')}
        Required={'Required'}
        value={username}
        onChangeText={setUsername}
      />
      <TextInputField
        label={t('Password')}
        Required={'Required'}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        right={
          <TextInput.Icon
            icon={i18n.language === 'ar' ? 'arrow-left' : 'arrow-right'}
            size={30}
            style={{
              marginTop: hp(1.8),
            }}
            onPress={HandleUserAuth}
            iconColor={Colors.BlueLagoon}
          />
        }
      />

      <View>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignSelf: 'flex-end',
            paddingTop: 10,
            gap: 10,
          }}
          onPress={() => {
            i18n
              .changeLanguage(i18n.language === 'en' ? 'ar' : 'en')
              .then(() => {
                I18nManager.forceRTL(i18n.language === 'ar');
                RNRestart.Restart();
              });
          }}>
          <Text style={{fontSize: fontScale(18), color: 'black'}}>
            {t('عربي')}
          </Text>

          <SvgXml xml={languageChange} width={wp(7)} height={wp(7)} />
        </TouchableOpacity>
      </View>
      <Text style={styles.loginPageLabel}>Enterprise Asset Management</Text>
      <TouchableOpacity
        style={{alignSelf: 'flex-end', marginTop: hp(4.5)}}
        onPress={GoToInstancePage}>
        <Icon name={'settings-sharp'} size={wp(7)} color={Colors.BlueLagoon} />
      </TouchableOpacity>

      <Image
        source={images.Login_Page_Background_Image}
        resizeMode="contain"
        style={[
          styles.backgroundLogo,
          {
            transform: i18n.language !== 'en' ? [{scaleX: -1}] : [{scaleX: 1}],
            right: i18n.language === 'en' ? 0 : null,
            left: i18n.language !== 'en' ? wp(14) : null,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  logo: {
    height: hp(20),
    width: hp(30),
    alignSelf: 'center',
    resizeMode: 'contain',
    backgroundColor: '#FFFFFF',
    marginTop: hp(15),
  },
  loginPageLabel: {
    alignSelf: 'center',
    fontSize: fontScale(20),
    color: 'grey',
    marginTop: hp(9),
    color: Colors.BlueLagoon,
  },
  backgroundLogo: {
    position: 'absolute',
    bottom: 0,
    height: hp(40),
    width: hp(40),
    zIndex: -1,
  },
});
export default LoginPage;
