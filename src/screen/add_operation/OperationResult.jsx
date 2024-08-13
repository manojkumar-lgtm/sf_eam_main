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
import { ToastError } from '../../utils/Utils';
import DocumentPicker from 'react-native-document-picker';
import Icon from 'react-native-vector-icons/Entypo';
import OperationModal from './OpertionModal';

const OperationResult = ({ navigation, route }) => {
  // const operationDetails = JSON.parse(JSON.stringify(route.params.route.params.data));
  const operationDetails = route?.params?.data || {};
  const { t, i18n } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [docName, setDocName] = useState('');

  const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    setCurrentTime(`${hours}:${minutes}:${seconds}`);
  };
  const toggleModal = () => {
    setModalVisible(!modalVisible);
    getCurrentTime();
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      getCurrentTime();
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);
  const handleAddMaterial = (data) => {
    navigation.navigate('Work Order Add Material',{data});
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
      ToastError("Error", err);
    }
  };
  const handleAddOperation = (data) => {
    navigation.navigate('Work Order Add Operation',{data});
  };
  const handleOperationDetails = () => {
    // navigation.navigate('Operation Result');
  };
  const handleCompletion = (data) => {
    navigation.navigate('Work Order Completion',{data});
  }

  return (
    <View style={styles.container}>
      <View>
        {/* <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Sequence')}</Text>
          <Text style={styles.textValue}>{operationDetails.OPERATION_SEQ_NUM}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department Code')}</Text>
          <Text style={styles.textValue}>{operationDetails.DEPARTMENT_CODE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}</Text>
          <Text style={styles.textValue}>{operationDetails.DESCRIPTION}</Text>
        </View> */}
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
          <Text style={styles.textTitle}>{t('Department')}:</Text>
          <Text style={styles.textValue}>{operationDetails.DEPARTMENT_CODE}</Text>
        </View>
        <View style={{ alignSelf: 'flex-end' }}>
          <OperationModal  Data ={operationDetails}/>
        </View>


        <View style={{ flexDirection: 'row', gap: 10 }}>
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
        {/* <View style={styles.bottomView}>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={{}}
          >
             <Icon
                name="circle-with-plus"     
                size={30}
                color={Colors.BlueLagoon}
              />
            <Text style={styles.bottomText}>
              {t("Add")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={{}}
          >
            <Icon
              name="page-add"
              size={30}
              color="#008AA9"
            />
            <Text style={styles.bottomText}>
              {t("Create Work Order")}
            </Text>
          </TouchableOpacity>
        </View> */}
      </View>

      <View
        style={{
          flexDirection: 'row',
          bottom: -hp(57),
          backgroundColor: '#FFFFFF',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <TouchableOpacity style={{ alignItems: 'center' }} onPress={()=>handleAddOperation(operationDetails)}>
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
          onPress={ ()=>handleAddMaterial(operationDetails)}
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

        <TouchableOpacity
          onPress={toggleModal}
          style={{ alignItems: 'center' }}
          title="Close">
          <Icon name="clock" size={30} color={Colors.BlueLagoon} />
          <Text
            style={{
              color: 'black',
              fontSize: fontScale(14),
              textAlign: 'center',
            }}>
            {t('Clock-in')}
          </Text>
        </TouchableOpacity>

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
