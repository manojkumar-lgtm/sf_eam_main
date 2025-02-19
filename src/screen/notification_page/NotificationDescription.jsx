import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import Colors from '../../constants/Colors';
import {Card, RadioButton} from 'react-native-paper';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import {fontScale, hp, wp} from '../../constants/Styles';
import TextInputField from '../../components/TextInputField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import {ToastError} from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import ReassignModal from './ReassignModal';

const NotificationDescription = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [assignFirst, setAssignFirst] = useState('');
  const [assignSecond, setAssignSecond] = useState('');
  const [comment, setComments] = useState('');
  const [loading, setIsloading] = useState(false);
  const [customData, setcustomData] = useState([]);
  const NotificationDetails = route.params.data;
  const NotificationId = NotificationDetails.NOTIFICATION_ID;
  const messageType = NotificationDetails.MESSAGE_TYPE;
  const operationSeqNum = (NotificationDetails.OPR_SEQ_NO) ? NotificationDetails.OPR_SEQ_NO : "";
  const wipID = NotificationDetails.WOID || NotificationDetails.WIPID;
  console.log('=================> ', messageType, wipID, operationSeqNum);

  const handleNote = value => {
    setNote(value);
  };

  const parseResponse = response => {
    const rows =
      response.data.OutputParameters.GET_LIST_OF_CUSTOM_WF_WO_NOTIF.Row;
    return rows.map(row => {
      const parsedRow = {};
      row.Column.forEach(column => {
        parsedRow[column['@name']] = column['$'];
      });
      return parsedRow;
    });
  };

  useEffect(() => {
    if (
      messageType === 'WORK_ORDER_OAF_MESSAGE' ||
      messageType === 'TASK_ASSIGN'
    ) {
      getCustomDetails();
    }
  }, []);

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString(
      'en-US',
      {hour12: false},
    )}`;
  };

  getCustomDetails = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    console.log('USEEFFECT =====> ', messageType);
    try {
      const response = await axios.get(
        `${baseURL}/woNotifications/get_list_of_custom_wf_wo_notif/?P_WIP_ENTITY_ID=${wipID}&P_OPR_SEQ_NUM=${operationSeqNum}`,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      // const Data = response.data;
      // console.log("Notification URL ====> ", `${baseURL}/woNotifications/get_list_of_custom_wf_wo_notif/?P_WIP_ENTITY_ID=${wipID}`);
      // setIsloading(false);
      const {GET_LIST_OF_CUSTOM_WF_WO_NOTIF} = response.data.OutputParameters;
      if (GET_LIST_OF_CUSTOM_WF_WO_NOTIF) {
        const parsedData = parseResponse({data: response.data});
        setcustomData(parsedData);
        console.log('======> ', parsedData);
      }
      setIsloading(false);
    } catch (error) {
      setIsloading(false);
      ToastError('Error', error.toString());
    }
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View style={styles.cardContainer}>
        {(NotificationDetails.MESSAGE_TYPE === 'NOTIFY_MESSAGE' ||
          NotificationDetails.MESSAGE_TYPE === 'ASSIGNMENT_MSG') && (
          <>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Work Order')}</Text>
              <Text style={styles.textValue}>{NotificationDetails.WO}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Description')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.SUBJECT}
              </Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('From')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.FROM_USER}
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('To')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.TO_USER}
              </Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Date')}</Text>
              <Text style={styles.textValue}>
                {formatDateTime(NotificationDetails.SENT_DATE)}
              </Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('ID')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.NOTIFICATION_ID}
              </Text>
            </View>
          </>
        )}

        {NotificationDetails.MESSAGE_TYPE === 'TASK_ASSIGN' && (
          <>
            {customData.length ? (
              <>
                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Work Order')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].WORK_ORDER}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('WO Description')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].DESCRIPTION}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Department')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].OWNING_DEPARTMENT_CODE}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('To')}</Text>
                  <Text style={styles.textValue}>
                    {NotificationDetails.TO_USER}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Sent Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(NotificationDetails.SENT_DATE)}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Due Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(NotificationDetails.DUE_DATE)}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Operation Seq')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].OPR_SEQ_NUM}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Operation Desc')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].WORK_REQUEST_DESC}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('ID')}</Text>
                  <Text style={styles.textValue}>
                    {NotificationDetails.NOTIFICATION_ID}
                  </Text>
                </View>
              </>
            ) : (
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('')}</Text>
              </View>
            )}
          </>
        )}

        {NotificationDetails.MESSAGE_TYPE == 'NOTIFY_MESSAGE' && (
          <>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Department')}</Text>
              <Text style={styles.textValue}>{NotificationDetails.DEPT}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Operation Description')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.OPR_DESC}
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Operation Start Date')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.OPR_START_DATE}
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Operation End Date')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.OPR_END_DATE}
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Resource Start Date')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.RES_START_DATE}
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Resource End Date')}</Text>
              <Text style={styles.textValue}>
                {NotificationDetails.RES_END_DATE}
              </Text>
            </View>
          </>
        )}

        {NotificationDetails.MESSAGE_TYPE === 'ASSIGNMENT_MSG' && (
          <TextInputField
            label={t('Note')}
            numberOfLines={5}
            multiline={true}
            textInputStyle={{
              maxHeight: hp(14),
              height: hp(14),
            }}
            onChangeText={value => handleNote(value)}
          />
        )}

        {NotificationDetails.MESSAGE_TYPE == 'WORK_ORDER_OAF_MESSAGE' && (
          <>
            {/* {customData.map((item, index) => ( */}
            {/* <View style={styles.textContainer} key={index}>
            <Text style={styles.textTitle}>{t('Resource End Date')}</Text>
            <Text style={styles.textValue}>{item.ASSET_DESCRIPTION}</Text>
          </View> */}

            {customData.length ? (
              <>
                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Work Order')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].WORK_ORDER}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('WO Description')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].DESCRIPTION}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Asset Number')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].ASSET_NUMBER}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Asset Description')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].ASSET_DESCRIPTION}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Owing Department')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].OWNING_DEPARTMENT_CODE}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('WO Type')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].WORK_ORDER_TYPE}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Status')}</Text>
                  <Text style={styles.textValue}>{customData[0].STATUS}</Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('WR Number')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].WORK_REQUEST_NUMBER}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('WR Description')}</Text>
                  <Text style={styles.textValue}>
                    {customData[0].WORK_REQUEST_DESC}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Creation Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(customData[0].CREATION_DATE)}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Released Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(customData[0].DATE_RELEASED)}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Start Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(customData[0].SCHEDULED_START_DATE)}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Completion Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(customData[0].DATE_COMPLETED)}
                  </Text>
                </View>

                <View style={styles.textContainer}>
                  <Text style={styles.textTitle}>{t('Closed Date')}</Text>
                  <Text style={styles.textValue}>
                    {formatDateTime(customData[0].DATE_CLOSED)}
                  </Text>
                </View>
              </>
            ) : (
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('')}</Text>
              </View>
            )}

            {/* ))} */}
          </>
        )}
      </View>

      <View style={{marginTop: hp(50)}}>
        <ReassignModal
          Data={NotificationDetails}
          Note={note}
          NotificationID={NotificationId}
          notify={NotificationDetails.MESSAGE_TYPE != 'ASSIGNMENT_MSG'}
          type={NotificationDetails.MESSAGE_TYPE}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  cardContainer: {
    marginTop: 10,
    backgroundColor: Colors.CardBackground2,
    margin: 15,
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: Colors.BlueLagoon,
    // shadowColor: 'black',
    // shadowRadius: 10,
    // shadowOpacity: 0.3,
    // elevation: 5,
    // shadowOffset: {
    //   width: 0,
    //   height: 5,
    // },
  },
  textContainer: {flexDirection: 'row', justifyContent: 'space-between'},

  textTitle: {
    fontSize: fontScale(11),
    color: Colors.Black,
    width: '35%',
    fontFamily: 'Mulish-Bold',
  },
  textValue: {
    fontSize: fontScale(11),
    color: Colors.Black,
    width: '65%',
    textAlign: 'left',
    fontFamily: 'Mulish-Bold',
  },
  centeredView: {
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: hp(10),
  },
  modalView: {
    marginTop: hp(5),
    width: '100%',
    height: '70%',
    backgroundColor: Colors.white,
    borderRadius: 15,
    padding: 25,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});

export default NotificationDescription;
