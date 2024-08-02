import React, { startTransition, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import Colors from '../../constants/Colors';
import { fontScale, hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { storeUserCredentials, getUserCredentials, getOrgId } from '../../StoreData/Storage';
import DocumentPicker from 'react-native-document-picker';
import DocsPicker from './DocsPicker';
import CustomProgressBar from '../../components/CustomProgressBar';

const AddEditWorkOrder = ({ navigation, route }) => {
 // console.log('route from Request Details***', route.params.RequestDetails)
  const fromRequestDetails = route?.params?.RequestDetails || {};
 // console.log('fromRequestDetails', fromRequestDetails.ASSET_NUMBER)
  const [docName, setDocName] = useState('');
  const { t, i18n } = useTranslation();
  // const [workOrder, setWorkOrder] = useState(null);
  const [planner, setPlanner] = useState('');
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
  const [currentPage, setCurrentPage] = useState(1);
  const [orgId, setOrgId] = useState('');
  const [height, setHeight] = useState(40);
  const [loading, setIsloading] = useState(false);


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

  const handlePlanner = option => {
    setPlanner(option);
  };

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

  const handleStartDate = StartDate => {

    // const date = new Date(fromRequestDetails.REPORTED_DATE);
    // const day = String(date.getDate()).padStart(2, '0');
    // const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    // const year = date.getFullYear();
    // const formattedDate = `${day}-${month}-${year}`;
    // let reportDate = formattedDate ? formattedDate : StartDate;
    // setStartDate(reportDate);
    // console.log('date field',startDate)
  };

  const handleCompletionDate = date => {
    setCompletionDate(date);
  };

  const handleCancelButton = () => {

  }

  const HandleCreateWorkOrder = async () => {
    console.log("HandleCreateWorkOrder ===> ");
    setIsloading(true);
    // api integrate
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    const payload = {
      // "XX_CREATE_WO_Input": {
      //     "InputParameters": {
      //     "P_ORG_ID": ${orgId},
      //     "P_ASSET_GROUP_ID": 38,
      //     "P_ASSET_NUMBER": "0000100-000212",
      //     "P_USER_NAME": "U2069",
      //     "P_OWNING_DEPARTMENT": 3,
      //     "P_CLASS_CODE": "G1010101",
      //     "P_STATUS_TYPE": 3,
      //     "P_PRIORITY": 40,
      //     "P_DESCRIPTION": "TEST API WITH WS",
      //     "P_ASSET_ACTIVITY_ID": "",
      //     "P_WORK_ORDER_TYPE": 60,
      //     "P_PLANNER": "",
      //     "P_FIRM": "Firm",
      //     "P_SHUTDOWN_TYPE": "",
      //     "P_REQUEST": "",
      //     "P_SCHEDULED_START_DATE": "",

      //   }
      // } 

      "XX_CREATE_WO_Input": {
        "InputParameters": {
          "P_ORG_ID": orgId,
          "P_ASSET_GROUP_ID": assetGroupID,
          "P_ASSET_NUMBER": assetNumber,
          "P_USER_NAME": "U2069",
          "P_OWNING_DEPARTMENT": departmentID,
          "P_CLASS_CODE": wipAccount,
          "P_STATUS_TYPE": statusID,
          "P_PRIORITY": priorityID,
          "P_DESCRIPTION": description,
          "P_ASSET_ACTIVITY_ID": assetActivityID,
          "P_WORK_ORDER_TYPE": workOrderTypeID,
          "P_PLANNER": planner,
          "P_FIRM": firm,
          "P_SHUTDOWN_TYPE": shutdownType,
          "P_REQUEST": requestNum,
          "P_SCHEDULED_START_DATE": startDate,
        }
      }
    };
    console.log("Payload ===> ", payload, `${baseURL}/workOrder/xx_create_wo/`);
    try {
      console.log("Inside Try ===> ");
      const response = await axios.post(`${baseURL}/workOrder/xx_create_wo/`,
        payload, {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },

      });
      console.log('response =====>', response, response.data);
      setIsloading(false);
    } catch (error) {
      console.log('Error =====>', error);
      //  Alert.alert('Error', 'Something went wrong');
    }
  };
  //post ws create button onclick Payload
  const HandleAttachment = async () => {
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader =
      "Basic " + btoa(credentials.username + ":" + credentials.password);
    //[{"fileCopyUri": null, "name": "istockphoto-481846818-1024x1024.jpg", "size": 225625, "type": "image/jpeg", "uri": "content://com.android.providers.media.documents/document/image%3A1000000035"}]   
    const payload = {
      XX_UPLOAD_ATTCHMENT_WO_Input: {
        InputParameters: {
          P_wip_entity_id: "",
          P_org_id: "",
          P_url: "",
          P_file_name: docName.name,
          P_user_id: "",
          P_data_type: docName.type,
          P_desc: "",
          v_blob: "",
        },
      },
    };

    try {
      const response = await axios.post(
        `${baseURL}/xx_upload_attchment_wo/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            "Content-Type": "application/json",
          },
        }
      );
      console.log('Attachment Response ====>', response)
      if (response.status === 200) {
      } else {
        Alert.alert("Error", "Invalid credentials");
      }
    } catch (error) {
      console.log("response catch", authHeader);
      Alert.alert("Error", "Something went wrong");
    }
  };
  const totalPages = 2;
  const RenderPageContent = page => {
    switch (page) {
      case 1:
        return (
          <ScrollView style={{
            marginBottom: hp(6),
          }}
            showsVerticalScrollIndicator={false}
          >
            {/* <TextInputField
              label={t('Work Order')}
              onChangeText={handleInputWorkOrder}
              //isRequired = {required}
            /> */}
            <SelectBox
              value={planner}
              label={t('Planner')}
              onSelect={handlePlanner}
              endPoint={'/workOrder/list_of_planner/'}
              responseKey={'LIST_OF_PLANNER'}
            />
            <SelectBox
              value={assetNumber ? assetNumber : fromRequestDetails.ASSET_NUMBER}
              label={t('Asset Number')}
              onSelect={handleSelectAssetNumber}
              endPoint={'/workReq/asset_number/'}
              responseKey={'ASSET_NUMBER'}
              OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
            />
            <TextInputField
              value={description ? description : fromRequestDetails.DESCRIPTION}
              label={t('Description')}
              onChangeText={handleDescription}
              multiline={true}
              textInputStyle={{
                //maxHeight: hp(14),
                height: height,
               
    
              }}
            //  numberOfLines={5}
              onContentSizeChange={(event) => {
                setHeight(event.nativeEvent.contentSize.height);
              }}
            />
            <SelectBox
              value={assetGroup ? assetGroup : fromRequestDetails.ASSET_GROUP}
              label={t('Asset Group')}
              onSelect={handleAssetGroup}
              endPoint={'/workOrder/get_asset_group/'}
              responseKey={'GET_ASSET_GROUP'}
              OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_GROUP=`}
            //isRequired="Required"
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

            {/* added new filed */}

            <SelectBox
              value={department ? department : fromRequestDetails.DEPARTMENT_CODE}
              label={t('Department')}
              onSelect={handleDepartment}
              endPoint={'/workReq/assigned_dep/'}
              responseKey={'ASSIGNED_DEP'}
              OrgId={"?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT="}
            // isRequired="Required"
            />

            {/* <TextInputField label={t('Department Description')} /> */}
            <DateAndTime
              label={t('Scheduled Start Date')}
              // onSelect={}
              onSelect={handleStartDate}
           // value = {startDate}         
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
          </ScrollView>
        );
      case 2:
        return (
          <ScrollView style={{
            marginBottom: hp(6),
          }}
            showsVerticalScrollIndicator={false}
          >

            <SelectBox
              value={requestNum ? requestNum : fromRequestDetails.REQUEST_NUMBER}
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

            {/* Added new filed  */}

            <SelectBox
              value={status ? status : fromRequestDetails.STATUS}
              label={t('Status')}
              onSelect={handleStatus}
              endPoint={'/workReq/list_of_status/'}
              responseKey={'LIST_OF_STATUS'}
            // OrgId={'?P_MEANING='}
            />
            <SelectBox
              value={workOrderType}
              label={t('Work Order Type')}
              onSelect={handleWorkOrderType}
              endPoint={'/workOrder/work_order_type/'}
              responseKey={'WORK_ORDER_TYPE'}
            // OrgId={'?P_MEANING='}
            // isRequired="Required"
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

            <View style={{ flexDirection: 'row', gap: 10 }}>

              {/* <DocsPicker/> */}
              <TouchableOpacity onPress={selectDoc}>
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
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginBottom: 20,
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              {/* <TouchableOpacity onPress={HandleCreateWorkOrder}> */}
              <CommonButton onPress={HandleCreateWorkOrder} label={t('Create')} btnField="isNotCancelBtn" />
              {/* </TouchableOpacity> */}
              <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton} />
            </View>
          </ScrollView>
        );
      default:
        return null;
    }
  };
  const GoToPage = page => {
    setCurrentPage(page);
  };
  // {t('  ')}  i18n.language === 'ar'
  const convertToBlob = async (uri) => {
    console.log('function call URI =>>', uri)
    // try {
    //   const response = await fetch(uri);
    //   const blob = await response.blob();
    // //  setBlobData(blob);
    //   console.log('Blob data:', blob);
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
      console.log('doc =====>', doc, doc, doc[0].name);
      const uri = doc.uri;
      const ConvertURI = convertToBlob(uri);
      console.log('ConvertedData Blob URI ===>', ConvertURI)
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
       <CustomProgressBar visible={loading}/>
      {RenderPageContent(currentPage)}
      <View style={styles.bottomView}>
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
