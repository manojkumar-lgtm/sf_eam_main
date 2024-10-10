import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState, useEffect } from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import TextInputField from '../../components/TextInputField';
import axios from 'axios';
import { getUserCredentials, getOrgId,getApiAuthCredentials } from '../../StoreData/Storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';
import { hp } from '../../constants/Styles'


const SearchWorkOrderRequest = ({ navigation, route }) => {
  console.log('Search Request route*****', route);
  const navigatedFrom = route.params;
  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [assetType, setAssetType] = useState('');
  const [department, setDepartment] = useState('');
  const [assetGroup, setAssetGroup] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [requestNumber, setRequestNumber] = useState('');
  const [orgId, setOrgId] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [initialDateTime, setInitialDateTime] = useState('');

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID);
      }
      else { setOrgId(''); }
    };
    const formattedDate = formatDate();
  //  setInitialDateTime(formattedDate);
    getOrgID();
  }, []);

  const handleAssetType = (option) => {
    setIsDropdownOpen(false);
    // console.log("ASSET TYPE ===>", option);
    setAssetType(option.MEANING);
  };
  const handleSelectDepartment = (option) => {
    setIsDropdownOpen(false);
    setDepartment(option.DEPARTMENT_CODE);
  };
  const handleAssetGroup = (option) => {
    setIsDropdownOpen(false);
    setAssetGroup(option.SEGMENT1);
  };
  const handleAssetNumber = (option) => {
    setIsDropdownOpen(false);
    setAssetNumber(option.INSTANCE_NUMBER);
  };
  const handleDateFrom = date => {
    setDateFrom(date);
  };
  const handleDateTo = date => {
    setDateTo(date);
  };
  const handleRequestNumber = requestNumber => {
    setRequestNumber(requestNumber);
  };
  const handleCancelButton = () => {
    navigation.goBack();
  };
  const getWorkOrderResults = async () => {
    if(requestNumber !== "")
      {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const reportedDate = dateFrom.split(" ")[0];
    console.log('search wo request', `${baseURL}/workOrder/work_request_search_wo/?P_ORGANIZATION_ID=${orgId}&P_ASSET_TYPE=${assetType}&P_DEPARTMENT_CODE=${department}&P_ASSET_NUMBER=${assetNumber}&P_REPORTED_DATE=${reportedDate}&P_REQUEST_NUMBER=${requestNumber}`)
    try {
      const webserviceURL = `${baseURL}/workOrder/work_request_search_wo/?P_ORGANIZATION_ID=${orgId}&P_ASSET_TYPE=${assetType}&P_DEPARTMENT_CODE=${department}&P_ASSET_NUMBER=${assetNumber}&P_REPORTED_DATE=${reportedDate}&P_REQUEST_NUMBER=${requestNumber}`;
      console.log("WEBSERVICE URL ===> ", webserviceURL);
      const response = await axios.get(webserviceURL,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )
      setIsloading(false);
      const Data = response.data;
      const { WORK_REQUEST_SEARCH_WO } = response.data.OutputParameters;
      console.log('request search**', WORK_REQUEST_SEARCH_WO)
      if (response.status === 200) {
        if (WORK_REQUEST_SEARCH_WO === null) {
          ToastError(t('Error'),t('No data found'));
        }
        else {
          navigation.navigate('Request', { "data": Data, "from": navigatedFrom, "OutPutKey": "WORK_REQUEST_SEARCH_WO" });
        }
      }
      else {
        ToastError(t('Error'));
      }
    }
    catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }}
    else{
    ToastError(t('Error'),t('Please Enter Request Number'));
    }
  };
  // const goToCreateWorkOrder = () => {
  //   navigation.navigate('Create Work Order');
  // }
  const formatDate = () => {
    const date = new Date();
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View scrollEnabled={!isDropdownOpen}>
        <SelectBox
          label={t('Asset Type')}
          value={assetType}
          onSelect={handleAssetType}
          endPoint={"/workReq/asset_type/"}
          responseKey={"ASSET_TYPE"}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={department}
          label={t('Department')}
          onSelect={handleSelectDepartment}
          endPoint={"/workReq/assigned_dep/"}
          responseKey={"ASSIGNED_DEP"}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={assetGroup}
          label={t('Asset Group')}
          onSelect={handleAssetGroup}
          endPoint={"/workOrder/get_asset_group/"}
          responseKey={"GET_ASSET_GROUP"}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_GROUP=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          onSelect={handleAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <DateAndTime
          label={t("Reported Date From")}
          onSelect={handleDateFrom}
      //   defaultValue={initialDateTime}
        />
        {/* <DateAndTime
          label={t("To")}
          onSelect={handleDateTo}
       //   defaultValue={initialDateTime}
        /> */}
        <TextInputField
          value={requestNumber}
          label={t("Request Number")}
          onChangeText={handleRequestNumber}
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: hp(3) }}>
          <CommonButton label={t('Search')} btnField="isNotCancelBtn" onPress={getWorkOrderResults} />
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20
  }
})

export default SearchWorkOrderRequest;