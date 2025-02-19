import {View, Button, Alert} from 'react-native';
import SignatureScreen from 'react-native-signature-canvas';
import CommonButton from '../../components/CommonButton';
import React, {useState, useEffect, useRef} from 'react';
import {ToastError, ToastSuccess} from '../../utils/Utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getUserId,
  getOrgId,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import {useTranslation} from 'react-i18next';
import {fontScale, hp, wp} from '../../constants/Styles';
import Colors from '../../constants/Colors';

const SignatureModal = ({route, onOK, navigation}) => {
  // console.log('route***', route);

  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [userId, setUserId] = useState('');
  const {t, i18n} = useTranslation();
  const [isSigned, setIsSigned] = useState(false);
  const [operationDetails, setOperationDetails] = useState('');
  const [eSign, setESign] = useState('');
  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID[0]);
      } else {
        setOrgId('');
      }
    };
    const getUserID = async () => {
      const userIdData = await getUserId();
      if (userIdData) {
        const getUserID = userIdData.userID;
        setUserId(getUserID);
      } else {
        setUserId('');
      }
    };
    const operationDetail = route.params.operationDetails;
    if (operationDetail) {
      setOperationDetails(operationDetail);
    }

    getOrgID();
    getUserID();
  }, []);
  const ref = useRef(null);

  const handleSignature = signature => {
    //  console.log('sign',signature.split(",")[1]);
    //  setIsSigned(true);
    //   onOK(signature);
    setESign(signature.split(",")[1]);
    // setESign(signature);

    // Alert.alert(
    //   'Signature Saved',
    //   'Your signature has been captured successfully.',
    // );
  };

  const handleClear = () => {
    // console.log('signed', isSigned);
    Alert.alert(
      'Clear Signature',
      'Are you sure you want to clear the signature?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            ref.current.clearSignature();
            setIsSigned(false);
            setESign('');
          },
        },
      ],
    );
  };

  //   const handleConfirm = () => {
  //     ref.current.readSignature();
  //   };
  const handleEnd = () => {
    ref.current.readSignature();
  };
  const handleData = data => {
    // console.log('data', data);
  };
  const formatDate = dateString => {
    const dateObject = new Date(dateString);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString(
      'en-US',
      {hour12: false},
    )}`;
  };
  const handleComplete = async () => {
    //  handleSignature();
    if(eSign.length > 3) {
      setIsloading(true);
      const baseURL = await AsyncStorage.getItem('instance_url');
      const authCredentials = await getApiAuthCredentials();
      const authHeader =
        'Basic ' +
        btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
      const payload = {
        XX_COMPLET_OPRACTION_Input: {
          InputParameters: {
            P_USER_ID: userId,
            P_WIP_ENTITY_ID: operationDetails.WIP_ENTITY_ID,
            P_ORGANIZATION_ID: orgId,
            P_SEQ_NUM: operationDetails.RESOURCE_SEQ_NUM,
            P_DEPARTMENT_ID: operationDetails.DEPARTMENT_ID,
            P_ACTUAL_START_DATE: formatDate(
              operationDetails.SCHEDULED_START_DATE,
            ),
            P_ACTUAL_END_DATE: formatDate(
              operationDetails.SCHEDULED_COMPLETION_DATE,
            ),
            P_ACTUAL_DURATION: operationDetails.DURATION_HOURS,
          },
        },
      };

      
      // console.log('completion paylaod1 ===================>', payload, payload1);
      try {
        const response = await axios.post(
          `${baseURL}/woOpraction/xx_complet_opraction/`,
          payload,
          {
            headers: {
              Authorization: authHeader,
              'Content-Type': 'application/json',
            },
          },
        );
        console.log('response Completion ', response.data);
        // setIsloading(false);
        const {X_RETURN_STATUS} = response.data.OutputParameters;
        const {X_ERR_MESG} = response.data.OutputParameters;
        if (response.status === 200 && 'S' === X_RETURN_STATUS) {

          const eSignPayload = {
            XX_UPLOAD_ATTCHMENT_OP_Input: {
              InputParameters: {
                P_OP_SEQ_NUM: operationDetails.OPERATION_NUMBER,
                P_WIP_ENTITY_ID: operationDetails.WIP_ENTITY_ID,
                P_ORG_ID: orgId,
                P_URL: '',
                P_FILE_NAME: `${operationDetails.OPERATION_NUMBER}_eSign.png`,
                P_USER_ID: userId,
                P_DATA_TYPE: "image/png",
                P_DESC: '',
                V_CLOB: eSign,
              },
            },
          };

          try {
            const response = await axios.post(
              `${baseURL}/woOpraction/xx_upload_attchment_op/`,
              eSignPayload,
              {
                headers: {
                  Authorization: authHeader,
                  'Content-Type': 'application/json',
                },
              },
            );
            console.log('attachment response', response.data);
            setIsloading(false);

            // ToastSuccess(t('Success'), X_ERR_MESG);
            const {X_ERRBUFF} = response.data.OutputParameters;
            if(X_ERRBUFF.includes("Attached successfully")) {
              ToastSuccess('Success', X_ERRBUFF);
              navigation.goBack();
            } else {
              ToastError('Error', X_ERRBUFF);
            }
          } catch (error) {
            setIsloading(false);
            console.log('error', error);
          }
        } else {
          ToastError(t('Error'));
        }
        // console.log(
        //   'response Completion',
        //   response,
        //   `${baseURL}/woOpraction/xx_complet_opraction/`,
        // );
      } catch (error) {
        setIsloading(false);
        ToastError(t('Error'), error.toString());
      }
    } else {
      ToastError(t('Error'), 'Signature is required to proceed.');
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: Colors.white}}>
      <CustomProgressBar visible={loading} />
      <View
        style={{
          borderColor: Colors.white,
          width: '100%',
          borderWidth: 1,
          flex: 1,
        }}>
        <SignatureScreen
          ref={ref}
          onOK={handleSignature}
          onEmpty={() =>
            Alert.alert('No signature', 'Please provide a signature.')
          }
          onEnd={handleEnd}
          //  descriptionText="Sign here"
          // clearText="Clear"
          //  confirmText="Save"
          webStyle={`.m-signature-pad--footer { display: none; marginTop: 0px; }`}
          autoClear={false}
          style={{flex: 1}}
          onGetData={handleData}
          // ref={ref}
          // onEnd={handleEnd}
          // onOK={handleSignature}
          // onEmpty={() => Alert.alert("No signature", "Please provide a signature.")}
          // onClear={handleClear}
          // onGetData={handleData}
          // autoClear={false}
          // descriptionText="text"
        />
      </View>

      <View
        style={{
          flexDirection: 'row',
          marginVertical: hp(10),
          justifyContent: 'space-around',
        }}>
        <CommonButton
          label={t('Sign Off')}
          btnField="isNotCancelBtn"
          onPress={handleComplete}
        />
        <CommonButton
          label={t('Clear')}
          btnField="isCancelBtn"
          onPress={handleClear}
        />
      </View>
    </View>
  );
};

export default SignatureModal;
