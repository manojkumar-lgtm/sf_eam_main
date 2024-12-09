import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
} from 'react-native';
import React, { useState,useEffect} from 'react';
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import { Card, RadioButton } from 'react-native-paper';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import { fontScale, hp, wp } from '../../constants/Styles';
import TextInputField from '../../components/TextInputField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getPersonId } from '../../StoreData/Storage';
import { ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import ReassignModal from './ReassignModal';

const NotificationDescription = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [assignFirst, setAssignFirst] = useState('');
  const [assignSecond, setAssignSecond] = useState('');
  const [comment, setComments] = useState('');
  const [loading, setIsloading] = useState(false);
  const NotificationDetails = route.params.data;
  const NotificationId = NotificationDetails.NOTIFICATION_ID;
  console.log(NotificationDetails)
   
  const handleNote = (value)=>
    {setNote(value);}

  return (
    <View style={styles.container}>
       <CustomProgressBar visible={loading}/>
      <View style={styles.cardContainer}>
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
          <Text style={styles.textValue}>{NotificationDetails.FROM_USER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('To')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.TO_USER}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Date')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.SENT_DATE}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('ID')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.NOTIFICATION_ID}</Text>
        </View>


{NotificationDetails.MESSAGE_TYPE=="NOTIFY_MESSAGE" &&<>
<View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.DEPT}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Description')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.OPR_DESC}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Start Date')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.OPR_START_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation End Date')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.OPR_END_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Resource Start Date')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.RES_START_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Resource End Date')}</Text>
          <Text style={styles.textValue}>{NotificationDetails.RES_END_DATE}</Text>
        </View>
</>}
        
        
{NotificationDetails.MESSAGE_TYPE!="NOTIFY_MESSAGE"&&
        <TextInputField
          label={t('Note')}
          numberOfLines={5}
          multiline={true}
          textInputStyle={{
            maxHeight: hp(14),
            height: hp(14),

          }}
          onChangeText={(value) => handleNote(value)}
        />
}
      </View>
      
     <View style={{marginTop:hp(50)}}>
    <ReassignModal Data ={NotificationDetails} Note ={note} NotificationID = {NotificationId} notify={NotificationDetails.MESSAGE_TYPE=="NOTIFY_MESSAGE"}/>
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
    borderColor: Colors.BlueLagoon
    // shadowColor: 'black',
    // shadowRadius: 10,
    // shadowOpacity: 0.3,
    // elevation: 5,
    // shadowOffset: {
    //   width: 0,
    //   height: 5,
    // },
  },
  textContainer: { flexDirection: 'row', justifyContent: 'space-between' },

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
