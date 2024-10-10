import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Foundation';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import Colors from '../../constants/Colors';
import { fontScale, hp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId,getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';

const SearchWorkOrder = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [workOrder, setWorkOrder] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [orgId, setOrgId] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigatedFrom = route.params;
  const [initialDateTime, setInitialDateTime] = useState('');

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
    const formattedDate = formatDate();
    setInitialDateTime(formattedDate);

    getOrgID();
  }, []);

  const handleInputWorkOrder = workOrderNumber => {
    setWorkOrder(workOrderNumber);
  };

  const handleSelectAssetNumber = option => {
    setIsDropdownOpen(false);
    setAssetNumber(option.INSTANCE_NUMBER);
  };

  const handleSelectDepartment = option => {
    setIsDropdownOpen(false);
    setDepartment(option.DEPARTMENT_CODE);
  };

  const handleStatus = option => {
    setIsDropdownOpen(false);
    setStatus(option.WORK_ORDER_STATUS);
  };

  const handleInputDateFrom = date => {
    setDateFrom(date);
  };

  const handleInputDateTo = date => {
    setDateTo(date);
  };

  const loadWorkOrderRequestSearchScreen = () => {
    navigation.navigate('Search Request');
  };
  const GoToCreateWorkOrderPage = () => {
    navigation.navigate('Create Work Order');
  };
  const handleCancelButton = () => {
    navigation.goBack();
  };
  const getSearchWorkOrder = async () => {
    if(workOrder !== "")
    {
      setIsloading(true);
      const baseURL = await AsyncStorage.getItem('instance_url');
      const authCredentials = await getApiAuthCredentials();
      const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
       console.log('url work search', `${baseURL}/woOpraction/work_order_search/?P_ORGANIZATION_ID=${orgId}&P_WORK_ORDER=${workOrder}&P_ASSET_NUMBER=${assetNumber}&P_START_DATE=${dateFrom}&P_TO_DATE=${dateTo}&P_DEPARTMENT=${department}&P_STATUS=${status}`)
      try {
        const response = await axios.get(`${baseURL}/woOpraction/work_order_search/?P_ORGANIZATION_ID=${orgId}&P_WORK_ORDER=${workOrder}&P_ASSET_NUMBER=${assetNumber}&P_START_DATE=${dateFrom}&P_TO_DATE=${dateTo}&P_DEPARTMENT=${department}&P_STATUS=${status}`,
          {
            headers: {
              'Authorization': authHeader,
              'Content-Type': 'application/json'
            }
          }
        )
        // console.log('response search work Order' ,response.data.OutputParameters.WORK_ORDER_SEARCH)
        setIsloading(false);
        const Data = response.data;
        const { WORK_ORDER_SEARCH } = response.data.OutputParameters;
        console.log('search**', Data, WORK_ORDER_SEARCH)
        if (response.status === 200) {
          if (WORK_ORDER_SEARCH === null) {
            ToastError("No data found");
          }
          else {
            navigation.navigate('Work Orders', { "data": Data, "from": navigatedFrom, "OutPutKey": "WORK_ORDER_SEARCH" });
          }
        }
        else {
          ToastError(t('Error'));
        }
  
      }
      catch (error) {
        setIsloading(false);
        ToastError(t('Error'),error.toString());
      }
    }
    else{
      ToastError(t('Error'),t('Please Enter Work order'));
    }
   
  };
  const formatDate = () => {
    const date = new Date();
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };
  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View scrollEnabled={!isDropdownOpen}>
        <TextInputField
          label={t('Work Order')}
          value={workOrder}
          onChangeText={handleInputWorkOrder}
        />
        <SelectBox
          label={t('Asset Number')}
          value={assetNumber}
          onSelect={handleSelectAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <DateAndTime
          label={t('Start Date From')}
          onSelect={handleInputDateFrom}
        // defaultValue={initialDateTime}
        />
        <DateAndTime
          label={t('To')}
          onSelect={handleInputDateTo}
        //  defaultValue={initialDateTime}
        />
        <SelectBox
          label={t('Department')}
          value={department}
          onSelect={handleSelectDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={status}
          label={t('Status')}
          onSelect={handleStatus}
          endPoint={'/workOrder/list_of_status_wo/'}
          responseKey={'LIST_OF_STATUS_WO'}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: hp(2),
          }}>
          <CommonButton
            label={t('Search')}
            btnField="isNotCancelBtn"
            onPress={getSearchWorkOrder}
          />
          <CommonButton
            label={t('Cancel')}
            btnField="isCancelBtn"
            onPress={handleCancelButton}
          />
        </View>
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
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,

  },
  bottomText: { color: 'black', fontSize: fontScale(14), fontFamily: 'Mulish-Medium' }
});

export default SearchWorkOrder;
