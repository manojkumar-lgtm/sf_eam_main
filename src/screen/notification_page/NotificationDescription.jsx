import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import Colors from '../../constants/Colors';
import {Card, RadioButton} from 'react-native-paper';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import {fontScale, hp, wp} from '../../constants/Styles';
import TextInputField from '../../components/TextInputField';

const NotificationDescription = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const [value, setValue] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        {/* Work Order */}
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}</Text>
          <Text style={styles.textValue}>{t('501891')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}</Text>
          <Text style={styles.textValue}>
            {t('The CTG is not working and the screen is not functioning')}
          </Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('From')}</Text>
          <Text style={styles.textValue}>{t('Abduljabar Ansari')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Date')}</Text>
          <Text style={styles.textValue}>{t('17-Oct-2023 15:18:05')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('ID')}</Text>
          <Text style={styles.textValue}>{t('Note')}</Text>
        </View>

        <TextInputField
          label={t('Note')}
          numberOfLines={5}
          multiline={true}
          textInputStyle={{
            maxHeight: hp(14),
            height: hp(14),
            
          }}
          onChangeText={value => console.log(value)}
        />
      </View>

      <Modal
        animationType="fade"
        visible={modalVisible}
        backdropColor={'white'}
        transparent={true}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.25)',
          }}>
          <View style={styles.modalView}>
            {/* <View style={{marginLeft: 10, flexDirection: 'column'}}> */}
            <SelectBox label={t('Assignee')} />
            <SelectBox label={t('Assignee 2')} />
            {/* </View> */}

            <View style={{marginTop: 20, marginLeft: 4}}>
              <RadioButton.Group
                onValueChange={newValue => setValue(newValue)}
                value={value}>
                <View style={{flexDirection: 'row', gap: 5}}>
                  <RadioButton value="first" color="#008AA9" />
                  <Text style={{color: '#000000', fontSize: 16, marginTop: 5}}>
                    {t('Delegate your response')}
                  </Text>
                </View>
                <View style={{flexDirection: 'row', gap: 5}}>
                  <RadioButton value="second" color="#008AA9" />
                  <Text style={{color: '#000000', fontSize: 16, marginTop: 5}}>
                    {t('Transfer notification ownership')}
                  </Text>
                </View>
              </RadioButton.Group>
            </View>
            <View style={{marginLeft: 8}}>
              <TextInputField label={t('Comments')} />
            </View>

            <View
              style={{
                flexDirection: 'row',
                marginTop: 30,
                justifyContent: 'space-around',
              }}>
              <CommonButton label={t('Submit')} btnField="isNotCancelBtn" />

              <CommonButton
                label={t('Cancel')}
                btnField="isCancelBtn"
                onPress={() => setModalVisible(!modalVisible)}
              />
            </View>
          </View>
        </View>
      </Modal>
      {modalVisible ? null : (
        <View
          style={{
            position: 'absolute',
            bottom: hp(5),
            left: 15,
            right: 15,
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <CommonButton label={t('Approve')} btnField="isNotCancelBtn" />
            <CommonButton label={t('Reject')} btnField="isNotCancelBtn" />
          </View>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <CommonButton
              label={t('Reassign')}
              btnField="isNotCancelBtn"
              onPress={() => setModalVisible(!modalVisible)}
            />
            <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
          </View>
        </View>
      )}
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
    borderWidth:1,
    borderColor:Colors.BlueLagoon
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
