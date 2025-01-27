import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
import RNFS from 'react-native-fs';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import SeparateAttachmentIcon from '../../components/SeparateAttachmentIcon';
import {fontScale, hp, wp} from '../../constants/Styles';
import {ToastError, ToastSuccess} from '../../utils/Utils';
import DocumentPicker from 'react-native-document-picker';
import Icon from 'react-native-vector-icons/Entypo';
import OperationModal from './OperationDescriptionModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getUserId,
  getOrgId,
  getPersonId,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import LongDescriptionModal from './LongDescriptionModal';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';

const OperationResult = ({navigation, route}) => {
  console.log('operation result route', route);
  console.log('Work Order Data', route.params.workOrderData);
  const {t, i18n} = useTranslation();
  const [currentTime, setCurrentTime] = useState('');
  const [docName, setDocName] = useState('');
  const [singleFile, setSingleFile] = useState([]);
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [userId, setUserId] = useState('');
  const [personId, setPersonId] = useState('');
  const [operationDetails, setOperationDetails] = useState('');
  const [clockInOutStatus, setClockInOutStatus] = useState('');
  const [totalSpentTime, setTotalSpentTime] = useState('');
  const [isCheckOutDone, setCheckOutDone] = useState('');
  const [labelOperatioDetail, setLabelOperationDetail] = useState('');

  const [clockTime, setClockTime] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [timeType, setTimeType] = useState(''); // To store whether it's clock-in or clock-out

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString(
      'en-US',
      {hour12: false},
    )}`;
  };

  const startDate = operationDetails.SCHEDULED_START_DATE
    ? formatDateTime(operationDetails.SCHEDULED_START_DATE)
    : '';
  const completionDate = operationDetails.SCHEDULED_COMPLETION_DATE
    ? formatDateTime(operationDetails.SCHEDULED_COMPLETION_DATE)
    : '';

  useEffect(() => {
    const getPersonID = async () => {
      const personIDData = await getPersonId();
      setPersonId(personIDData.personID);
      console.log('getting PersonId', personId);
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
    }, [orgId, userId]),
  );

  const handleClockIn = async () => {
    setIsloading(true);
    const detailOperation = route.params.data;
    console.log('OPERATION DETAILS =======> ', detailOperation);
    if (detailOperation) {
      console.log('OPERATION DETAILS INSIDE IF =======> ', detailOperation);
      // setOperationDetails(detailOperation);
      // }
      const baseURL = await AsyncStorage.getItem('instance_url');
      const authCredentials = await getApiAuthCredentials();
      const authHeader =
        'Basic ' +
        btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
      const payload = {
        XX_CLOCK_IN_Input: {
          InputParameters: {
            P_WIP_ENTITY_ID: detailOperation.WIP_ENTITY_ID,
            P_ORGANIZATION_ID: orgId,
            P_OP_SEQ: detailOperation.OPERATION_NUMBER,
            P_EMPLOYEE_NUM: personId,
            P_RESOURCE_CODE: detailOperation.RESOURCE_CODE,
          },
        },
      };
      // console.log('payload Clock In**', payload)
      try {
        const response = await axios.post(
          `${baseURL}/woOpraction/xx_clock_in/`,
          payload,
          {
            headers: {
              Authorization: authHeader,
              'Content-Type': 'application/json',
            },
          },
        );
        // setIsloading(false);
        const {X_STATUS, X_CLICK_TIME, X_CLOCK_OUT_FLAG} =
          response.data.OutputParameters;
        console.log('return status and Response', response, X_STATUS);
        if (response.status === 200) {
          if (X_STATUS === null) {
            setIsloading(false);
            ToastError(t('Error'), t('No data found'));
          } else {
            setClockInOutStatus(X_STATUS);
            setTotalSpentTime(X_CLICK_TIME);
            setCheckOutDone(X_CLOCK_OUT_FLAG);
            console.log(
              'check clock in Status',
              clockInOutStatus,
              totalSpentTime,
              X_STATUS,
              X_CLICK_TIME,
            );
            setTimeout(() => {
              setOperationDetails(detailOperation);
              setIsloading(false);
            }, 1000);
            // setOperationDetails(detailOperation);
          }
        }
      } catch (error) {
        setIsloading(false);
        ToastError(t('Error'), error.toString());
      }
    }
  };

  const handleClockInOut = async mode => {
    console.log('mode', mode);
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    console.log('operation details**', operationDetails, personId);
    const payload = {
      XX_CLOCK_IN_OUT_Input: {
        InputParameters: {
          P_ORGANIZATION_ID: orgId,
          P_WIP_ENTITY_ID: operationDetails.WIP_ENTITY_ID,
          P_OP_SEQ: operationDetails.OPERATION_NUMBER,
          P_EMPLOYEE_NUM: personId,
          P_USER_ID: userId,
          P_RESOURCE_CODE: operationDetails.RESOURCE_CODE,
          P_TYPE: mode,
        },
      },
    };
    console.log('payload clock out ***** Neww', orgId, payload);
    try {
      const response = await axios.post(
        `${baseURL}/woOpraction/xx_clock_in_out/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      const {X_STATUS, X_ERROR_MESSAGE, P_CLOCK_TIME} =
        response.data.OutputParameters;
      console.log('response clock out**', response);
      handleClockIn();
      if (response.status === 200) {
        if (X_STATUS === 'S') {
          const message = t('Total Spent Time is ') + P_CLOCK_TIME;
          if (mode === 'CLOCK_OUT') {
            ToastSuccess(t('Success'), message);
          } else {
            ToastSuccess(t('Success'), X_ERROR_MESSAGE);
          }
        } else {
          ToastError(t('Error'), X_ERROR_MESSAGE);
        }
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };
  const handleAddMaterial = data => {
    console.log('data', data);
    // console.log('sequence number and work order id',operationDetails.OPERATION_NUMBER,operationDetails.WIP_ENTITY_ID)
    const operationSequenceNumber = operationDetails.OPERATION_NUMBER;
    const operationWorkOrderId = operationDetails.WIP_ENTITY_ID;
    navigation.navigate('Material List', {
      data,
      from: 'OPERATION_RESULT',
      SequenceNumber: operationSequenceNumber,
      WorkOrderId: operationWorkOrderId,
    });
  };

  const getFileContent = async data => {
    let attachmentFiles = null;
    data.map(async (el, id) => {
      console.log('el-->', el);
      const filePath = Platform.OS === 'android' ? el.uri : el.uri;
      let filebase64 = '';
      //   const originalString = filePath;
      //  const substringToRemove = 'data:image/png;base64,';
      // const newString = originalString.split(substringToRemove).join('');
      filebase64 = await RNFS.readFile(filePath, 'base64');
      //  console.log(filebase64,"fileinbase64")
      // console.log('filePath****', filebase64filePath.replace("file://", ""))
      attachmentFiles = {
        DatatypeCode: 'FILE',
        Title: 'Attachment Files',
        Description: 'FILE UPLOAD from REST',
        FileName: el.name,
        UploadedFileContentType: el.type,
        CategoryName: 'MISC',
        FileContents: filePath,
        filebase64: filebase64,
      };

      setDocName(attachmentFiles);
      // console.log('attachment files', attachmentFiles)
    });
  };

  const selectDoc = async () => {
    setIsloading(true);
    const fileArray = singleFile;
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
        allowMultiSelection: true,
      });
      console.log('res : ' + JSON.stringify(res));
      fileArray.push(res[0]);
      setSingleFile(fileArray);
      console.log('upload array', singleFile);
      getFileContent(singleFile);

      HandleAttachment();
      setIsloading(false);
    } catch (error) {
      setIsloading(false);
      if (DocumentPicker.isCancel(err)) {
        alert('Canceled');
      } else {
        alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };

  const handleAddOperation = data => {
    navigation.navigate('Work Order Add Operation', {data});
  };

  const handleWOCompletion = data => {
    navigation.navigate('Work Order Completion', {data});
  };

  const handleModalSignature = async () => {
    console.log('call');
    setIsloading(true);
    navigation.navigate('Operation Completion', {operationDetails});
    setIsloading(false);
  };

  const HandleAttachment = async () => {
    const detailOperation = route.params.data;
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const doc = await DocumentPicker.pick({
      type: [DocumentPicker.types.images],
    });
    const uri = doc[0].uri;

    const base64Data = await RNFS.readFile(uri, 'base64');
    //   console.log('base64Data**',doc[0],base64Data.slice(0, 100))

    const payload = {
      XX_UPLOAD_ATTCHMENT_OP_Input: {
        InputParameters: {
          P_OP_SEQ_NUM: detailOperation.OPERATION_NUMBER,
          P_WIP_ENTITY_ID: operationDetails.WIP_ENTITY_ID,
          P_ORG_ID: orgId,
          P_URL: '',
          P_FILE_NAME: docName.FileName,
          P_USER_ID: userId,
          P_DATA_TYPE: docName.UploadedFileContentType,
          P_DESC: '',
          V_CLOB: docName.filebase64,
        },
      },
    };
    // const blob = new Blob([base64Data.slice(0, 100)], { type: doc[0].type });

    console.log('blobs****', payload);
    console.log(
      'POstURl call',
      `${baseURL}/woOpraction/xx_upload_attchment_op/`,
    );
    try {
      const response = await axios.post(
        `${baseURL}/woOpraction/xx_upload_attchment_op/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      console.log('attachment response', response.data);
      setIsloading(false);
    } catch (error) {
      setIsloading(false);
      console.log('error', error);
    }
  };

  // const sampleAttachment = () => {

  //   selectDoc()
  // }

  const details = [
    {label: t('Work Order'), value: operationDetails.WORK_ORDER},
    {label: t('WO Description'), value: operationDetails.WO_DESC},
    {label: t('Operation Number'), value: operationDetails.OPERATION_NUMBER},
    {label: t('Operation Description'), value: operationDetails.OP_DESC},
    {label: t('Long Description'), value: operationDetails.LONG_DESCRIPTION},
    {label: t('Department'), value: operationDetails.DEPARTMENT_CODE},
    {
      label: t('Resource Sequence Number'),
      value: operationDetails.RESOURCE_SEQ_NUM,
    },
    {label: t('Scheduled Start Date'), value: startDate},
    {label: t('Scheduled Completion Date'), value: completionDate},
    {label: t('Duration Hours'), value: operationDetails.DURATION_HOURS},
    {label: t('Resource Code'), value: operationDetails.RESOURCE_CODE},
    {label: t('Employee Name'), value: operationDetails.FULL_NAME},
    {label: t('Total Spent Time'), value: totalSpentTime},
    {label: t('Charged Time'), value: operationDetails.CHARGED_UNITS},
  ];
  const [newTextInput, setNewTextInput] = useState(details); // assuming initialDetails is your initial data

  useEffect(() => {
    if (operationDetails) {
      setNewTextInput(details);
    }
  }, [operationDetails, totalSpentTime]);

  const handleInputChange = (text, index) => {
    const updatedDetails = [...details];
    updatedDetails[index].value = text;
    setNewTextInput(updatedDetails);
  };
  const handleClockInOutWithTime = status => {
    const currentTime = new Date();
    // Save time and modal type
    setClockTime(currentTime);
    setTimeType(status === 'CLOCK_IN' ? 'Clock-In' : 'Clock-Out');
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
      <ScrollView showsVerticalScrollIndicator={false} style={{bottom: hp(1)}}>
        {newTextInput.map((item, index) => {
          return (
            <View key={index} style={styles.textContainer}>
              <Text style={styles.textTitle}>{item.label}:</Text>
              <Text style={styles.textValue}> {item.value}</Text>
              <View style={{flexDirection: 'row', bottom: 0}}>
                {item.label === 'Operation Description' && (
                  <TouchableOpacity>
                    <OperationModal
                      Data={operationDetails}
                      handleInputChange={value =>
                        handleInputChange(value, index)
                      }
                      index={index}
                    />
                  </TouchableOpacity>
                )}
                {item.label === 'Long Description' && (
                  <TouchableOpacity>
                    <LongDescriptionModal
                      Data={operationDetails}
                      handleInputChange={value =>
                        handleInputChange(value, index)
                      }
                      index={index}
                    />
                  </TouchableOpacity>
                )}
                {item.label === 'Total Spent Time' && (
                  <TouchableOpacity
                    onPress={() => handleClockIn()}
                    style={{alignItems: 'center'}}>
                    <Icon name="cycle" size={20} color={Colors.BlueLagoon} />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}

        {/* <View style={{ flexDirection: 'row', gap: 10, left: 0, bottom: hp(4), position: 'relative' }}>
          <TouchableOpacity onPress={sampleAttachment} >
            <SeparateAttachmentIcon />
          </TouchableOpacity>
        </View> */}

        <View style={{flexDirection: 'row', gap: 10}}>
          <TouchableOpacity onPress={selectDoc}>
            <View style={styles.attachmentContainer}>
              <Icon
                name="upload-to-cloud"
                size={30}
                color="#008AA9"
                style={{marginLeft: 5, marginTop: 10}}
              />
              <Text
                style={{
                  fontSize: i18n.language === 'en' ? 16 : 15,
                  color: '#008AA9',
                  marginTop: 15,
                }}>
                {t('Attachment')}
              </Text>
            </View>
          </TouchableOpacity>
          {/* <View style={{marginTop: hp(5.5)}}>
              <Text style={{fontSize: fontScale(14), color: '#008AA9'}}>
                {docName?.FileName}
              </Text>
            </View> */}
        </View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          flexDirection: 'row',
          flexWrap: 'wrap',
          backgroundColor: '#FFFFFF',
          justifyContent: 'space-between',
          paddingVertical: wp(5),
          paddingHorizontal: wp(3),
        }}>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => handleAddOperation(operationDetails)}>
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
        {/* <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleWOCompletion}>
          <Icon name="archive" size={30} color={Colors.BlueLagoon} />
          <Text
            style={{
              color: 'black',
              fontSize: fontScale(14),
              textAlign: 'center',
            }}>
            {t('Details')}
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => handleAddMaterial(operationDetails)}
          style={{alignItems: 'center'}}>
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
        {isCheckOutDone === 'Y' && (
          <TouchableOpacity
            style={{alignItems: 'center'}}
            onPress={() => handleWOCompletion(route.params.workOrderData)}>
            <Icon name="check" size={30} color={Colors.BlueLagoon} />
            <Text
              style={{
                color: 'black',
                fontSize: fontScale(14),
                textAlign: 'center',
              }}>
              {t('WO Completion')}
            </Text>
          </TouchableOpacity>
        )}
        <View>
          {clockInOutStatus === 'CLOCK_IN' && (
            <TouchableOpacity
              onPress={() => handleClockInOut('CLOCK_IN')}
              style={{alignItems: 'center'}}>
              <Icon name="clock" size={30} color={Colors.BlueLagoon} />
              <Text
                style={{
                  color: 'black',
                  fontSize: fontScale(14),
                  textAlign: 'center',
                }}>
                {t('Clock-In')}
              </Text>
            </TouchableOpacity>
          )}
          {clockInOutStatus === 'CLOCK_OUT/HOLD' && (
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{alignItems: 'center'}}
                onPress={() => handleClockInOut('CLOCK_OUT')}>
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
              <TouchableOpacity
                style={{alignItems: 'center', marginLeft: wp(3)}}
                onPress={() => handleClockInOut('HOLD')}>
                <Icon
                  name="controller-paus"
                  size={30}
                  color={Colors.BlueLagoon}
                />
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
          {clockInOutStatus === 'RESUME' && (
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{alignItems: 'center', marginRight: wp(2)}}
                onPress={() => handleClockInOut('CLOCK_OUT')}>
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
              <TouchableOpacity
                style={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginLeft: wp(2),
                }}
                onPress={() => handleClockInOut('RESUME')}>
                <Icon
                  name="controller-play"
                  size={30}
                  color={Colors.BlueLagoon}
                />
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

        {isCheckOutDone === 'Y' && (
          <TouchableOpacity
            style={{alignItems: 'center'}}
            onPress={handleModalSignature}>
            <Icon name="layers" size={30} color={Colors.BlueLagoon} />
            <Text
              style={{
                color: 'black',
                fontSize: fontScale(14),
                textAlign: 'center',
              }}>
              {t('Sign Off')}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  textContainer: {flexDirection: 'row', flexGrow: 1, marginVertical: 3},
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
    marginTop: hp(1),
  },
  bottomText: {
    color: 'black',
    fontSize: fontScale(14),
    fontFamily: 'Mulish-Medium',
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
  attachmentContainer: {
    flexDirection: 'row',
    gap: wp(3),
    borderWidth: 1,
    width: wp(37),
    height: hp(6.5),
    borderColor: '#008AA9',
    alignSelf: 'flex-start',
    marginTop: 33,
    borderRadius: 5,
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
