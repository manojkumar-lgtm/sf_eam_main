import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect, act} from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import Icon from 'react-native-vector-icons/AntDesign';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getUserId,
  getOrgId,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import {ToastError, ToastSuccess} from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import {hp} from '../../constants/Styles';

const WorkOrderCompletion = ({navigation, route}) => {
  console.log('Order Completion route', route.params.data);
  const {t, i18n} = useTranslation();
  const [actualStartDateTime, setActualStartDateTime] = useState('');
  const [actualDuration, setActualDuration] = useState('');
  const [actualEndDateTime, setActualEndDateTime] = useState('');
  const [actualDurationLimit, setActualDurationLimit] = useState('');
  const [contextValue, setContextValue] = useState('');
  const [satisfactionComments, setSatisfactionComments] = useState('');
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [fromWorkOrders, setFromWorkOrders] = useState('');
  const [entityId, setEntityId] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // const orgId = route.params.data.ORGANIZATION_ID;
  //const entityId = route.params.data.WIP_ENTITY_ID;

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID[0]);
      } else {
        setOrgId('');
      }
    };
    const workOrdersRoute = route.params.data;
    if (workOrdersRoute) {
      setFromWorkOrders(workOrdersRoute);
      setEntityId(workOrdersRoute.WIP_ENTITY_ID);
      setActualDuration(
        parseFloat(workOrdersRoute.DURATION_IN_HOURS).toFixed(3),
      );
      console.log('duration find', actualDuration);
      // setActualDurationLimit(durationLimit);
    }

    getOrgID();
  }, []);

  const formatDate = date => {
    const dateFormat = new Date(date);
    return dateFormat.toLocaleString('sv-SE').replace('T', ' ');
  };
  const startDate = formatDate(
    formatDate(
      fromWorkOrders.START_DATE
        ? fromWorkOrders.START_DATE
        : fromWorkOrders.SCHEDULED_START_DATE,
    ),
  );
  const completionDate = formatDate(
    fromWorkOrders.COMPLETION_DATE
      ? fromWorkOrders.COMPLETION_DATE
      : fromWorkOrders.SCHEDULED_COMPLETION_DATE,
  );

  const handleActualStartDateTime = date => {
    setActualStartDateTime(date);
  };
  const handleActualDuration = value => {
    setActualDuration(value);
  };
  const handleActualEndDateTime = date => {
    setActualEndDateTime(date);
  };
  const handleContextValue = option => {
    setIsDropdownOpen(false);
    setContextValue(option.PRC_CONTEXT_CODE);
  };
  const handleSatisfactionComments = value => {
    setSatisfactionComments(value);
  };
  const handleSubmit = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const userId = await getUserId();
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const payload = {
      XX_COMPLET_WO_Input: {
        InputParameters: {
          P_USER_ID: userId.userID,
          P_WIP_ENTITY_ID: entityId,
          P_CONTEXT_VALUE: contextValue,
          P_COMMENTS: satisfactionComments,
          P_ORGANIZATION_ID: orgId,
          P_ACTUAL_START_DATE: startDate,
          P_ACTUAL_END_DATE: completionDate,
          P_ACTUAL_DURATION: actualDuration,
        },
      },
    };

    console.log(
      'PAYLOAD ===> ',
      payload,
      `${baseURL}/woCompleted/xx_complet_wo/`,
    );
    try {
      const response = await axios.post(
        `${baseURL}/woCompleted/xx_complet_wo/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      console.log('completion response', response.data);
      if (response.status === 200) {
        ToastSuccess(t('Success'), t('Completion Submitted'));
        navigation.goBack();
      } else {
        ToastError(t('Error'));
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };
  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View scrollEnabled={!isDropdownOpen}>
        <DateAndTime
          label={t('Actual Start Date and Time')}
          Required={'Required'}
          onSelect={handleActualStartDateTime}
          defaultValue={startDate}
        />
        <TextInputField
          value={actualDuration}
          label={t('Actual Duration')}
          Required={'Required'}
          onChangeText={handleActualDuration}
          //isRequired ="Required"
        />
        <DateAndTime
          label={t('Actual End Date and Time')}
          onSelect={handleActualEndDateTime}
          defaultValue={completionDate}
        />

        <SelectBox
          value={contextValue}
          label={t('Context Value')}
          onSelect={handleContextValue}
          endPoint={'/woCompleted/list_of_context_value/'}
          responseKey={'LIST_OF_CONTEXT_VALUE'}
          OrgId={'?P_CONTEXT_CODE='}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={satisfactionComments}
          label={t('Satisfaction/Comments')}
          numberOfLines={5}
          multiline={false}
          textInputStyle={{
            maxHeight: hp(14),
            height: hp(14),
          }}
          onChangeText={handleSatisfactionComments}
          //isRequired ="Required"
        />
      </View>

      <View
        style={{
          flexDirection: 'row',
          marginBottom: 20,
          justifyContent: 'space-around',
        }}>
        <CommonButton
          label={t('Submit')}
          btnField="isNotCancelBtn"
          onPress={handleSubmit}
        />
        <CommonButton
          label={t('Cancel')}
          btnField="isCancelBtn"
          onPress={handleCancel}
        />
      </View>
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

export default WorkOrderCompletion;
