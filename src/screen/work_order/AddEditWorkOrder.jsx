import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import Colors from '../../constants/Colors';
import {fontScale, hp, wp} from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getOrgId,
  getUserId,
  storeCreateWorkOrderFlag,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import DocumentPicker from 'react-native-document-picker';
import CustomProgressBar from '../../components/CustomProgressBar';
import {ToastError, ToastSuccess} from '../../utils/Utils';
import RNFS from 'react-native-fs';

const parseResponse = response => {
  console.log('parseResponse ', response);
  const rows = response.data.OutputParameters.ASSET_NUMBER.Row;
  console.log('row', rows);
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const AddEditWorkOrder = ({navigation, route}) => {
  console.log(
    'from Request details route create wrk Order',
    route,
    JSON.stringify(route.params),
  );

  const [docName, setDocName] = useState('');
  const {t, i18n} = useTranslation();
  const [assetNumber, setAssetNumber] = useState('');
  const [description, setDescription] = useState('');
  const [assetGroup, setAssetGroup] = useState('');
  const [assetGroupID, setAssetGroupID] = useState('');
  const [wipAccount, setWIPAccount] = useState('');
  const [department, setDepartment] = useState('');
  const [departmentID, setDepartmentID] = useState('');
  const [duration, setDuration] = useState('');
  const [requestNum, setRequestNum] = useState('');
  // const [assetActivity, setAssetActivity] = useState('');
  // const [assetActivityID, setAssetActivityID] = useState('');
  // const [firm, setFirm] = useState('');
  const [status, setStatus] = useState('Draft');
  const [statusID, setStatusID] = useState('17');
  const [workOrderType, setWorkOrderType] = useState('');
  const [workOrderTypeID, setWorkOrderTypeID] = useState('');
  const [shutdownType, setShutdownType] = useState('');
  const [priority, setPriority] = useState('');
  const [priorityID, setPriorityID] = useState('');
  const [startDate, setStartDate] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [orgId, setOrgId] = useState('');
  const [height, setHeight] = useState(80);
  const [loading, setIsloading] = useState(false);
  const [userId, setUserId] = useState('');
  const [departmentDescription, setDepartmentDescription] = useState('');
  const [singleFile, setSingleFile] = useState([]);
  const [getVisible, setVisible] = useState(false);
  const [requestDetails, setRequestDetails] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [assetDescription, setAssetDescription] = useState('');
  const [initialDateTime, setInitialDateTime] = useState('');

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
    const getUserID = async () => {
      const userIdData = await getUserId();
      if (userIdData) {
        const getUserID = userIdData.userID;
        setUserId(getUserID);
      } else {
        setUserId('');
      }
    };
    const {RequestDetails} = route.params;
    const fromRequestDetails = route.params.from;
    console.log('fromreeuqst detial', RequestDetails, fromRequestDetails);
    if (fromRequestDetails === 'REQUEST_DETAILS') {
      if (RequestDetails) {
        setRequestDetails(RequestDetails);
        setAssetNumber(RequestDetails.ASSET_NUMBER);
        setDescription(RequestDetails.DESCRIPTION);
        setDepartment(RequestDetails.DEPARTMENT_CODE);
        setDepartmentID(RequestDetails.DEPARTMENT_ID);
        // setStartDate(defaultFormatDate(RequestDetails.REPORTED_DATE));
        // setCompletionDate(defaultFormatDate(RequestDetails.EXP_RESOLUTION_DATE));
        setRequestNum(RequestDetails.REQUEST_NUMBER);
        setAssetGroup(RequestDetails.ASSET_GROUP);
        setWIPAccount(RequestDetails.WIP_ACCOUNTING_CLASS_CODE);
        setDepartmentDescription(RequestDetails.DEPT_DESC);
        setAssetDescription(RequestDetails.ASSET_DESC);
        // setInitialDateTime(RequestDetails.REPORTED_DATE)
        const formattedDate = formatDate();
        setInitialDateTime(formattedDate);

        //   getAssetNumber();
      }
    } else {
      const formattedDate = formatDate();
      setInitialDateTime(formattedDate);
    }
    getOrgID();
    getUserID();
  }, [orgId, userId]);

  const clearForm = async () => {
    setAssetNumber('');
    setDescription('');
    setAssetGroup('');
    setWIPAccount('');
    setDepartment('');
    setDepartmentID('');
    setDuration('');
    setRequestNum('');
    setWorkOrderType('');
    setPriority('');
    setDepartmentDescription('');
    setAssetDescription('');
    setShutdownType('');
  };

  const getAssetNumber = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    try {
      const response = await axios.get(
        `${baseURL}/workReq/asset_number/?P_ORGANIZATION_ID=${requestDetails.ORGANIZATION_ID}&P_ASSET_NUMBER=${requestDetails.ASSET_NUMBER}`,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      console.log(
        'url',
        response.data,
        `${baseURL}/workReq/asset_number/?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=${assetNumber}`,
      );
      setIsloading(false);
      const parsedData = parseResponse({data: response.data});
      console.log('asset ParsedData', response.data, parsedData);
      const {ASSET_NUMBER} = response.data.OutputParameters;
      console.log('asset Number data', ASSET_NUMBER);

      if (response.status === 200) {
        if (parsedData === null) {
          //  ToastError("Asset number details data not found")
        } else {
          setAssetNumber(parsedData[0].INSTANCE_NUMBER);
          setDescription(parsedData[0].DESCRIPTIVE_TEXT);
          setDepartment(parsedData[0].OWNING_DEPARTMENT);
          setDepartmentID(parsedData[0].OWNING_DEPARTMENT_ID);
          setDepartmentDescription(parsedData[0].DESCRIPTION);
          setStartDate(parsedData[0].REPORTED_DATE);
          setCompletionDate(parsedData[0].EXP_RESOLUTION_DATE);
          setRequestNum(parsedData[0].REQUEST_NUMBER);
          setAssetGroup(parsedData[0].ASSET_GROUP);
          setWIPAccount(parsedData[0].WIP_ACCOUNTING_CLASS_CODE);
        }
      } else {
        ToastError(t('Error'));
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };
  const handleSelectAssetNumber = option => {
    setIsDropdownOpen(false);
    setAssetNumber(option.INSTANCE_NUMBER);
    setAssetDescription(option.DESCRIPTIVE_TEXT);
    setAssetGroup(option.ASSET_GROUP);
    setAssetGroupID(option.INVENTORY_ITEM_ID);
    setWIPAccount(option.WIP_ACCOUNTING_CLASS_CODE);
    setDepartment(option.OWNING_DEPARTMENT);
    setDepartmentID(option.OWNING_DEPARTMENT_ID);
    setDepartmentDescription(option.DESCRIPTION);
  };
  const handleDescription = description => {
    setDescription(description);
  };
  const handleAssetGroup = option => {
    setIsDropdownOpen(false);
    setAssetGroup(option.SEGMENT1);
    setAssetGroupID(option.INVENTORY_ITEM_ID);
  };

  const handleWIPAccount = option => {
    setIsDropdownOpen(false);
    setWIPAccount(option.CLASS_CODE);
  };

  const handleDepartment = option => {
    setIsDropdownOpen(false);
    setDepartment(option.DEPARTMENT_CODE);
    setDepartmentID(option.DEPARTMENT_ID);
    setDepartmentDescription(option.DEPARTMENT_CODE);
  };

  const handleReqNum = option => {
    setIsDropdownOpen(false);
    setRequestNum(option.WORK_REQUEST_NUMBER);
  };

  const handleAssetActivity = option => {
    setIsDropdownOpen(false);
    setAssetActivity(option.SEGMENT1);
    setAssetActivityID(option.INVENTORY_ITEM_ID);
  };

  const handleFirm = option => {
    setIsDropdownOpen(false);
    setFirm(option.MEANING);
  };

  const handleStatus = option => {
    setIsDropdownOpen(false);
    setStatus(option.WORK_ORDER_STATUS);
    setStatusID(option.STATUS_ID);
  };

  const handleWorkOrderType = option => {
    setIsDropdownOpen(false);
    setWorkOrderType(option.MEANING);
    setWorkOrderTypeID(option.LOOKUP_CODE);
  };

  const handleShutdownType = option => {
    setIsDropdownOpen(false);
    setShutdownType(option.MEANING);
  };

  const handlePriority = option => {
    setIsDropdownOpen(false);
    setPriority(option.MEANING);
    setPriorityID(option.LOOKUP_CODE);
  };

  const handleDuration = duration => {
    setDuration(duration);
  };
  const handleDepartmentDescription = deptDesc => {
    setDepartmentDescription(deptDesc);
  };

  const handleStartDate = StartDate => {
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
    const authCredentials = await getApiAuthCredentials();
    const credentials = await getUserCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const payload = {
      XX_CREATE_WO_Input: {
        InputParameters: {
          P_ORG_ID: orgId,
          // "P_ASSET_GROUP_ID": assetGroupID,
          P_ASSET_NUMBER: assetNumber,
          P_USER_NAME: credentials.username,
          P_OWNING_DEPARTMENT_ID: departmentID,
          P_CLASS_CODE: wipAccount,
          P_STATUS_TYPE: statusID,
          P_PRIORITY: priorityID,
          P_DESCRIPTION: description,
          // "P_ASSET_ACTIVITY_ID": assetActivityID,
          P_WORK_ORDER_TYPE: workOrderTypeID,
          // "P_FIRM": firm,
          P_SHUTDOWN_TYPE: shutdownType,
          P_REQUEST_NAME: requestNum,
          P_SCHEDULED_START_DATE: startDate ? startDate : initialDateTime,
          P_SCHEDULED_COMPLETION_DATE: completionDate
            ? completionDate
            : initialDateTime,
        },
      },
    };
    console.log('payload Create Work order', payload, department);
    //setIsloading(false);
    try {
      const response = await axios.post(
        `${baseURL}/workOrder/xx_create_wo/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );

      const {X_WORK_ORDER_NUM, X_STATUS, X_WORK_ORDER_ID} =
        response.data.OutputParameters;
      if (X_STATUS === 'S') {
        console.log(
          'X_WORK_ORDER_NUM ===> ',
          X_WORK_ORDER_NUM,
          response.data.OutputParameters,
        );
        const message =
          t('Work Order') +
          ' ' +
          X_WORK_ORDER_NUM +
          ' ' +
          t('Created Successfully');
        await HandleAttachment(orgId, X_WORK_ORDER_ID);
        clearForm();
        ToastSuccess(t('Success'), message);
        if (route.params.from === 'REQUEST_DETAILS') {
          navigation.goBack();
        }
      } else {
        ToastError(t('Error'), t('Failed to create Work Order'));
      }
      setIsloading(false);
    } catch (error) {
      // console.log("ERROR ===> ", error);

      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };

  const HandleAttachment = async (orgId, X_WORK_ORDER_ID) => {
    //  setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    // const ConvertURI = convertToBlob(uri);

    const payload = {
      XX_UPLOAD_ATTCHMENT_WO_Input: {
        InputParameters: {
          P_WIP_ENTITY_ID: X_WORK_ORDER_ID,
          P_ORG_ID: orgId,
          P_URL: '',
          P_FILE_NAME: docName.FileName,
          P_USER_ID: userId,
          P_DATA_TYPE: docName.UploadedFileContentType,
          P_DESC: '',
          V_CLOB: docName.filebase64,
        },
      },
    };
    console.log(
      'POstURl call',
      `${baseURL}/workOrder/xx_upload_attchment_wo/`,
      payload,
    );
    try {
      const response = await axios.post(
        `${baseURL}/workOrder/xx_upload_attchment_wo/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      //  setIsloading(false);

      console.log(response.status, response.data, 'yupoiyu');
      if (response.status === 200) {
        ToastSuccess('Attachment Uploaded');
      } else {
        ToastError('Error', error);
      }
    } catch (error) {
      setIsloading(false);
      console.log('error', error);
      ToastError('Error', error);
    }
  };

  // const convertToBlob = async (uri) => {
  //   // try {
  //   //   const response = await fetch(uri);
  //   //   const blob = await response.blob();
  //   // //  setBlobData(blob);
  //   // } catch (err) {
  //   //  // setError('Failed to convert image to Blob');
  //   //   console.error(err);
  //   // }
  // };

  const getFileContent = async data => {
    let attachmentFiles = null;
    data.map(async (el, id) => {
      console.log('el-->', el);
      const filePath = Platform.OS === 'android' ? el.uri : el.uri;
      let filebase64 = '';
      //   const originalString = filePath;
      //  const substringToRemove = 'data:image/png;base64,';
      // const newString = originalString.split(substringToRemove).join('');
      filebase64 = await RNFS.readFile(filePath, 'base64');
      //  console.log(filebase64,"fileinbase64")
      // console.log('filePath****', filebase64filePath.replace("file://", ""))
      attachmentFiles = {
        DatatypeCode: 'FILE',
        Title: 'Attachment Files',
        Description: 'FILE UPLOAD from REST',
        FileName: el.name,
        UploadedFileContentType: el.type,
        CategoryName: 'MISC',
        FileContents: filePath,
        filebase64: filebase64,
      };

      setDocName(attachmentFiles);
      // console.log('attachment files', attachmentFiles)
    });
  };

  const selectDoc = async () => {
    setIsloading(true);
    const fileArray = singleFile;
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
        allowMultiSelection: true,
      });
      console.log('res : ' + JSON.stringify(res));
      fileArray.push(res[0]);
      setSingleFile(fileArray);
      console.log('upload array', singleFile);
      getFileContent(singleFile);

      setIsloading(false);
    } catch (error) {
      setIsloading(false);
      if (DocumentPicker.isCancel(err)) {
        alert('Canceled');
      } else {
        alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };
  const formatDate = () => {
    const date = new Date();
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };
  const defaultFormatDate = dateFormat => {
    const date = new Date(dateFormat);
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <ScrollView
        style={{marginBottom: hp(6)}}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!isDropdownOpen}>
        {console.log(orgId, '12345')}
        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          onSelect={handleSelectAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={description}
          label={t('WO Description')}
          onChangeText={handleDescription}
          multiline={true}
          textInputStyle={{
            height: height,
          }}
          onContentSizeChange={event => {
            setHeight(event.nativeEvent.contentSize.height);
          }}
        />

        <SelectBox
          value={assetGroup}
          label={t('Asset Group')}
          Required={true}
          onSelect={handleAssetGroup}
          endPoint={'/workOrder/get_asset_group/'}
          responseKey={'GET_ASSET_GROUP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_GROUP=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={wipAccount}
          label={t('WIP Accounting Class')}
          Required={true}
          onSelect={handleWIPAccount}
          endPoint={'/workOrder/wip_accounting/'}
          responseKey={'WIP_ACCOUNTING'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_WIP_ACCOUNTING=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={department}
          label={t('Department')}
          onSelect={handleDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={departmentDescription}
          label={t('Department Description')}
          onChangeText={handleDepartmentDescription}
          editable={false}
          multiline={true}
          textInputStyle={{
            height: height,
          }}
          onContentSizeChange={event => {
            setHeight(event.nativeEvent.contentSize.height);
          }}
        />
        <TextInputField
          value={assetDescription}
          label={t('Asset Description')}
          // onChangeText={handleDescription}
          editable={false}
          multiline={true}
          textInputStyle={{
            height: hp(14),
            maxHeight: hp(14),
          }}
          // onContentSizeChange={(event) => {
          //   setHeight(event.nativeEvent.contentSize.height);
          // }}
        />
        <DateAndTime
          label={t('Scheduled Start Date')}
          onSelect={handleStartDate}
          defaultValue={startDate ? startDate : initialDateTime}
        />
        <DateAndTime
          label={t('Scheduled Completion Date')}
          onSelect={handleCompletionDate}
          defaultValue={completionDate ? completionDate : initialDateTime}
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
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        {/* <SelectBox
          value={assetActivity}
          label={t('Asset Activity')}
          onSelect={handleAssetActivity}
          endPoint={'/workOrder/get_asset_activity/'}
          responseKey={'GET_ASSET_ACTIVITY'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_ACTIVITY=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        /> */}
        {/* <SelectBox
          value={firm}
          label={t('Firm')}
          onSelect={handleFirm}
          endPoint={'/workOrder/list_of_firm/'}
          responseKey={'LIST_OF_FIRM'}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        /> */}
        <SelectBox
          value={status}
          label={t('Status')}
          onSelect={handleStatus}
          endPoint={'/workOrder/list_of_status_wo/'}
          responseKey={'LIST_OF_STATUS_WO'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={workOrderType}
          label={t('Work Order Type')}
          Required={true}
          onSelect={handleWorkOrderType}
          endPoint={'/workOrder/work_order_type/'}
          responseKey={'WORK_ORDER_TYPE'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={shutdownType}
          label={t('Shutdown Type')}
          onSelect={handleShutdownType}
          endPoint={'/workOrder/shutdown_type/'}
          responseKey={'SHUTDOWN_TYPE'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={priority}
          label={t('Priority')}
          onSelect={handlePriority}
          endPoint={'/workReq/list_of_priority/'}
          responseKey={'LIST_OF_PRIORITY'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <View style={{flexDirection: 'row', gap: 10}}>
          <TouchableOpacity onPress={selectDoc}>
            <View style={styles.attachmentContainer}>
              <Icon
                name="cloud-upload"
                size={30}
                color="#008AA9"
                style={{marginLeft: 5, marginTop: 10}}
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
          <View style={{marginTop: hp(5.5)}}>
            <Text style={{fontSize: fontScale(14), color: '#008AA9'}}>
              {docName?.FileName}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginBottom: hp(2),
            justifyContent: 'space-around',
            alignItems: 'center',
          }}>
          <CommonButton
            onPress={HandleCreateWorkOrder}
            label={t('Create')}
            btnField="isNotCancelBtn"
          />
          <CommonButton
            label={t('Cancel')}
            btnField="isCancelBtn"
            onPress={handleCancelButton}
          />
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
  },
});

export default AddEditWorkOrder;
