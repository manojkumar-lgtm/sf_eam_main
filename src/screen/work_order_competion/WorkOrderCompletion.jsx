import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import Icon from 'react-native-vector-icons/AntDesign';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
const WorkOrderCompletion = ({navigation}) => {
const {t, i18n} = useTranslation();
const [actualStartDateTime, setActualStartDateTime] = useState('');
const [actualDuration, setActualDuration]  = useState('');
const [actualEndDateTime, setActualEndDateTime]  = useState('');
const [contextValue, setContextValue]  = useState('');
const [satisfactionComments, setSatisfactionComments]  = useState('');

  const handleActualStartDateTime =(date)=>{
    setActualStartDateTime(date);
  };
  const handleActualDuration =(value)=>{
    setActualDuration(value);
  };
  const handleActualEndDateTime =(date)=>{
    setActualEndDateTime(date);
  };
  const handleContextValue =(value)=>{
      setContextValue(value)
  };
  const handleSatisfactionComments =(value)=>{
       setSatisfactionComments(value)
  };
  const handleSubmit = ()=>{

  };


  return (
    <View style={styles.container}>
             <DateAndTime
              label={t("Actual Start Date and Time")}
              onSelect={handleActualStartDateTime}
             />
               <TextInputField
              value={actualDuration}
              label={t('Actual Duration')}
              onChangeText={handleActualDuration}
              //isRequired ="Required"
            />
            <DateAndTime
              label={t("Actual End Date and Time")}
              onSelect={handleActualEndDateTime}
             />
             
           <SelectBox
              value={contextValue}
              label={t('Context Value')}
              onSelect={handleContextValue}
              endPoint={'/woCompleted/list_of_context_value/'}
              responseKey={'LIST_OF_CONTEXT_VALUE'}
              OrgId = {"?P_CONTEXT_CODE="}
              // isRequired="Required"
            />
              <TextInputField
              value={satisfactionComments}
              label={t('Satisfaction/Comments')}
              onChangeText={handleSatisfactionComments}
              //isRequired ="Required"
            />

    <View style={{flexDirection: 'row', marginBottom: 20,justifyContent:'space-between'}}>
                <CommonButton label={t('Submit')} btnField="isNotCancelBtn" onPress={handleSubmit} />
              <CommonButton label={t('Cancel')} btnField="isCancelBtn"  />
              </View>

    </View>
  
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding:20
  },
});

export default WorkOrderCompletion;
