import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import SeparateAttachmentIcon from '../../components/SeparateAttachmentIcon';
import SeparateEditIcon from '../../components/SeparateEditIcon';
import {fontScale, hp} from '../../constants/Styles';


const OperationResult = ({navigation,route}) => {
  const {t, i18n} = useTranslation();
  //const WorkOrderDetails = route.params.data;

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
    // Update the time every second
    const intervalId = setInterval(() => {
      getCurrentTime();
    }, 1000);

    // Cleanup the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);
  const GoToAddMaterial = () => {
    navigation.navigate('Work Order Add Material');
    console.log('goes');
  };
  const closeModal = () => {
    setModalVisible(false);
  };
  const EditIconClick = () => {
    console.log('I am clicked Edit Icon');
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
      console.log('doc', doc, doc[0].name);
      setDocName(doc[0].name);
    } catch (err) {
      if (DocumentPicker.isCancel(err))
        console.log('User cancelled the upload', err);
      else console.log(err);
    }
  };

  return (
    <View style={styles.container}>
    <View>
    <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}</Text>
          <Text style={styles.textValue}>WorkOrder</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Number')}</Text>
          <Text style={styles.textValue}>WorkOrder</Text>
        </View>
        <View style={{alignSelf: 'flex-end'}}>
        <TouchableOpacity onPress={EditIconClick}>
          <SeparateEditIcon />
        </TouchableOpacity>
      </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department')}</Text>
          <Text style={styles.textValue}>WorkOrder</Text>
        </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}</Text>
          <Text style={styles.textValue}>WorkOrder</Text>
        </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Scheduled Start Date')}</Text>
          <Text style={styles.textValue}>WorkOrder</Text>
        </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Status')}</Text>
          <Text style={styles.textValue}>WorkOrder</Text>
        </View>

     

      <View style={styles.textContainer}>
        <Text style={styles.textTitle}> {t('Department')}</Text>
        <Text style={styles.textValue}>WorkOrderDetails</Text>
      </View>
P
    

      <View style={{flexDirection: 'row', gap: 10}}>
        <TouchableOpacity onPress={selectDoc}>
          <SeparateAttachmentIcon />
        </TouchableOpacity>
        <View style={{marginTop: hp(5.5)}}>
          <Text
            style={{fontSize: fontScale(10), color: '#008AA9', flexShrink: 1}}>
            {docName}
          </Text>
        </View>
      </View>
    </View>

      {/* <View
        style={{
          flexDirection: 'row',
          marginBottom: 5,
          backgroundColor: '#FFFFFF',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}>
        <TouchableOpacity style={{alignItems: 'center'}}>
          <AntDesign name="pluscircle" size={30} />
          <Text
            style={{
              color: 'black',
              fontSize: fontScale(14),
              textAlign: 'center',
            }}>
            {t('Add')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={GoToAddMaterial}
          style={{alignItems: 'center'}}>
          <Icon name="archive" size={30} color="#008AA9" />
          <Text
            style={{
              color: 'black',
              fontSize: fontScale(14),
              textAlign: 'center',
            }}>
            {t('Materials')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={toggleModal}
          style={{alignItems: 'center'}}
          title="Close">
          <Icon name="clock" size={30} color="#008AA9" />
          <Text
            style={{
              color: 'black',
              fontSize: fontScale(14),
              textAlign: 'center',
            }}>
            {t('Clock-in')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={{alignItems: 'center'}}>
          <Icon name="layers" size={30} color="#008AA9" />
          <Text
            style={{
              color: 'black',
              fontSize: fontScale(14),
              textAlign: 'center',
            }}>
            {t('Completion')}
          </Text>
        </TouchableOpacity>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  textContainer: {flexDirection: 'row', flexGrow: 1, marginVertical: 3},
  textTitle: {fontSize: fontScale(12), color: '#000000', width: '45%'},
  textValue: {fontSize: fontScale(12), color: '#000000', width: '55%'},
});

export default OperationResult;
