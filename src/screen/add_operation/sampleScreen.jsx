import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,TextInput,
  ScrollView,Button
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
import OperationModal from './OperationDescriptionModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getUserId, getOrgId, getPersonId,getApiAuthCredentials } from '../../StoreData/Storage';
import RNFS from 'react-native-fs';
import { encode } from 'react-native-base64';
import CustomProgressBar from '../../components/CustomProgressBar';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';


const AttachmentScreen = () => {


  const [show, setShow] = useState(false);
  const [formattedDate, setFormattedDate] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const onChange = (event, date) => {
    if (event.type === 'set') {
      const selected = date || selectedDate;
      setSelectedDate(selected);
      
      // Format the selected date and display it in the TextInput
      const formatted = moment(selected).format('YYYY-MM-DD HH:mm:ss');
      setFormattedDate(formatted);

      console.log('Selected Date:', formatted);
    }
    setShow(false);
  };






















  const [loading, setIsloading]= useState(false)
  const HandleAttachment = async () => {
      setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
  const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const doc = await DocumentPicker.pick({
      type: [DocumentPicker.types.images,],
    });
    const uri = doc[0].uri;

    const base64Data = await RNFS.readFile(uri, 'base64');
    //   console.log('base64Data**',doc[0],base64Data.slice(0, 100))

    const payload = {

      "XX_UPLOAD_ATTCHMENT_OP_Input": {
        "InputParameters": {
          "P_op_seq_num": "10",
          "P_wip_entity_id": "4738829",
          "P_org_id": "366",
          "P_url": "",
          "P_file_name": doc[0].name,
          "P_user_id": "1994",
          "P_data_type": doc[0].type,
          "P_desc": "",
          "v_blob": ""
        }
      }

    };
    const blob = new Blob([base64Data.slice(0, 100)], { type: doc[0].type });

    console.log('blobs****', blob, doc[0]);
    // Output: Blob {size: 13, type: "text/plain"}
   // console.log('POstURl call', `${baseURL}/xx_upload_attchment_wo/`,)
    // try {
    //   const response = await axios.post(`${baseURL}/woOpraction/xx_upload_attchment_op/`,
    //     payload,
    //     {
    //       headers: {
    //         Authorization: authHeader,
    //         "Content-Type": "application/json",
    //       },
    //     }
    //   )
    //   console.log('attachment response', response,);
    //   setIsloading(false)

    // }
    // catch (error) {
    //   setIsloading(false)
    //   console.log('error', error)
    // }
  };
  return (
    <View>
        <CustomProgressBar visible={loading}/>
      <View style={{ flexDirection: 'row', gap: 10, Left: 0, top: 1 }}>
        <TouchableOpacity onPress={HandleAttachment}>
          <SeparateAttachmentIcon />
        </TouchableOpacity>
        <View style={{ marginTop: hp(5.5) }}>
          <Text
            style={{ fontSize: fontScale(10), color: '#008AA9', flexShrink: 1 }}>
            setDocName
          </Text>
        </View>
      </View>
   
    <View style ={{marginTop:50}}>
    <Button title="Select Date" onPress={() => setShow(true)} />

    {show && (
      <DateTimePicker
        value={selectedDate}
        mode="date"
        display="default"
        onChange={onChange}
      />
    )}
      <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginTop: 10 }}
        value={formattedDate}
        editable={false} // Make it read-only
        placeholder="Selected date will appear here"
      />
  </View>
  </View>
  )
}

export default AttachmentScreen