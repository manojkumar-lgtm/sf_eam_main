import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import CommonButton from '../../components/CommonButton';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import DateAndTime from '../../components/DateAndTime';
import Colors from '../../constants/Colors';
import { fontScale, hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId, getUserId,getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError, ToastSuccess } from '../../utils/Utils';

const WorkOrderAddOperation = ({ navigation, route }) => {
  console.log('route add operation', route);
  const [docName, setDocName] = useState('');
  const { t, i18n } = useTranslation();
  const [operation, setOperation] = useState('');
  const [description, setDescription] = useState('');
  const [department, setDepartment] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [resourceSequence, setResourceSequence] = useState('');
  const [resource, setResource] = useState('');
  const [resourceId, setResourceId] = useState('');
  const [numberOfHours, setNumberOfHours] = useState('');
  const [numberOfEmployee, setNumberOfEmployee] = useState('');
  const [personOrEquipment, setPersonOrEquipment] = useState('');
  const [employeeNumber, setEmployeeNumber] = useState('')
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [duration, setDuration] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [orgId, setOrgId] = useState('');
  const [userId, setUserId] = useState('');
  const [loading, setIsloading] = useState(false);
  const [entityId, setEntityId] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
 const [fromOperationDetails, setFromOperationDetails] = useState('');
 const [height, setHeight] = useState(60);
 const [initialDateTime, setInitialDateTime] = useState('');

  useEffect(() => {
    navigation.setOptions({
      headerTitle: t('Operation'),
    });
  });
 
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

    const getUserID = async () => {
      const userIdData = await getUserId();
      if (userIdData) {
        const getUserID = userIdData.userID;
        setUserId(getUserID);
      } else {
        setUserId('');
      }
    };
   
     if(route.params.from !== 'OPERATION_DETAILS'){  
      const getEntityId = route.params.data.WIP_ENTITY_ID;
      const operationResult = route.params.data;  
     if(operationResult)
     { setFromOperationDetails(operationResult)
       setOperation(operationResult.OPERATION_NUMBER);
       setDescription(operationResult.OP_DESC);
       setDepartment(operationResult.DEPARTMENT_CODE);
       setDepartmentId(operationResult.DEPARTMENT_ID);
       setResourceSequence(operationResult.RESOURCE_SEQ_NUM);
       setResource(operationResult.RESOURCE_CODE);
       setResourceId(operationResult.RESOURCE_ID);
       setEntityId(operationResult.WIP_ENTITY_ID);
       setDuration(operationResult.DURATION_HOURS);
      // setLongDescription(operationResult.LONG_DESCRIPTION)
       const formattedDate = formatDate();
       setInitialDateTime(formattedDate); 
      //  setStartTime(formatDate(operationResult.SCHEDULED_START_DATE));
      //  setEndTime(formatDate(operationResult.SCHEDULED_COMPLETION_DATE));
      // console.log('format Date',operationResult.SCHEDULED_START_DATE,startTime,formatDate())

     }
    if (getEntityId) { setEntityId(getEntityId) }
    }else{
      const formattedDate = formatDate();
      setInitialDateTime(formattedDate); 
      }
  
    getOrgID();
    getUserID();
  }, []);

  const handleOperation = (operation) => {
    setOperation(operation);
  };
  const handleDescription = (value) => {
    setDescription(value);
  };
  const handleDepartment = (option) => {
    setIsDropdownOpen(false);
    setDepartment(option.DEPARTMENT_CODE);
    setDepartmentId(option.DEPARTMENT_ID);
  };
  const handleResourceSequence = (value) => {
    setResourceSequence(value);
  };
  const handleResource = (option) => {
    setIsDropdownOpen(false);
    setResource(option.RESOURCE_CODE);
    setResourceId(option.RESOURCE_ID);
  };
  const handleNumberOfHours = (value) => {
    setNumberOfHours(value);
  };
  const handleNumberOfEmployee = (value) => {
    setNumberOfEmployee(value);

  };
  const handlePersonOrEquipment = (option) => {
    setIsDropdownOpen(false);
    setPersonOrEquipment(option.FULL_NAME);
    setEmployeeNumber(option.PERSON_ID);

  };
  const handleStartTime = (time) => {
    setStartTime(time);
  };
  const handleEndTime = (value) => {
    setEndTime(value);
  };
  const handleDuration = (value) => {
    setDuration(value);
  };
  const handleLongDescription = (value) => {
    setLongDescription(value);
  };

  const handleAdd = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const payload = {
      "XX_CREATE_OPERATION_Input": {
        "InputParameters": {
          "P_WIP_ENTITY_ID": entityId,
          "P_ORG_ID": orgId,
          "P_DESCRIPTION": description,
          "P_USER_ID": userId,
          "P_DEPARTMENT_ID": departmentId,
          "P_RESOURCE_SEQ": resourceSequence,
          "P_RESOURCE_ID": resourceId,
          "P_EMPLOYEE": numberOfEmployee,
          "P_HOURS": numberOfHours,
          "P_PERSON_EQU": employeeNumber,
          "P_OP_SEQ_NUMBER": operation,
          "P_LONG_DESCRIPTION": longDescription,
          "P_START_DATE": startTime?startTime:initialDateTime,
          "P_COMPLETION_DATE": endTime?endTime:initialDateTime
        }
      }
    };
    console.log('Operation Response and Payload', payload)
    setIsloading(false);
    try {
      const response = await axios.post(`${baseURL}/woOpraction/xx_create_operation/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      setIsloading(false);
      console.log("Add Operation Response", response.data)
      const { X_RETURN_STATUS } = response.data.OutputParameters;
      const {X_ERROR_MSG} = response.data.OutputParameters;
   //   console.log('x error message',X_RETURN_STATUS,response.data.OutputParameters)
      if (response.status === 200) {
        if (X_RETURN_STATUS === "S") {
          ToastSuccess(t('Success'), t('Operation Created'));
          navigation.goBack();
        }
        else {
          ToastError(t('Error'));
        }
      }
      else {
       // console.log('x error message',X_RETURN_STATUS,response.data.OutputParameters)
        ToastError("Error",X_ERROR_MSG);
      }
    } catch (error) {
      console.log('goes',error)
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }
  };

  const handleCancelButton = () => {
    navigation.goBack()
  };
  const RenderPageContent = page => {
    switch (page) {
      case 1:
      // return (
      // <ScrollView style={{
      //   marginBottom: hp(6),
      // }}
      //   showsVerticalScrollIndicator={false}
      // >
      //   <TextInputField
      //     value={operation}
      //     label={t('Operation')}
      //     onChangeText={handleOperation}
      //   />
      //   <TextInputField
      //     value={description?description:fromDescription}
      //     label={t('Description')}
      //     onChangeText={handleDescription}
      //   //  multiline={fromDescription.length> 36?true:false}
      //   //   textInputStyle={{  //when description increased then this code
      //   //      height:fromDescription.length> 36? height:null
      //   //   }}
      //   //   onContentSizeChange={(event) => {
      //   //     fromDescription.length> 36? setHeight(event.nativeEvent.contentSize.height):null;
      //   //   }} 
      //   />
      //   <SelectBox
      //     value={department ?department:departmentCode}
      //     label={t('Department')}
      //     onSelect={handleDepartment}
      //     endPoint={'/workReq/assigned_dep/'}
      //     responseKey={'ASSIGNED_DEP'}
      //     OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
      //   // isRequired="Required"
      //   />
      //   <TextInputField
      //     value={resourceSequence}
      //     label={t('Resource Sequence')}
      //     onChangeText={handleResourceSequence}
      //   />
      //   <SelectBox
      //     value={resource}
      //     label={t('Resource')}
      //     onSelect={handleResource}
      //     endPoint={'/woOpraction/list_of_resource/'}
      //     responseKey={'LIST_OF_RESOURCE'}
      //     OrgId={`?P_ORGANIZATION_ID=${orgId}&P_RESOURCE=`}
      //   // isRequired="Required"
      //   />
      //   <TextInputField
      //     value={numberOfHours}
      //     label={t('Number of Hours')}
      //     onChangeText={handleNumberOfHours}
      //   />
      //   <TextInputField
      //     value={numberOfEmployee}
      //     label={t('Number of Employee')}
      //     onChangeText={handleNumberOfEmployee}
      //   />
      //   <SelectBox
      //     value={personOrEquipment}
      //     label={t('Person Or Equipment')}
      //     onSelect={handlePersonOrEquipment}
      //     endPoint={'/woOpraction/list_of_equipment/'}
      //     responseKey={'LIST_OF_EQUIPMENT'}
      //   //   OrgId = {`?P_ORGANIZATION_ID=${orgId}&P_EQUIPMENT_NAME=`}
      //   />
      // </ScrollView>
      // );
      case 2:
      //  return (
      // <ScrollView style={{
      //   marginBottom: hp(6),
      // }}
      //   showsVerticalScrollIndicator={false}
      // >
      //   <TextInputField
      //     value={startTime}
      //     label={t('Start Time')}
      //     onChangeText={handleStartTime}
      //   />
      //   <TextInputField
      //     value={endTime}
      //     label={t('End Time')}
      //     onChangeText={handleEndTime}
      //   />
      //   <TextInputField
      //     value={duration}
      //     label={t('Duration')}
      //     onChangeText={handleDuration}
      //   />
      //   <TextInputField
      //     value={longDescription}
      //     label={t('Long Description')}
      //     onChangeText={handleLongDescription}
      //   />
      //   <View style={{ flexDirection: 'row', marginVertical: hp(5), justifyContent: 'space-around' }}>
      //     <CommonButton label={t('Add')} btnField="isNotCancelBtn" onPress={handleAdd} />
      //     <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton} />
      //   </View>
      // </ScrollView>
      //  );
      default:
        return null;
    }
  };
  const GoToPage = page => {
    setCurrentPage(page);
  };
  const formatDate = () => {
    const dateChange = new Date();
    return dateChange.toLocaleString('sv-SE').replace('T', ' ');
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <ScrollView style={{
        marginBottom: hp(6),
      }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!isDropdownOpen}
      >
        <TextInputField
          value={operation}
          label={t('Operation')}
          onChangeText={handleOperation}
        />
        <TextInputField
          value={description}
          label={t('Description')}
          onChangeText={handleDescription}
          multiline={true}
          textInputStyle={{
            height: height,
          }}
          onContentSizeChange={(event) => {
            setHeight(event.nativeEvent.contentSize.height);
          }}
        />
        <SelectBox
          value={department}
          label={t('Department')}
          onSelect={handleDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={resourceSequence}
          label={t('Resource Sequence')}
          onChangeText={handleResourceSequence}
        />
        <SelectBox
          value={resource}
          label={t('Resource')}
          onSelect={handleResource}
          endPoint={'/woOpraction/list_of_resource/'}
          responseKey={'LIST_OF_RESOURCE'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT_ID=${departmentId}&P_RESOURCE=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={numberOfHours}
          label={t('Number of Hours')}
          onChangeText={handleNumberOfHours}
          keyboardType="number-pad"
        />
        <TextInputField
          value={numberOfEmployee}
          label={t('Number of Employee')}
          onChangeText={handleNumberOfEmployee}
          keyboardType="number-pad"
        />
        <SelectBox
          value={personOrEquipment}
          label={t('Person Or Equipment')}
          onSelect={handlePersonOrEquipment}
          endPoint={`/woOpraction/list_of_equipment/?P_RESOURCE_ID=${resourceId}&P_ORGANIZATION_ID=${orgId}&P_PERSON_NAME=`}
          responseKey={'LIST_OF_EQUIPMENT'}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <DateAndTime
          label={t('Start Time')}
          onSelect={handleStartTime}
          defaultValue={startTime?startTime:initialDateTime}
        />
        <DateAndTime
          label={t('End Time')}
          onSelect={handleEndTime}
          defaultValue={endTime?endTime:initialDateTime}
        />
        <TextInputField
          value={duration}
          label={t('Duration')}
          onChangeText={handleDuration}
          keyboardType="number-pad"
        />
        <TextInputField
          value={longDescription}
          label={t('Long Description')}
          onChangeText={handleLongDescription}
          multiline={true}
          textInputStyle={{
          
            height: height,
          }}
          onContentSizeChange={(event) => {
            setHeight(event.nativeEvent.contentSize.height);
          }}
        />
        <View style={{ flexDirection: 'row', marginVertical: hp(3), justifyContent: 'space-around' }}>
          <CommonButton label={t('Add')} btnField="isNotCancelBtn" onPress={handleAdd} />
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton} />
        </View>
      </ScrollView>
      {/* {RenderPageContent(currentPage)} */}
      {/* <View style={styles.bottomView}>
        {currentPage > 1 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage - 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-start', bottom:hp(2)}]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-left" : "keyboard-arrow-right"} size={30} color="white" />
          </TouchableOpacity>
        )}
        {currentPage < 2 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage + 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-end',bottom:hp(2) }]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-right" : 'keyboard-arrow-left'} size={30} color="white" />
          </TouchableOpacity>
        )}
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
    // padding: wp(2),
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
  attachmentContainer: {
    flexDirection: 'row',
    gap: wp(3),
    borderWidth: 1,
    width: wp(37),
    height: hp(6.5),
    borderColor: '#008AA9',
    alignSelf: 'flex-start',
    marginTop: 33,
    borderRadius: 5,
  }
});

export default WorkOrderAddOperation;
