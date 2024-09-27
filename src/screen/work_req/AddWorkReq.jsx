import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import CommonButton from '../../components/CommonButton';
import { useTranslation } from 'react-i18next';
import { hp, wp } from '../../constants/Styles';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { getOrgId, getUserCredentials, storeUserCredentials } from '../../StoreData/Storage';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateAndTime from '../../components/DateAndTime';
import axios from 'axios';

const AddWorkReq = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [requestNumber, setRequestNumber] = useState('');
  const [requester, setRequester] = useState('');
  const [email, setEmail] = useState('');
  const [preferredTimeToWork, setPreferredTimeToWork] = useState('');
  const [telMobile, setTelMobile] = useState('');
  const [requestFor, setRequestFor] = useState('');
  const [department, setDepartment] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [room, setRoom] = useState('');
  const [patientOccupancy, setPatientOccupancy] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [description, setDescription] = useState('');
  const [workRequestTypeFAC, setWorkRequestTypeFAC] = useState('');
  const [assignedDepartment, setAssignedDepartment] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');
  const [requestStartDate, setRequestStartDate] = useState('');
  const [requestCompletionDate, setRequestCompletionDate] = useState('');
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
      }
      else { setOrgId(''); }
    };
    getOrgID();
  }, []);

  const handleRequestNumber = (value) => {
    setRequestNumber(value);
  };
  const handleRequester = (value) => {
    setRequester(value);
  };
  const handleEmail = (value) => {
    setEmail(value);
  };
  const handlePreferredTimeToWork = (value) => {
    setPreferredTimeToWork(value);
  };
  const handleTelMobile = (value) => {
    setTelMobile(value);
  };
  const handleRequestFor = (option) => {
    setIsDropdownOpen(false);
    setRequestFor(option);
  };
  const handleDepartment = (value) => {
    setDepartment(value);
  };
  const handleBuilding = (value) => {
    setBuilding(value);
  };
  const handleFloor = (value) => {
    setFloor(value);
  };
  const handleRoom = (value) => {
    setRoom(value);
  }
  const handlePatientOccupancy = (value) => {
    setPatientOccupancy(value);
  };
  const handleAssetNumber = (option) => {
    setIsDropdownOpen(false);
    setAssetNumber(option.INSTANCE_NUMBER);
  };
  const handleDescription = (value) => {
    setDescription(value);
  };
  const handleWorkRequestTypeFAC = (value) => {
    setWorkRequestTypeFAC(value);
  };
  const handleAssignedDepartment = (option) => {
    setAssignedDepartment(option.DEPARTMENT_CODE);

  };
  const handlePriority = (option) => {
    setIsDropdownOpen(false);
    setPriority(option.MEANING);
    //setPriorityID(option.LOOKUP_CODE);
  };
  const handleStatus = (value) => {
    setStatus(value);
  };
  const handleRequestStartDate = (value) => {
    setRequestStartDate(value);
  };
  const handleRequestCompletionDate = (value) => {
    setRequestCompletionDate(value);
  };
  const handleCreate = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    await storeUserCredentials(credentials.username, credentials.password);
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      "XX_CREATE_WO_Input": {
        "InputParameters": {

        }
      }
    }
    try {
      const response = await axios.post(`${baseURL}/workReq/create_work_request/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      setIsloading(false);
      if (response.status === 200)
        ToastSuccess(t('Success'), t('Work Request Created'));
      else
        ToastError(t('Error'));
    }
    catch (error) {
      setIsloading(false);
      ToastError(error.toString());
    }
  };
  const handleCancel = () => {
    navigation.goBack()
  };
  const GoToPage = (page) => {
    setCurrentPage(page);
  };
  const RenderPageContent = page => {
    switch (page) {
      case 1:
      // return (
      //   <ScrollView style={{
      //     marginBottom: hp(6),
      //   }}
      //     showsVerticalScrollIndicator={false}
      //   >
      //     <TextInputField
      //       value={requestNumber}
      //       label={t("Request Number")}
      //       onChangeText={handleRequestNumber}
      //     />
      //     <TextInputField
      //       value={requester}
      //       label={t("Requester")}
      //       onChangeText={handleRequester}
      //     />
      //     <TextInputField
      //       value={email}
      //       label={t("Email")}
      //       onChangeText={handleEmail}
      //     />
      //     <TextInputField
      //       value={preferredTimeToWork}
      //       label={t("Preferred Time to Work")}
      //       onChangeText={handlePreferredTimeToWork}
      //     />
      //     <TextInputField
      //       value={telMobile}
      //       label={t("Tel(EXT)/Mobile")}
      //       onChangeText={handleTelMobile}
      //     />
      //     <SelectBox
      //       value={requestFor}
      //       label={t("Request For")}
      //       onSelect={handleRequestFor}
      //       endPoint={""}
      //       responseKey={""}
      //     />
      //     <TextInputField
      //       value={department}
      //       label={t("Department")}
      //       onChangeText={handleDepartment}
      //     />
      //     <TextInputField
      //       value={building}
      //       label={t("Building")}
      //       onChangeText={handleBuilding}
      //     />
      //     <TextInputField
      //       value={floor}
      //       label={t("Floor")}
      //       onChangeText={handleFloor}
      //     />
      //     <TextInputField
      //       value={room}
      //       label={t("Room")}
      //       onChangeText={handleRoom}
      //     />
      //   </ScrollView>
      // );
      case 2:
      // return (
      //   <ScrollView style={{
      //     marginBottom: hp(6),
      //   }}
      //     showsVerticalScrollIndicator={false}
      //   >
      //     <TextInputField
      //       value={patientOccupancy}
      //       label={t("Patient Occupancy")}
      //       onChangeText={handlePatientOccupancy}
      //     />
      //     <SelectBox
      //       value={assetNumber}
      //       label={t('Asset Number')}
      //       onSelect={handleAssetNumber}
      //       endPoint={'/workReq/asset_number/'}
      //       responseKey={'ASSET_NUMBER'}
      //       OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
      //     />
      //     <TextInputField
      //       value={description}
      //       label={t("Description")}
      //       onChangeText={handleDescription}
      //     />
      //     <TextInputField
      //       value={workRequestTypeFAC}
      //       label={t("Work Request Type FAC")}
      //       onChangeText={handleWorkRequestTypeFAC}
      //     />
      //     <SelectBox
      //       value={assignedDepartment}
      //       label={t('Assigned Department')}
      //       onSelect={handleAssignedDepartment}
      //       endPoint={'/workReq/assigned_dep/'}
      //       responseKey={'ASSIGNED_DEP'}
      //       OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
      //     />
      //     <SelectBox
      //       value={priority}
      //       label={t('Priority')}
      //       onSelect={handlePriority}
      //       endPoint={'/workReq/list_of_priority/'}
      //       responseKey={'LIST_OF_PRIORITY'}
      //     />
      //     <TextInputField
      //       value={status}
      //       label={t("Status")}
      //       onChangeText={handleStatus}
      //     />
      //   </ScrollView>
      // );
      case 3:
        return (
          <ScrollView style={{
            marginBottom: hp(6),
          }}
            showsVerticalScrollIndicator={false}
          >
            <TextInputField
              value={requestStartDate}
              label={t('Request By Start Date')}
              onChangeText={handleRequestStartDate}
            />
            <TextInputField
              value={requestCompletionDate}
              label={t('Request By Completion Date')}
              onChangeText={handleRequestCompletionDate}
            />
            <TextInputField
              value={description}
              label={t('Description')}
              onChangeText={handleDescription}
            />
            <View
              style={{
                flexDirection: 'row',
                marginBottom: 20,
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>

              <CommonButton onPress={handleCreate} label={t('Create')} btnField="isNotCancelBtn" />
              <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancel} />
            </View>

          </ScrollView>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <ScrollView style={{
        //  marginBottom: hp(6),
      }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!isDropdownOpen}
      >
        <TextInputField
          value={requestNumber}
          label={t("Request Number")}
          onChangeText={handleRequestNumber}
        />
        <TextInputField
          value={requester}
          label={t("Requester")}
          onChangeText={handleRequester}
        />
        <TextInputField
          value={email}
          label={t("Email")}
          onChangeText={handleEmail}
        />
        <TextInputField
          value={preferredTimeToWork}
          label={t("Preferred Time to Work")}
          Required={'Required'}
          onChangeText={handlePreferredTimeToWork}
        />
        <TextInputField
          value={telMobile}
          label={t("Tel(EXT)/Mobile")}
          Required={'Required'}
          onChangeText={handleTelMobile}
        />
        <SelectBox
          value={requestFor}
          label={t("Request For")}
          onSelect={handleRequestFor}
          endPoint={""}
          responseKey={""}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={department}
          label={t("Department")}
          onChangeText={handleDepartment}
        />
        <TextInputField
          value={building}
          label={t("Building")}
          onChangeText={handleBuilding}
        />
        <TextInputField
          value={floor}
          label={t("Floor")}
          onChangeText={handleFloor}
        />
        <TextInputField
          value={room}
          label={t("Room")}
          onChangeText={handleRoom}
        />
        <TextInputField
          value={patientOccupancy}
          label={t("Patient Occupancy")}
          onChangeText={handlePatientOccupancy}
        />
        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          Required={true}
          onSelect={handleAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={description}
          label={t("Description")}
          onChangeText={handleDescription}
        />
        <TextInputField
          value={workRequestTypeFAC}
          label={t("Work Request Type FAC")}
          onChangeText={handleWorkRequestTypeFAC}
        />
        <SelectBox
          value={assignedDepartment}
          label={t('Assigned Department')}
          Required={true}
          onSelect={handleAssignedDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={priority}
          label={t('Priority')}
          Required={true}
          onSelect={handlePriority}
          endPoint={'/workReq/list_of_priority/'}
          responseKey={'LIST_OF_PRIORITY'}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={status}
          label={t("Status")}
          onChangeText={handleStatus}
        />
        <DateAndTime
          label={t('Request By Start Date')}
          Required={'Required'}
          onSelect={handleRequestStartDate}
        ///defaultValue = {completionDate}
        />
        <DateAndTime
          label={t('Request By Completion Date')}
          Required={'Required'}
          onSelect={handleRequestCompletionDate}
        //  defaultValue = {completionDate}
        />
        <TextInputField
          value={description}
          label={t('Description')}
          Required={'Required'}
          onChangeText={handleDescription}
        />
        <View
          style={{
            flexDirection: 'row',
            marginBottom: hp(3),
            justifyContent: 'space-around',
            alignItems: 'center',
          }}>

          <CommonButton onPress={handleCreate} label={t('Create')} btnField="isNotCancelBtn" />
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
        </View>
      </ScrollView>
      {/* {RenderPageContent(currentPage)} */}
      {/* <View style={styles.bottomView}>
        {currentPage === 1 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage + 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-end', }]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-right" : "keyboard-arrow-left"} size={30} color="white" />
          </TouchableOpacity>
        )}
        {currentPage === 2 && (
          <View style={{
            flexDirection: 'row',
            marginHorizontal: hp(3),
            justifyContent: 'space-between', gap: 200
          }}>
            <TouchableOpacity
              onPress={() => GoToPage(currentPage - 1)}
              style={[styles.arrowContainer, { alignSelf: 'flex-start', }]}>
              <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-left" : "keyboard-arrow-right"} size={30} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => GoToPage(currentPage + 1)}
              style={[styles.arrowContainer, { alignSelf: 'flex-end', }]}>
              <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-right" : "keyboard-arrow-left"} size={30} color="white" />
            </TouchableOpacity>
          </View>
        )
        }


        {currentPage === 3 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage - 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-start', }]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-left" : 'keyboard-arrow-right'} size={30} color="white" />
          </TouchableOpacity>
        )}
      </View> */}
    </View>
  )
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
    }
  },
  arrowContainer: {
    backgroundColor: Colors.BlueLagoon,
    height: hp(6),
    width: hp(6),
    borderRadius: hp(6 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  }

});

export default AddWorkReq;
