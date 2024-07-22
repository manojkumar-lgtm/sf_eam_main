import {View, Text, StyleSheet, ScrollView} from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';

const AddWorkReq = ({navigation}) => {
  const {t, i18n} = useTranslation();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
      <TextInputField label={t('Request Number')} />
      <TextInputField label={t('Requester')} />
      <TextInputField label={t('Email')} />
      <TextInputField
        label={t('Preferred Time to Work')}
        isRequired="Required"
      />
      <TextInputField label={t('Tel(EXT)/Mobile')} isRequired="Required" />
      <SelectBox label={t('Request For')} />
      <TextInputField label={t('Department')} />
      <TextInputField label={t('Building')} />

      <TextInputField label={t('Floor')} />
      <TextInputField label={t('Room')} />
      <TextInputField label={t('Patient Occupancy')} />
      <SelectBox label={t('Asset Number')} isRequired="Required" />
      <TextInputField label={t('Description')} />
      <TextInputField label={t('Work Request Type FAC')} />
      <SelectBox label={t('Assigned Department')} isRequired="Required" />
      <SelectBox label={t('Priority')} isRequired="Required" />

      <TextInputField label={t('Status')} />
      <TextInputField
        label={t('Request By Start Date')}
        isRequired="Required"
      />
      <TextInputField
        label={t('Request By Completion Date')}
        isRequired="Required"
      />
      <TextInputField label={t('Description')} isRequired="Required" />
      <View
        style={{
          flexDirection: 'row',
          marginBottom: 20,
          justifyContent: 'space-around',
        }}>
        <CommonButton label={t('Create')} btnField="isNotCancelBtn" />
        <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
      </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
});

export default AddWorkReq;
