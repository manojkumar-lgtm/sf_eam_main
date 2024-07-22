import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useTranslation } from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import DateAndTime from '../../components/DateAndTime';
import CommonButton from '../../components/CommonButton';
import { hp } from '../../constants/Styles';

const OperationSearchWorkOrder = ({navigation}) => {
    const {t, i18n} = useTranslation();
    const OperationWorkOrderResult = () => {
      navigation.navigate('Operation Order Result');
    };
  return (
       <View style={{backgroundColor: '#FFFFFF', flex: 1}}>
      {/* <ScrollView style={{backgroundColor: '#FFFFFF', flex: 1}}> */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            flex: 1,
            paddingLeft: 20,
            paddingRight: 20,
            marginTop: 15,
          }}>
          <TextInputField label={t('Work Order')} />
        
          <SelectBox label={t('Asset Number')} />
          <SelectBox label={t('Include Asset Children')} />
          <DateAndTime label={t('Start Date From')} />
          <DateAndTime label={t('To')} />
          <SelectBox label={t('Include Route Work Order')} />
          <SelectBox label={t('Department')} />
          <SelectBox label={t('Status')} />
        

          <View style={{flexDirection: 'row', marginVertical: hp(3),justifyContent:'space-between'}}>
              <CommonButton label={t('Search')} btnField="isNotCancelBtn"onPress={OperationWorkOrderResult} />
            <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
          </View>
        </View>
      {/* </ScrollView> */}
    </View>
  )
}

export default OperationSearchWorkOrder