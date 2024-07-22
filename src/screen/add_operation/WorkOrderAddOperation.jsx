import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';

const WorkOrderAddOperation = ({navigation}) => {
    const {t, i18n} = useTranslation();
    useEffect(() => {
        navigation.setOptions({
          headerTitle: t('Operation'),
        });
      });
  return (

   <View style={styles.container}>
     <ScrollView
    showsVerticalScrollIndicator={false}
    >
       <TextInputField label={t('Operation')} />
            <TextInputField label={t('Description')} />
            <SelectBox label={t('Department')} />
            <TextInputField label={t('Resource Sequence')} />
            <SelectBox label={t('Resource')} />
            <TextInputField label={t('No of Hours')} />
            <TextInputField label={t('Number of Employee')} />

            <SelectBox label={t('Person or Equipment')} />
            <TextInputField label={t('Start Time')} />
            <TextInputField label={t('End Time')} />
            <TextInputField label={t('Duration')} />
            <TextInputField label={t('Long Description')} />

            <View style={{flexDirection: 'row', marginBottom: 20,justifyContent:'space-between'}}>
                <CommonButton label={t('Add')} btnField="isNotCancelBtn" />
              <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
            </View>
    </ScrollView>
   </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        padding:20,
    }
})

export default WorkOrderAddOperation