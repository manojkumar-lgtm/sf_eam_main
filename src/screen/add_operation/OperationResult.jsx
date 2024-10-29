import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity, TextInput,
  ScrollView,Modal
} from 'react-native';
import React, { useEffect, useState,useCallback } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import SeparateAttachmentIcon from '../../components/SeparateAttachmentIcon';
import { fontScale, hp, wp } from '../../constants/Styles';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import DocumentPicker from 'react-native-document-picker';
import Icon from 'react-native-vector-icons/Entypo';
import OperationModal from './OperationDescriptionModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getUserId, getOrgId, getPersonId,getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import LongDescriptionModal from './LongDescriptionModal';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';


const OperationResult = ({ navigation, route }) => {
  console.log('operation result route', route)
  const { t, i18n } = useTranslation();
  const [currentTime, setCurrentTime] = useState('');
  const [docName, setDocName] = useState('');
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [userId, setUserId] = useState('');
  const [personId, setPersonId] = useState('');
  const [operationDetails, setOperationDetails] = useState('');
  const [clockInOutStatus, setClockInOutStatus] = useState('');
  const [totalSpentTime, setTotalSpentTime] = useState('');

  const [clockTime, setClockTime] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [timeType, setTimeType] = useState(""); // To store whether it's clock-in or clock-out

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };

  const startDate = formatDateTime(operationDetails.SCHEDULED_START_DATE);
  const completionDate = formatDateTime(operationDetails.SCHEDULED_COMPLETION_DATE);

  useEffect(() => {
    const getPersonID = async () => {
      const personIDData = await getPersonId();
      setPersonId(personIDData.personID);
      console.log('getting PersonId', personId)
    };
    getPersonID();
  }, [personId]);

  useFocusEffect(
    useCallback(() => {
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

    getOrgID();
    getUserID();
    handleClockIn();
  }, [orgId, userId]));

  const handleClockIn = async () => {
    setIsloading(true);
    const detailOperation = route.params.data;
    if (detailOperation) {
      setOperationDetails(detailOperation);
    }
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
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
      const { X_STATUS, X_CLICK_TIME } = response.data.OutputParameters;
      console.log('return status and Response', response, X_STATUS)
      if (response.status === 200) {
        if (X_STATUS === null)
          ToastError(t('Error'),t('No data found'));
        else {
          setClockInOutStatus(X_STATUS);
          setTotalSpentTime(X_CLICK_TIME);
          console.log('check clock in Status', clockInOutStatus)
        }
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }
  };

  const handleClockInOut = async (mode) => {
    console.log('mode', mode)
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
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
      const { X_STATUS, X_ERROR_MESSAGE, P_CLOCK_TIME } = response.data.OutputParameters;
      console.log('response clock out**', response)
      handleClockIn();
      if (response.status === 200) {
        if (X_STATUS === "S") {
          const message = t('Total Spent Time is ') +P_CLOCK_TIME;
          if(mode === "CLOCK_OUT") {
            ToastSuccess(t('Success'),message);
          } else {
            ToastSuccess(t('Success'),X_ERROR_MESSAGE);
          }
        }
        else {
          ToastError(t('Error'),X_ERROR_MESSAGE)
        }
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }
  }
  const handleAddMaterial = (data) => {
    console.log('data',data)
   // console.log('sequence number and work order id',operationDetails.OPERATION_NUMBER,operationDetails.WIP_ENTITY_ID)
    const operationSequenceNumber = operationDetails.OPERATION_NUMBER;
    const operationWorkOrderId = operationDetails.WIP_ENTITY_ID;
    navigation.navigate('Material List',{data,'from': "OPERATION_RESULT",'SequenceNumber':operationSequenceNumber,'WorkOrderId':operationWorkOrderId})
  }

 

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
    } catch (error) {
      ToastError(t('Error'),error.toString());
    }
  };
  const handleAddOperation = (data) => {
    navigation.navigate('Work Order Add Operation', { data });
  };
  const handleOperationDetails = () => {
    // navigation.navigate('Operation Result');
  };
  const handleModalSignature = async () => {
    console.log('call')
    setIsloading(true)
    navigation.navigate("Operation Completion", { operationDetails })
    setIsloading(false)
  };
  const sampleAttachment = () => {
    navigation.navigate("sampleScreenss")
  }
  const details = [
    { label: t('Work Order'), value: operationDetails.WORK_ORDER },
    { label: t('WO Description'), value: operationDetails.WO_DESC },
    { label: t('Operation Number'), value: operationDetails.OPERATION_NUMBER },
    { label: t('Operation Description'), value: operationDetails.OP_DESC },
    { label: t('Long Description'), value: operationDetails.LONG_DESCRIPTION },
    { label: t('Department'), value: operationDetails.DEPARTMENT_CODE },
    { label: t('Resource Sequence Number'), value: operationDetails.RESOURCE_SEQ_NUM },
    { label: t('Scheduled Start Date'), value: startDate },
    { label: t('Scheduled Completion Date'), value: completionDate },
    { label: t('Duration Hours'), value: operationDetails.DURATION_HOURS },
    { label: t('Resource Code'), value: operationDetails.RESOURCE_CODE },
    { label: t('Employee Name'), value: operationDetails.FULL_NAME },
    { label: t('Total Spent Time'), value: totalSpentTime },
  ];
  const [newTextInput, setNewTextInput] = useState(details); // assuming initialDetails is your initial data

  const handleInputChange = (text, index) => {
    const updatedDetails = [...details];
    updatedDetails[index].inputValue = text;
    setNewTextInput(updatedDetails);
  };
  const handleClockInOutWithTime = (status) => {
    const currentTime = new Date();
    // Save time and modal type
    setClockTime(currentTime);
    setTimeType(status === "CLOCK_IN" ? 'Clock-In' : 'Clock-Out');
    // Open the modal
    setModalVisible(true);
    // Call original clock-in/out function
    handleClockInOut(status);

    // Close the modal automatically after 2 seconds
    setTimeout(() => {
      setModalVisible(false);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <ScrollView showsVerticalScrollIndicator={false} style={{bottom:hp(1)}}>
        {details.map((item, index) => (
          <View key={index} style={styles.textContainer}>
            <Text style={styles.textTitle}>{item.label}:</Text>
            <Text style={styles.textValue}> {item.value}</Text>
            <View style={{ flexDirection: 'row',bottom:0}}>
              {item.label === 'Operation Description' && (
                <TouchableOpacity>
                  <OperationModal Data={operationDetails} />
                </TouchableOpacity>
              )}
              {item.label === 'Long Description' && (
                <TouchableOpacity>
                  <LongDescriptionModal Data={operationDetails} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
         
         <View style={{ flexDirection: 'row', gap: 10, left: 0, bottom: hp(4), position: 'relative' }}>
          <TouchableOpacity onPress={sampleAttachment} >
            <SeparateAttachmentIcon />
          </TouchableOpacity>
          </View>
          </ScrollView>
          
       
      
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          flexDirection: 'row',
          backgroundColor: '#FFFFFF',
          justifyContent: 'space-between',
          paddingVertical: wp(1),
          paddingHorizontal: wp(3),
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
          onPress={()=> handleAddMaterial(operationDetails)}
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

        <View>
          {clockInOutStatus === "CLOCK_IN" && (
            <TouchableOpacity onPress={() =>  handleClockInOut("CLOCK_IN")} style={{ alignItems: 'center' }}>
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
              <TouchableOpacity style={{ alignItems: 'center' }} onPress={() =>  handleClockInOut("CLOCK_OUT")}>
                <Icon name="clock" size={30} color={Colors.BlueLagoon} />
                <Text
                  style={{
                    color: 'black',
                    fontSize: fontScale(14),
                    textAlign: 'center',
                  }}>
                  {t('Clock-Out')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ alignItems: 'center', marginLeft: wp(3) }} onPress={() => handleClockInOut("HOLD")}>
                <Icon name="controller-paus" size={30} color={Colors.BlueLagoon} />
                <Text
                  style={{
                    color: 'black',
                    fontSize: fontScale(14),
                    textAlign: 'center',
                  }}>
                  {t('Hold')}
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {clockInOutStatus === "RESUME" && (
            <View style={{ flexDirection: 'row' }} >
              <TouchableOpacity style={{ alignItems: 'center', marginRight: wp(2) }} onPress={() => handleClockInOut("CLOCK_OUT")}>
                <Icon name="clock" size={30} color={Colors.BlueLagoon} />
                <Text
                  style={{
                    color: 'black',
                    fontSize: fontScale(14),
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
                    fontSize: fontScale(14),
                    textAlign: 'center',
                  }}>
                  {t('Resume')}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleModalSignature}>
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
    width: '40%',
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
  },

  
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', // Transparent background
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalTime: {
    fontSize: 24,
    color: 'blue',
    marginBottom: 20,
  },
  closeButton: {
    fontSize: 16,
    color: 'red',
  },
  buttonText: {
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default OperationResult;



// <Modal
// transparent={true}
// visible={modalVisible}
// animationType="slide"
// onRequestClose={() => setModalVisible(false)}
// >
// <View style={styles.modalContainer}>
//   <View style={styles.modalContent}>
//     <Text style={styles.modalText}>{timeType} Time:</Text>
//     <Text style={styles.modalTime}>
//       {moment(clockTime).format('HH:MM:SS')}
//     </Text>
//     {/* <TouchableOpacity onPress={() => setModalVisible(false)}>
//       <Text style={styles.closeButton}>Close</Text>
//     </TouchableOpacity> */}
//   </View>
// </View>
// </Modal>
