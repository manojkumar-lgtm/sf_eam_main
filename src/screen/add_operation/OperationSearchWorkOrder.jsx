import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState,useEffect } from 'react'
import { useSSR, useTranslation } from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import DateAndTime from '../../components/DateAndTime';
import CommonButton from '../../components/CommonButton';
import { hp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials,getOrgId } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';
import Icon from 'react-native-vector-icons/AntDesign';

const OperationSearchWorkOrder = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const OperationWorkOrderResult = () => {
    navigation.navigate('Operation Order Result');
  };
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
  const [workOrder, setWorkOrder] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [startDateFrom, setStartDateFrom] = useState('');
  const [toDate, setToDate] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId]   = useState('');

  const handleWorkOrder = (orderNumber) => {
    setWorkOrder(orderNumber);
  };
  const handleAssetNumber = (option) => {
    setAssetNumber(option.INSTANCE_NUMBER);
  };
  const handleStartDateFrom = (date) => {
    setStartDateFrom(date);
  };
  const handleToDate = (date) => {
    setToDate(date);
  };
  const handleDepartment = (option) => {
    setDepartment(option.DEPARTMENT_CODE);
  };
  const handleStatus = (option) => {
    setStatus(option.MEANING);
  };
  const handleOperationSearch = async() => {
    console.log('search click ')
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    try{
      
       const response = await axios.get(`${baseURL}/woOpraction/work_order_search/?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=04-42058`,
        {
          headers:{
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }       
      )
      const Data = response.data;
      console.log('operation data',Data)
      setIsloading(false);
      navigation.navigate('Operation Order Result',{Data});
    }
     catch (error){
      setIsloading(false);
      ToastError("Error", error);
      // console.log('response catch', error)
     }
  };
  const handleCancel =()=>{
    navigation.navigate('Menu')
  }
  const handleAddOperation =()=>{
    navigation.navigate('Work Order Add Operation');
  }
  return (
    <View style={{ backgroundColor: '#FFFFFF', flex: 1 }}>
      <CustomProgressBar visible={loading}/>
      <View
        style={{
          backgroundColor: '#FFFFFF',
          flex: 1,
          paddingLeft: 20,
          paddingRight: 20,
          marginTop: 15,
        }}>
        <TextInputField
          value={workOrder}
          label={t('Work Order')}
          onChangeText={handleWorkOrder}
        />
        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          onSelect={handleAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
        />

        <DateAndTime
          label={t('Start Date From')}
          onSelect={handleStartDateFrom} />
        <DateAndTime
          label={t('To')}
          onSelect={handleToDate} />

        <SelectBox
          value={department}
          label={t('Department')}
          onSelect={handleDepartment}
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
            />

   
        <View style={{ flexDirection: 'row', marginVertical: hp(5), justifyContent: 'space-around' }}>
          <CommonButton label={t('Search')} btnField="isNotCancelBtn" onPress={handleOperationSearch} />
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancel}/>
        </View> 
        <View>
        <TouchableOpacity onPress={handleAddOperation} >
      <Icon name = "pluscircle" size ={50} style ={{alignSelf:"flex-end",marginRight:hp(3),marginTop:hp(3),marginBottom:hp(2)}} color={'#008AA9'} />
      </TouchableOpacity>
        </View>
       
      </View>
      {/* </ScrollView> */}
    </View>
  )
}

export default OperationSearchWorkOrder