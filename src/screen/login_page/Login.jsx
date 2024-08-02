import React, {useState, useEffect} from 'react';
import {
  I18nManager,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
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
import { ToastSuccess, ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import { storeUserCredentials, getUserCredentials,storeUserId,getUserId,getIsResetResponsibility,getResponsibilityData,getOrgId } from '../../StoreData/Storage';

const LoginPage = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [username, setUsername] = useState('NIKHILESH'); //NIKHILESH
  const [password, setPassword] = useState('123456'); //123456
  const [baseURL, setBaseURL] = useState('');

  const GoToInstancePage = async () => {
    // let URL = baseURL;
    // navigation.navigate('Instance',{URL});
    const baseURL = await AsyncStorage.getItem('instance_url');
    navigation.navigate('Instance',{baseURL});
  };

  useEffect(() => {
    getURL();
  }, []);

  const getURL = async () => {
    const baseURL = await AsyncStorage.getItem('instance_url');
    //console.log('baseURL', baseURL);
    if (!baseURL) {
      GoToInstancePage();
      // navigation.navigate('Instance');
    } else {
      setBaseURL(baseURL);
    }
  }

  const includesValueInArrays = (data, value) => {
    if (data !== "" && value === '"Maintenance Super User"') {
      return true;
    } else {
      return false;
    }
  }

  const HandleUserAuth = async () => {
    setIsloading(true);
    await storeUserCredentials(username, password);
    const credentials = await getUserCredentials();
    const defaultIsResetToggle = await getIsResetResponsibility();
    const responsibilitiesData = await getResponsibilityData();
   console.log('Check both Default and ResponsiblityData',defaultIsResetToggle,responsibilitiesData.data)
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      "VALIDATE_LOGIN_Input": {
        "InputParameters": {
          "P_USER": username,
          "P_PWD": password
        }
      }
    };
   // navigation.navigate('Menu');
   console.log("Payload  ===> ", payload, baseURL);
    try {
      const response = await axios.post(`${baseURL}/userDetails/validate_login/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        }
      });
      console.log("Login Response ==> ", response);
      if (response.status === 200) {
        const { X_RET_STATUS } = response.data.OutputParameters;
        const {X_USER_ID}  = response.data.OutputParameters;
        await storeUserId(X_USER_ID);
        const GetUserId = await getUserId();
        console.log('GetUserId =>>>>',GetUserId,GetUserId.userID)
        if ("Y" === X_RET_STATUS) {
          if( (defaultIsResetToggle === false)  && responsibilitiesData.data)
          { navigation.navigate('Menu');}
          else{
            try {
              const ResponsiblityResponse = await axios.get(`${baseURL}/userDetails/get_user_resp/?P_USERNAME=${username}`,
                {
                  headers: {
                    'Authorization': authHeader,
                    'Content-Type': 'application/json'
                  }
                }
              );
             
              console.log("ResponsiblityResponse ==> ", ResponsiblityResponse);
              if (ResponsiblityResponse.status === 200) {
                const Res = JSON.stringify(ResponsiblityResponse.data);
                const valueToFind = '"Maintenance Super User"';
                const isValueIncluded = includesValueInArrays(Res, valueToFind);
                console.log('Check Response', isValueIncluded);
                if (isValueIncluded === true) {
                  setIsloading(false);
                 // navigation.navigate('Menu');
                  const Data = ResponsiblityResponse.data;
                  console.log('Data====>',Data)
                  navigation.navigate('Responsibility',{Data});
                  ToastSuccess("Successfully logged in");
                } else {
                  setIsloading(false);
                  ToastError("You can not access this application. Please contact your system administrator");
                }
              }
            } catch {
              setIsloading(false);
              ToastError('Failed to get user responsibilities');
            }
          }
         
          
        } else {
          setIsloading(false);
          ToastError('Error', 'Invalid credentials');
        }
      } else {
        setIsloading(false);
        ToastError('Error', 'Invalid credentials');
      }
    } catch (error) {
      setIsloading(false);
      ToastError(error);
    }
  }
  
  return (
    <View style={styles.container}>
    <CustomProgressBar visible={loading}/>
      <Image source={images.loginLogo} style={styles.logo} />
      <TextInputField
        label={t('Username')}
        value={username}
        onChangeText={setUsername}
      />

      <TextInputField
        label={t('Password')}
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
