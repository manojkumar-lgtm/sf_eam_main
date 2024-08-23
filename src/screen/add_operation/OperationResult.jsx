import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import SeparateAttachmentIcon from '../../components/SeparateAttachmentIcon';
import SeparateEditIcon from '../../components/SeparateEditIcon';
import { fontScale, hp, wp } from '../../constants/Styles';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import DocumentPicker from 'react-native-document-picker';
import Icon from 'react-native-vector-icons/Entypo';
import OperationModal from './OpertionModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getUserId, getOrgId, getPersonId } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
``
const OperationResult = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [docName, setDocName] = useState('');
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [userId, setUserId] = useState('');
  const [personId, setPersonId] = useState('');
  const [operationDetails, setOperationDetails] = useState('');
  const [clockInOutStatus, setClockInOutStatus] = useState('');

  console.log('ids****', userId, orgId, personId)
  // const getCurrentTime = () => {
  //   const now = new Date();
  //   const hours = now.getHours();
  //   const minutes = now.getMinutes();
  //   const seconds = now.getSeconds();
  //   setCurrentTime(`${hours}:${minutes}:${seconds}`);
  // };
  // const toggleModal = () => {
  //   setModalVisible(!modalVisible);
  //   getCurrentTime();
  // };

  // useEffect(() => {
  //   const intervalId = setInterval(() => {
  //     getCurrentTime();
  //   }, 1000);
  //   return () => clearInterval(intervalId);
  // }, []);

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID[0]);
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
    const getPersonID = async () => {
      const personIDData = await getPersonId();
      if (personIDData) {
        setPersonId(personIDData.personID);
      }
    };
    getOrgID();
    getUserID();
    getPersonID();
    handleClockIn();
  }, [orgId, personId, userId]);

  const handleClockIn = async () => {
    setIsloading(true);
    const detailOperation = route.params.data;
    if (detailOperation) {
      setOperationDetails(detailOperation);
    }
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      "XX_CLOCK_IN_Input": {
        "InputParameters": {
          "P_WIP_ENTITY_ID": detailOperation.WIP_ENTITY_ID,
          "P_ORGANIZATION_ID": orgId,
          "P_OP_SEQ": detailOperation.OPERATION_NUMBER,
          "P_EMPLOYEE_NUM": personId,
          "P_RESOURCE_CODE": detailOperation.RESOURCE_CODE
        }
      }
    }
    console.log('payload Clock In**', payload)
    try {
      const response = await axios.post(`${baseURL}/woOpraction/xx_clock_in/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      setIsloading(false);
      const { X_STATUS } = response.data.OutputParameters;
      console.log('return status and Response', response, X_STATUS)
      if (response.status === 200) {
        if (X_STATUS === null)
          ToastError("No data found");
        else {
          setClockInOutStatus(X_STATUS);
          console.log('check clock in Status', clockInOutStatus)
        }
      }
    } catch (error) {
      setIsloading(false);
      ToastError(error.toString());
    }
  };

  const handleClockInOut = async (mode) => {
    console.log('mode', mode)
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    console.log('operation details**', operationDetails, personId)
    const payload = {
      "XX_CLOCK_IN_OUT_Input": {
        "InputParameters": {
          "P_ORGANIZATION_ID": orgId,
          "P_WIP_ENTITY_ID": operationDetails.WIP_ENTITY_ID,
          "P_OP_SEQ": operationDetails.OPERATION_NUMBER,
          "P_EMPLOYEE_NUM": personId,
          "P_USER_ID": userId,
          "P_RESOURCE_CODE": operationDetails.RESOURCE_CODE,
          "P_TYPE": mode
        }
      }
    }
    console.log('payload clock out ***** Neww', orgId, payload)
    try {
      const response = await axios.post(`${baseURL}/woOpraction/xx_clock_in_out/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      setIsloading(false);
      const { X_STATUS } = response.data.OutputParameters;
      const { X_ERROR_MESSAGE } = response.data.OutputParameters;
      console.log('response clock out**', response)
      handleClockIn();
      if (response.status === 200) {
        if (X_STATUS === "S") {
          ToastSuccess(X_ERROR_MESSAGE);
        }
        else {
          ToastError(X_ERROR_MESSAGE)
        }
      }
    } catch (error) {
      setIsloading(false);
      ToastError(error.toString());
    }
  }
  const handleAddMaterial = (data) => {
    navigation.navigate('Work Order Add Material', { data });
  };
  const closeModal = () => {
    setModalVisible(false);
  };
  const EditIconClick = () => {
  };
  const selectDoc = async () => {
    try {
      // const doc = await DocumentPicker.pick({
      //   type: [DocumentPicker.types.pdf],
      //   allowMultiSelection: true
      // });
      // const doc = await DocumentPicker.pickSingle()
      const doc = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.allFiles],
      });
      setDocName(doc[0].name);
    } catch (err) {
      ToastError(error.toString());
    }
  };
  const handleAddOperation = (data) => {
    navigation.navigate('Work Order Add Operation', { data });
  };
  const handleOperationDetails = () => {
    // navigation.navigate('Operation Result');
  };
  const handleCompletion = async () => {
    navigation.navigate("Operation Completion", { operationDetails })
    //   console.log(operationDetails)
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      //   "XX_COMPLET_OPRACTION_Input": {
      //     "InputParameters": {
      //       "p_user_id": userId,
      //       "P_wip_entity_id": entityId,
      //       "p_organization_id": orgId,
      //       "P_SEQ_NUM": sequenceNumber,
      //       "P_DEPARTMENT_ID": departmentId,
      //       "p_actual_start_date": startDate,
      //       "p_actual_end_date": endDate,
      //       "p_actual_duration": duration
      //     }
      //   }
    }
    try {
      const response = await axios.post(`${baseURL}/woOpraction/xx_complet_opraction/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      setIsloading(false);
      const { X_RETURN_STATUS } = response.data.OutputParameters;
      if (response.status === 200 && "S" === X_RETURN_STATUS) { ToastSuccess("Description is Updated"); }
      else {
        ToastError("Error");
      }
      console.log('response Completion', response, `${baseURL}/woOpraction/xx_complet_opraction/`)

    } catch (error) {
      setIsloading(false);
      ToastError(error.toString());
    }
  };


  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}:</Text>
          <Text style={styles.textValue}>{operationDetails.WORK_ORDER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('WO Description')}:</Text>
          <Text style={styles.textValue}>{operationDetails.WO_DESC}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Number')}:</Text>
          <Text style={styles.textValue}>{operationDetails.OPERATION_NUMBER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Description')}:</Text>
          <Text style={styles.textValue}>{operationDetails.OP_DESC}</Text>
        </View>
        <View style={{ alignSelf: 'flex-end' }}>
          <OperationModal Data={operationDetails} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Long Description')}:</Text>
          <Text style={styles.textValue}>{operationDetails.LONG_DESCRIPTION}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department')}:</Text>
          <Text style={styles.textValue}>{operationDetails.DEPARTMENT_CODE}</Text>
        </View>
       
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Resource Sequence Number')}:</Text>
          <Text style={styles.textValue}>{operationDetails.RESOURCE_SEQ_NUM}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Scheduled Start Date')}:</Text>
          <Text style={styles.textValue}>{operationDetails.SCHEDULED_START_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Scheduled Completion Date')}:</Text>
          <Text style={styles.textValue}>{operationDetails.SCHEDULED_COMPLETION_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Duration Hours')}:</Text>
          <Text style={styles.textValue}>{operationDetails.DURATION_HOURS}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Resource Code')}:</Text>
          <Text style={styles.textValue}>{operationDetails.RESOURCE_CODE}</Text>

          <View style={{ flexDirection: 'row', gap: 10, marginLeft: -wp(90), marginTop: hp(1) }}>
            <TouchableOpacity onPress={selectDoc}>
              <SeparateAttachmentIcon />
            </TouchableOpacity>
            <View style={{ marginTop: hp(5.5) }}>
              <Text
                style={{ fontSize: fontScale(10), color: '#008AA9', flexShrink: 1 }}>
                {docName}
              </Text>
            </View>
          </View>
        </View>
  
      </View>
      <View
          style={{
            flexDirection: 'row',
            bottom: -hp(28),
            backgroundColor: '#FFFFFF',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => handleAddOperation(operationDetails)}>
            <Icon name="circle-with-plus" size={30} color="#008AA9" />
            <Text
              style={{
                color: 'black',
                fontSize: fontScale(14),
                textAlign: 'center',
              }}>
              {t('Add')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleOperationDetails}>
            <Icon name="archive" size={30} color={Colors.BlueLagoon} />
            <Text
              style={{
                color: 'black',
                fontSize: fontScale(14),
                textAlign: 'center',
              }}>
              {t('Details')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAddMaterial(operationDetails)}
            style={{ alignItems: 'center' }}>
            <Icon name="folder" size={30} color={Colors.BlueLagoon} />
            <Text
              style={{
                color: 'black',
                fontSize: fontScale(14),
                textAlign: 'center',
              }}>
              {t('Material')}
            </Text>
          </TouchableOpacity>

          <View
          //  onPress={toggleModal}
          // style={{ alignItems: 'center' }}
          //   title="Close" 
          >
            {clockInOutStatus === "CLOCK_IN" && (
              <TouchableOpacity onPress={() => handleClockInOut("CLOCK_IN")} style={{ alignItems: 'center' }}>
                <Icon name="clock" size={30} color={Colors.BlueLagoon} />
                <Text
                  style={{
                    color: 'black',
                    fontSize: fontScale(14),
                    textAlign: 'center',
                  }}>

                  {t('Clock-In')}
                </Text></TouchableOpacity>)}

            {clockInOutStatus === "CLOCK_OUT/HOLD" && (
              <View style={{ flexDirection: 'row', }} >
                <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => handleClockInOut("CLOCK_OUT")}>
                  <Icon name="clock" size={30} color={Colors.BlueLagoon} />
                  <Text
                    style={{
                      color: 'black',
                      fontSize: fontScale(14)
                      ,
                      textAlign: 'center',
                    }}>


                    {t('Clock-Out')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ alignItems: 'center', marginLeft: wp(2) }} onPress={() => handleClockInOut("HOLD")}>
                  <Icon name="controller-paus" size={30} color={Colors.BlueLagoon} />
                  <Text
                    style={{
                      color: 'black',
                      fontSize: fontScale(14)
                      ,
                      textAlign: 'center',
                    }}>


                    {t('Hold')}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            {clockInOutStatus === "RESUME" && (
              <View style={{ flexDirection: 'row' }} >
                <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => handleClockInOut("CLOCK_OUT")}>
                  <Icon name="clock" size={30} color={Colors.BlueLagoon} />
                  <Text
                    style={{
                      color: 'black',
                      fontSize: fontScale(14)
                      ,
                      textAlign: 'center',
                    }}>
                    {t('Clock-Out')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ flexDirection: 'column', alignItems: 'center', marginLeft: wp(2) }} onPress={() => handleClockInOut("RESUME")}>
                  <Icon name="controller-play" size={30} color={Colors.BlueLagoon} />
                  <Text
                    style={{
                      color: 'black',
                      fontSize: fontScale(14)
                      ,
                      textAlign: 'center',
                    }}>
                    {t('Resume')}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleCompletion}>
            <Icon name="layers" size={30} color={Colors.BlueLagoon} />
            <Text
              style={{
                color: 'black',
                fontSize: fontScale(14),
                textAlign: 'center',
              }}>
              {t('Completion')}
            </Text>
          </TouchableOpacity>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20

  },
  textContainer: { flexDirection: 'row', flexGrow: 1, marginVertical: 3 },
  textTitle: {
    fontSize: fontScale(12),
    color: Colors.Black,
    width: '50%',
    fontFamily: 'Mulish-Bold',
  },
  textValue: {
    fontSize: fontScale(12),
    color: Colors.Black,
    width: '50%',
    textAlign: 'left',
    fontFamily: 'Mulish-Bold',
  },
  bottomView: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    position: 'absolute',
    marginTop: hp(1)

  },
  bottomText: {
    color: 'black',
    fontSize: fontScale(14),
    fontFamily: 'Mulish-Medium'
  }
});

export default OperationResult;
