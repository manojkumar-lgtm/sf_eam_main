import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import Icon from 'react-native-vector-icons/AntDesign';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials,  getUserId,getOrgId } from '../../StoreData/Storage';
import { ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import { hp } from '../../constants/Styles';
const WorkOrderCompletion = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [actualStartDateTime, setActualStartDateTime] = useState('');
  const [actualDuration, setActualDuration] = useState('');
  const [actualEndDateTime, setActualEndDateTime] = useState('');
  const [contextValue, setContextValue] = useState('');
  const [satisfactionComments, setSatisfactionComments] = useState('');
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId]   = useState('');

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      const orgIDString = JSON.parse(orgIDData.orgID);
      const orgID = orgIDString.map(org => org.ORG_ID);
      if (orgIDData) {
        setOrgId(orgID);
      }
    };
    getOrgID();
  }, []);

  const handleActualStartDateTime = (date) => {
    setActualStartDateTime(date);
  };
  const handleActualDuration = (value) => {
    setActualDuration(value);
  };
  const handleActualEndDateTime = (date) => {
    setActualEndDateTime(date);
  };
  const handleContextValue = (option) => {
    setContextValue(option.PRC_CONTEXT_CODE);
  };
  const handleSatisfactionComments = (value) => {
    setSatisfactionComments(value)
  };
  const handleSubmit = async () => {
    setIsloading(true);
    // api integrate
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const userId = await getUserId();
    console.log('userId',userId)
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      "XX_COMPLET_WO_Input": {
        "InputParameters": {
          "P_USER_ID": userId.userID,
          "P_WIP_ENTITY_ID": 601965,
          "P_CONTEXT_VALUE": contextValue,
          "P_COMMENTS": satisfactionComments,
          "P_ORGANIZATION_ID": orgId,
          "P_ACTUAL_START_DATE": actualStartDateTime,
          "P_ACTUAL_END_DATE": actualEndDateTime,
          "P_ACTUAL_DURATION": actualDuration
        }
      }
    }
    console.log("Payload ===******> ", payload, `${baseURL}/woCompleted/xx_complet_wo/`);
    try {
      console.log("Inside Try ===> ");
      const response = await axios.post(`${baseURL}woCompleted/xx_complet_wo/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      console.log(' Wo Completion response =====>', response, response.data);
      if (response.status === 200) {
        const { X_ERR_MESG } = response.data.OutputParameters;
        if (X_ERR_MESG)
          ToastError("Error", X_ERR_MESG);
      }
      setIsloading(false);
    } catch (error) {
      setIsloading(false);
      ToastError("Error", error);
    }
  };


  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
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
        OrgId={"?P_CONTEXT_CODE="}
      // isRequired="Required"
      />
      <TextInputField
        value={satisfactionComments}
        label={t('Satisfaction/Comments')}
        numberOfLines={5}
        multiline={true}
        textInputStyle={{
          maxHeight: hp(14),
          height: hp(14),
        }}
        onChangeText={handleSatisfactionComments}
      //isRequired ="Required"
      />

      <View style={{ flexDirection: 'row', marginBottom: 20, justifyContent: 'space-between' }}>
        <CommonButton label={t('Submit')} btnField="isNotCancelBtn" onPress={handleSubmit} />
        <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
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
});

export default WorkOrderCompletion;
