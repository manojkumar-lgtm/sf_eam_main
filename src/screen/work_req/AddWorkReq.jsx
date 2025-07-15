import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Colors from '../../constants/Colors';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import CommonButton from '../../components/CommonButton';
import {useTranslation} from 'react-i18next';
import {hp} from '../../constants/Styles';
import {
  getOrgId,
  getUserCredentials,
  getUserId,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import {ToastError, ToastSuccess} from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateAndTime from '../../components/DateAndTime';
import axios from 'axios';

const AddWorkReq = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const [preferredTimeToWork, setPreferredTimeToWork] = useState('');
  const [telMobile, setTelMobile] = useState('');
  const [requestFor, setRequestFor] = useState('');
  const [requestForId, setRequestForId] = useState('');
  const [patientOccupancy, setPatientOccupancy] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [assetSerialNumber, setAssetSerialNumber] = useState('');
  const [assetGroup, setAssetGroup] = useState('');
  const [description, setDescription] = useState('');
  const [workRequestTypeFAC, setWorkRequestTypeFAC] = useState('');
  const [workRequestTypeId, setWorkRequestTypeId] = useState('');
  const [assignedDepartment, setAssignedDepartment] = useState('');
  const [assignedDepartmentId, setAssignedDepartmentId] = useState('');
  const [priority, setPriority] = useState('');
  const [priorityID, setPriorityID] = useState('');
  const [requestStartDate, setRequestStartDate] = useState('');
  const [requestCompletionDate, setRequestCompletionDate] = useState('');
  const [defaultDateTime, setDefaultDateTime] = useState('');
  const [tomorrowDateTime, setTomorrowDateTime] = useState('');
  const [orgId, setOrgId] = useState('');
  const [loading, setIsloading] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
    getOrgID();
    setDefaultFields();
  }, []);

  const setDefaultFields = async () => {
    const today = formatDate();
    const tomorrow = tomorrowDate();
      setDefaultDateTime(today);
      setTomorrowDateTime(tomorrow);
      const authCredentials = await getUserCredentials();
      const userId = await getUserId();
      
      setRequestFor(authCredentials.username);
      setRequestForId(userId.userID);
  }

  const formatDate = () => {
    const date = new Date();
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };

  const tomorrowDate = () => {
    let date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };

  const handlePreferredTimeToWork = value => {
    setPreferredTimeToWork(value);
  };

  const handleTelMobile = value => {
    setTelMobile(value);
  };

  const handleRequestFor = option => {
    setIsDropdownOpen(false);
    setRequestFor(option.FULL_NAME);
    setRequestForId(option.USER_ID);
  };

  const handlePatientOccupancy = option => {
    setPatientOccupancy(option.FLEX_VALUE_MEANING);
  };

  const handleAssetNumber = option => {
    setIsDropdownOpen(false);
    setAssetNumber(option.INSTANCE_NUMBER);
    setAssetSerialNumber(option.SERIAL_NUMBER);
    setAssetGroup(option.INVENTORY_ITEM_ID);
  };

  const handleDescription = value => {
    setDescription(value);
  };

  const handleWorkRequestTypeFAC = option => {
    setWorkRequestTypeFAC(option.MEANING);
    setWorkRequestTypeId(option.LOOKUP_CODE);
  };

  const handleAssignedDepartment = option => {
    setAssignedDepartment(option.DEPARTMENT_CODE);
    setAssignedDepartmentId(option.DEPARTMENT_ID);
  };

  const handlePriority = option => {
    setIsDropdownOpen(false);
    setPriority(option.MEANING);
    setPriorityID(option.LOOKUP_CODE);
  };

  const handleRequestStartDate = value => {
    setRequestStartDate(value);
  };
  
  const handleRequestCompletionDate = value => {
    setRequestCompletionDate(value);
  };

  const handleCreate = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const userId = await getUserId();
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const payload = {
      CREATE_WORK_REQUEST_Input: {
        InputParameters: {
          P_ORG_ID: orgId,
          P_USER_ID: userId.userID,
          P_ASSET_NUMBER: assetSerialNumber,
          P_ASSET_GROUP_ID: assetGroup,
          P_WR_PRIORITY_ID: priorityID,
          P_OWNING_DEPT: assignedDepartmentId,
          P_CREATED_FOR: requestForId ? requestForId : userId,
          P_DESCRIPTION: description,
          P_WORK_REQUEST_TYPE_ID: workRequestTypeId,
          P_REQ_START_DATE: requestStartDate
            ? requestStartDate
            : defaultDateTime,
          P_REQ_COMPLETION_DATE: requestCompletionDate
            ? requestCompletionDate
            : tomorrowDateTime,
          P_PHONE_NUM: telMobile,
          P_PREFERRED_TIME: preferredTimeToWork
            ? preferredTimeToWork
            : defaultDateTime,
          P_PATIENT_OCCUPANCY: patientOccupancy,
        },
      },
    };
    // console.log('PAYLOAD ====> ', payload);
    try {
      const response = await axios.post(
        `${baseURL}/workReq/create_work_request/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      if (response.status === 200) {
        const {X_RETURN_STATUS, X_REQUEST_ID} = response.data.OutputParameters;
        console.log('RESPONSE ===>', response);
        if (X_RETURN_STATUS === 'S') {
          const message =
            t('Work Request') +
            ' ' +
            X_REQUEST_ID +
            ' ' +
            t('Created Successfully');
          navigation.goBack();
          ToastSuccess(t('Success'), message);
        } else {
          ToastError(t('Error'));
        }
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        scrollEnabled={!isDropdownOpen}>
        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          Required={true}
          onSelect={handleAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={workRequestTypeFAC}
          label={t('Work Request Type')}
          Required={false}
          onSelect={handleWorkRequestTypeFAC}
          endPoint={'/workReq/work_requesta_type/'}
          responseKey={'WORK_REQUESTA_TYPE'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={assignedDepartment}
          label={t('Assigned Department')}
          Required={true}
          onSelect={handleAssignedDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          isInputValidationRequired={true}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={priority}
          label={t('Priority')}
          Required={true}
          onSelect={handlePriority}
          endPoint={'/workReq/list_of_priority/'}
          responseKey={'LIST_OF_PRIORITY'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <DateAndTime
          label={t('Request By Start Date')}
          Required={'Required'}
          onSelect={handleRequestStartDate}
          defaultValue={defaultDateTime}
        />
        <DateAndTime
          label={t('Request By Completion Date')}
          Required={'Required'}
          onSelect={handleRequestCompletionDate}
          defaultValue={tomorrowDateTime}
        />
        <SelectBox
          value={requestFor}
          label={t('Request For')}
          onSelect={handleRequestFor}
          endPoint={'/workReq/list_of_emp/'}
          responseKey={'LIST_OF_EMP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_EMP_NAME=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={description}
          label={t('Additional Description')}
          Required={'Required'}
          onChangeText={handleDescription}
        />
        <TextInputField
          value={telMobile}
          label={t('Tel(EXT)/Mobile')}
          Required={'Required'}
          onChangeText={handleTelMobile}
        />
        <DateAndTime
          label={t('Preferred Time to Work')}
          Required={'Required'}
          onSelect={handlePreferredTimeToWork}
          defaultValue={defaultDateTime}
        />
        <SelectBox
          value={patientOccupancy}
          label={t('Patient Occupancy')}
          Required={true}
          onSelect={handlePatientOccupancy}
          endPoint={'/workReq/patient_occupancy_type/'}
          responseKey={'PATIENT_OCCUPANCY_TYPE'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />

        <View
          style={{
            flexDirection: 'row',
            marginBottom: hp(3),
            justifyContent: 'space-around',
            alignItems: 'center',
          }}>
          <CommonButton
            onPress={handleCreate}
            label={t('Create')}
            btnField="isNotCancelBtn"
          />
          <CommonButton
            label={t('Cancel')}
            onPress={handleCancel}
            btnField="isCancelBtn"
          />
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
  bottomView: {
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(8),
    shadowColor: 'black',
    alignItems: 'center',
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    shadowOffset: {
      width: -5,
      height: -5,
    },
  },
  arrowContainer: {
    backgroundColor: Colors.BlueLagoon,
    height: hp(6),
    width: hp(6),
    borderRadius: hp(6 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
});

export default AddWorkReq;
