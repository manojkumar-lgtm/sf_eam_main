import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import Colors from '../../constants/Colors';
import { fontScale, hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId, getUserId } from '../../StoreData/Storage';
import DocumentPicker from 'react-native-document-picker';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError, ToastSuccess } from '../../utils/Utils';

const AddEditWorkOrder = ({ navigation, route }) => {
 // const fromRequestDetails = route?.params?.RequestDetails || {};
 //const fromReqDescription = route?.params?.RequestDetails?.DESCRIPTION || "";
 console.log('route create wrk Order',route)
  // const {RequestDetails}= route.params;
  // if(RequestDetails)
  // {
  //  setAssetNumber(RequestDetails.ASSET_NUMBER);

  // }
  // const assetNum = route.params.RequestDetails.ASSET_NUMBER;
  // const fromReqDescription = route.params.RequestDetails.DESCRIPTION;
  // const fromReqDepartment = route.params.RequestDetails.DEPARTMENT_CODE;
  // const fromReqStartDate = route.params.RequestDetails.REPORTED_DATE;
  // const fromReqEndDate = route.params.RequestDetails.EXP_RESOLUTION_DATE;
  // const fromReqNumber = route.params.RequestDetails.REQUEST_NUMBER;
  // const fromReqStatus = route.params.RequestDetails.STATUS;
  const [docName, setDocName] = useState('');
  const { t, i18n } = useTranslation();
  const [assetNumber, setAssetNumber] = useState('');
  const [description, setDescription] = useState('');
  const [assetGroup, setAssetGroup] = useState('');
  const [assetGroupID, setAssetGroupID] = useState('');
  const [wipAccount, setWIPAccount] = useState('');
  const [department, setDepartment] = useState('');
  const [departmentID, setDepartmentID] = useState('');
  const [duration, setDuration] = useState('');
  const [requestNum, setRequestNum] = useState('');
  const [assetActivity, setAssetActivity] = useState('');
  const [assetActivityID, setAssetActivityID] = useState('');
  const [firm, setFirm] = useState('');
  const [status, setStatus] = useState('');
  const [statusID, setStatusID] = useState('');
  const [workOrderType, setWorkOrderType] = useState('');
  const [workOrderTypeID, setWorkOrderTypeID] = useState('');
  const [shutdownType, setShutdownType] = useState('');
  const [priority, setPriority] = useState('');
  const [priorityID, setPriorityID] = useState('');
  const [startDate, setStartDate] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [orgId, setOrgId] = useState('');
  const [height, setHeight] = useState(40);
  const [loading, setIsloading] = useState(false);
  const [userId, setUserId] = useState('');
 const [departmentDescription, setDepartmentDescription] = useState('');
 

  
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
    
    const {RequestDetails}= route.params;
    if(RequestDetails) { 
      setAssetNumber(RequestDetails.ASSET_NUMBER);
      setDescription(RequestDetails.DESCRIPTION);
      setDepartment(RequestDetails.DEPARTMENT_CODE);
      setStartDate(RequestDetails.REPORTED_DATE);
      setCompletionDate(RequestDetails.EXP_RESOLUTION_DATE);
      setRequestNum(RequestDetails.REQUEST_NUMBER);
      setAssetGroup(RequestDetails.ASSET_GROUP);
    }
      
    getOrgID();
    getUserID();
  }, []);

  const handleSelectAssetNumber = option => {
    setAssetNumber(option.INSTANCE_NUMBER);
  };

  const handleDescription = description => {
    setDescription(description);
  }

  const handleAssetGroup = option => {
    setAssetGroup(option.SEGMENT1);
    setAssetGroupID(option.INVENTORY_ITEM_ID);
  };

  const handleWIPAccount = option => {
    setWIPAccount(option.CLASS_CODE);
  };

  const handleDepartment = option => {
    setDepartment(option.DEPARTMENT_CODE);
    setDepartmentID(option.DEPARTMENT_ID);
  };

  const handleReqNum = option => {
    setRequestNum(option.WORK_REQUEST_NUMBER);
  };

  const handleAssetActivity = option => {
    setAssetActivity(option.SEGMENT1);
    setAssetActivityID(option.INVENTORY_ITEM_ID);
  };

  const handleFirm = option => {
    setFirm(option.MEANING);
  };

  const handleStatus = option => {
    setStatus(option.MEANING);
    setStatusID(option.LOOKUP_CODE);
  };

  const handleWorkOrderType = option => {
    setWorkOrderType(option.MEANING);
    setWorkOrderTypeID(option.LOOKUP_CODE);
  };

  const handleShutdownType = option => {
    setShutdownType(option.MEANING);
  };

  const handlePriority = option => {
    setPriority(option.MEANING);
    setPriorityID(option.LOOKUP_CODE);
  };

  const handleDuration = duration => {
    setDuration(duration);
  }
  const handleDepartmentDescription = (deptDesc)=>{
   setDepartmentDescription(deptDesc);
  }

  const handleStartDate = StartDate => {

    // const date = new Date(fromRequestDetails.REPORTED_DATE);
    // const day = String(date.getDate()).padStart(2, '0');
    // const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    // const year = date.getFullYear();
    // const formattedDate = `${day}-${month}-${year}`;
    // let reportDate = formattedDate ? formattedDate : StartDate;
    setStartDate(StartDate);
  };

  const handleCompletionDate = date => {
    setCompletionDate(date);
  };

  const handleCancelButton = () => {
    navigation.goBack();
  };

  const HandleCreateWorkOrder = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      "XX_CREATE_WO_Input": {
        "InputParameters": {
          "P_ORG_ID": orgId,
          "P_ASSET_GROUP_ID": assetGroupID,//**
          "P_ASSET_NUMBER": assetNumber,
          "P_USER_NAME": credentials.username,
          "P_OWNING_DEPARTMENT": departmentID, //** 
          "P_CLASS_CODE": wipAccount,
          "P_STATUS_TYPE": statusID,  
          "P_PRIORITY": priorityID,
          "P_DESCRIPTION": description,
          "P_ASSET_ACTIVITY_ID": assetActivityID,
          "P_WORK_ORDER_TYPE": workOrderTypeID,
          "P_FIRM": firm,
          "P_SHUTDOWN_TYPE": shutdownType,
          "P_REQUEST": requestNum,
          "P_SCHEDULED_START_DATE": startDate,
        }
      }
    };
    console.log('payload',payload)
    try {
      const response = await axios.post(`${baseURL}/workOrder/xx_create_wo/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.status === 200) {
        const { X_WORK_ORDER_NUM } = response.data.OutputParameters;
        console.log("X_WORK_ORDER_NUM ===> ",X_WORK_ORDER_NUM);
        ToastSuccess(`Work Order - ${X_WORK_ORDER_NUM} Created Successfully`);
        navigation.goBack();
      } else {
        ToastError("Failed to create Work Order");
      }
      setIsloading(false);
    } catch (error) {
      // console.log("ERROR ===> ", error);
      setIsloading(false);
      ToastError(error.toString());
    }
  };
  
  const HandleAttachment = async () => {
  //  setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader =
      "Basic " + btoa(credentials.username + ":" + credentials.password);
    const doc = await DocumentPicker.pick({
      type: [DocumentPicker.types.images, DocumentPicker.types.allFiles],
    });
    const uri = doc.uri;
    // const ConvertURI = convertToBlob(uri);
    console.log('doc', doc)
    // setDocName([doc]);
    const payload = {
      "XX_UPLOAD_ATTCHMENT_WO_Input": {
        "InputParameters": {
          "P_wip_entity_id": "",
          "P_org_id": orgId,
          "P_url": "",
          "P_file_name": "",
          "P_user_id": userId,
          "P_data_type": "",
          "P_desc": "",
          "v_blob": ""
        }
      },
    };
    console.log('POstURl call', `${baseURL}/xx_upload_attchment_wo/`)
    // try {
    //   const response = await axios.post(`${baseURL}/xx_upload_attchment_wo/`,
    //     payload,
    //     {
    //       headers: {
    //         Authorization: authHeader,
    //         "Content-Type": "application/json",
    //       },
    //     }
    //   );
    // //  setIsloading(false);
    //   if (response.status === 200) {
    //     ToastSuccess("Attachment Uploaded")
    //   } else {
    //     ToastError("Error", error);
    //   }
    // } catch (error) {
    //   setIsloading(false);
    //   console.log('error', error)
    //   ToastError("Error", error);
    // }
  };
  
  const convertToBlob = async (uri) => {
    // try {
    //   const response = await fetch(uri);
    //   const blob = await response.blob();
    // //  setBlobData(blob);
    // } catch (err) {
    //  // setError('Failed to convert image to Blob');
    //   console.error(err);
    // }
  };
  const selectDoc = async () => {

    try {
      // const doc = await DocumentPicker.pick({
      //   type: [DocumentPicker.types.pdf],
      //   allowMultiSelection: true
      // });
      // const doc = await DocumentPicker.pickSingle()
      const doc = await DocumentPicker.pick({
        type: [DocumentPicker.types.images, DocumentPicker.types.allFiles],
      });
      const uri = doc.uri;
      const ConvertURI = convertToBlob(uri);
      setDocName(doc);
      //     HandleAttachment();
    } catch (err) {
      if (DocumentPicker.isCancel(err))
        console.log('User cancelled the upload', err);
      else console.log(err);
    }
  };
  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />

      <ScrollView style={{
        marginBottom: hp(6),
      }}
        showsVerticalScrollIndicator={false}
      >

        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          onSelect={handleSelectAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
        />
        <TextInputField
          value={description}
          label={t('Description')}
          onChangeText={handleDescription}
          multiline={true}
          textInputStyle={{
          //maxHeight: hp(14),
            height: height,


          }}
          // numberOfLines={5}
          onContentSizeChange={(event) => {
            setHeight(event.nativeEvent.contentSize.height);
          }}
        /> 
        <SelectBox
          value={assetGroup}
          label={t('Asset Group')}
          onSelect={handleAssetGroup}
          endPoint={'/workOrder/get_asset_group/'}
          responseKey={'GET_ASSET_GROUP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_GROUP=`}
       
        /> 
        <SelectBox
          value={wipAccount}
          label={t('WIP Accounting Class')}
          onSelect={handleWIPAccount}
          endPoint={'/workOrder/wip_accounting/'}
          responseKey={'WIP_ACCOUNTING'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_WIP_ACCOUNTING=`}
        // isRequired="Required"
        /> 
         <SelectBox
          value={department}
          label={t('Department')}
          onSelect={handleDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
        
        /> 

        <TextInputField label={t('Department Description')} onChangeText={handleDepartmentDescription}  editable ={false}/>
         <DateAndTime
          label={t('Scheduled Start Date')}       
          onSelect={handleStartDate}             
        /> 

       <DateAndTime
          label={t('Scheduled Completion Date')}
          onSelect={handleCompletionDate}
        />

        <TextInputField
          value={duration}
          label={t('Duration')}
          onChangeText={handleDuration}
        />

        <SelectBox
          value={requestNum}
          label={t('Request Number')}
          onSelect={handleReqNum}
          endPoint={'/workOrder/get_request_number/'}
          responseKey={'GET_REQUEST_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_WORK_REQ_NUM=`}
        />
        <SelectBox
          value={assetActivity}
          label={t('Asset Activity')}
          onSelect={handleAssetActivity}
          endPoint={'/workOrder/get_asset_activity/'}
          responseKey={'GET_ASSET_ACTIVITY'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_ACTIVITY=`}
        /> 
         <SelectBox
          value={firm}
          label={t('Firm')}
          onSelect={handleFirm}
          endPoint={'/workOrder/list_of_firm/'}
          responseKey={'LIST_OF_FIRM'}
        /> 

      

        <SelectBox
          value={status}
          label={t('Status')}
          onSelect={handleStatus}
          endPoint={'/workReq/list_of_status/'}
          responseKey={'LIST_OF_STATUS'}
   
        /> 
         <SelectBox
          value={workOrderType}
          label={t('Work Order Type')}
          onSelect={handleWorkOrderType}
          endPoint={'/workOrder/work_order_type/'}
          responseKey={'WORK_ORDER_TYPE'}
      
        /> 
        <SelectBox
          value={shutdownType}
          label={t('Shutdown Type')}
          onSelect={handleShutdownType}
          endPoint={'/workOrder/shutdown_type/'}
          responseKey={'SHUTDOWN_TYPE'}
        // isRequired="Required"
        /> 

         <SelectBox
          value={priority}
          label={t('Priority')}
          onSelect={handlePriority}
          endPoint={'/workReq/list_of_priority/'}
          responseKey={'LIST_OF_PRIORITY'}
        // OrgId={'?P_MEANING='}
        // isRequired="Required"
        /> 

        {/* <View style={{ flexDirection: 'row', gap: 10 }}>

         
          <TouchableOpacity onPress={HandleAttachment}>
            <View
              style={styles.attachmentContainer}>
              <Icon
                name="cloud-upload"
                size={30}
                color="#008AA9"
                style={{ marginLeft: 12, marginTop: 10 }}
              />
              <Text
                style={{
                  fontSize: i18n.language === 'en' ? 16 : 15,
                  color: '#008AA9',
                  marginTop: 15,
                }}>
                {t('Attachment')}
              </Text>
            </View>
          </TouchableOpacity>
          <View style={{ marginTop: hp(5.5) }}>
            <Text style={{ fontSize: fontScale(14), color: '#008AA9' }}>{docName}</Text>
          </View>
        </View> */}
        <View
          style={{
            flexDirection: 'row',
            marginBottom: 20,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <CommonButton onPress={HandleCreateWorkOrder} label={t('Create')} btnField="isNotCancelBtn" />
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton} />
        </View>
      </ScrollView>








      {/* <View style={styles.bottomView}>
        {currentPage > 1 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage - 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-start', }]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-left" : "keyboard-arrow-right"} size={30} color="white" />
          </TouchableOpacity>
        )}
        {currentPage < 2 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage + 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-end', }]}>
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

export default AddEditWorkOrder;
