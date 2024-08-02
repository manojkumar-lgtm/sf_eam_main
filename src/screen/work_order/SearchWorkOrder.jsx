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
// import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials,getOrgId } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';


const SearchWorkOrder = ({navigation, route}) => {
  // const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [workOrder, setWorkOrder] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [fromWorkOrder, setFromWorkOrder] = useState(false);
  const [orgId, setOrgId]   = useState('');

  useEffect(() => {
    console.log("ROUTE =====> ", route.params);
    setFromWorkOrder(route.params === "FROM_WORK_ORDER");
  }, []);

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

  const handleInputWorkOrder = workOrderNumber => {
    setWorkOrder(workOrderNumber);
  };

  const handleSelectAssetNumber = option => {
    // console.log("OPTIONS  ======>   ",option);
    setAssetNumber(option.INSTANCE_NUMBER);
  };

  const handleSelectDepartment = option => {
    setDepartment(option.DEPARTMENT_CODE);
  };

  const handleStatus = option => {
    setStatus(option.MEANING);
  };

  const handleInputDateFrom = date  => {
    setDateFrom(date);
  };

  const handleInputDateTo = date  => {
    setDateTo(date);
  };

  const loadWorkOrderRequestSearchScreen = () => {
    // navigation.navigate('Request');
    navigation.navigate('Search Request');
  };

  const GoToCreateWorkOrderPage = () => {
    navigation.navigate('Create Work Order');
    console.log('goes');
  };

  const handleCancelButton = () => {
    navigation.navigate('Menu');
  }

  const getSearchWorkOrder = async() => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    try{
      const response = await axios.get(`${baseURL}/woOpraction/work_order_search/?P_ORGANIZATION_ID=${orgId}&P_WORK_ORDER=${workOrder}&P_ASSET_NUMBER=${assetNumber}&P_START_DATE=${dateFrom}&P_TO_DATE=${dateTo}&P_DEPARTMENT=${department}&P_STATUS=${status}`,
        {
          headers:{
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }       
      )
      const Data = response.data;
      console.log('data work order',Data)

      setIsloading(false);
      navigation.navigate('Work Orders',{Data});
    
    }
    
     catch (error){
      setIsloading(false);
      ToastError("Error", error);
      // console.log('response catch', error)


     }
   
  };
  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading}/>
      <TextInputField
        label="Work Order"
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
      />

      <DateAndTime
        label={t('Start Date From')}
        onSelect={handleInputDateFrom}
      />

      <DateAndTime 
        label={t('To')} 
        onSelect={handleInputDateTo} 
      />

      <SelectBox
        label={t('Department')}
        value={department}
        onSelect={handleSelectDepartment}
        endPoint={'/workReq/assigned_dep/'}
        responseKey={'ASSIGNED_DEP'}
        OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
      />

      <SelectBox
        value={status}
        label={t('Status')}
        onSelect={handleStatus}
        endPoint={'/workReq/list_of_status/'}
        responseKey={'LIST_OF_STATUS'}
        // OrgId={'?P_MEANING='}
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

      {fromWorkOrder && (
        <View style={styles.bottomView}>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={loadWorkOrderRequestSearchScreen}
          >
            <Icon
              name="page-search"
              size={30}
              color="#008AA9"
            />
            <Text style={styles.bottomText}>
              {t("Search Request")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={GoToCreateWorkOrderPage}
          >
            <Icon
              name="page-add"
              size={30}
              color="#008AA9"
            />
            <Text style={styles.bottomText}>
              {t("Create Work Order")}
            </Text>
          </TouchableOpacity>
        </View>
      )}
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
    position:'absolute',
    bottom:10,
    left:0,
    right:0,
    
  },
  bottomText:{color: 'black', fontSize: fontScale(14),fontFamily:'Mulish-Medium'}
});

export default SearchWorkOrder;
