import { View, Text, StyleSheet,TouchableOpacity } from 'react-native'
import React, { useState,useEffect } from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import DateAndTime from '../../components/DateAndTime';
import TextInputField from '../../components/TextInputField';
import axios from 'axios';
// import {useNavigation} from '@react-navigation/native';
import {  getUserCredentials,getOrgId } from '../../StoreData/Storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';


const SearchWorkOrderRequest = ({navigation}) => {
  // const navigation = useNavigation();
    const {t, i18n} = useTranslation();
    const [loading, setIsloading] = useState(false);
    const [assetType, setAssetType] = useState('');
    const [department, setDepartment] = useState('');
    const [assetGroup, setAssetGroup] = useState('');
    const [assetNumber, setAssetNumber] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [requestNumber, setRequestNumber] = useState('');
    const [orgId, setOrgId]   = useState('');
    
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

    const handleAssetType = (option) => {
      setAssetType(option.MEANING);
    };
  
    const handleSelectDepartment = (option) => {
      setDepartment(option.DEPARTMENT_CODE);
    };

    const handleAssetGroup = (option) => {    
      setAssetGroup(option.SEGMENT1);
    };

    const handleAssetNumber = (option) => {  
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
    }

    const handleCancelButton = () => {
      navigation.navigate('Search Work Order');
    }

    const getWorkOrderResults = async() => {
      setIsloading(true);
      const baseURL = await AsyncStorage.getItem('instance_url');
      const credentials = await getUserCredentials();
      const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);     
      try{
        //?P_ORGANIZATION_ID=3201&P_ASSET_TYPE=${assetType}&P_DEPARTMENT_CODE=${department}&P_ASSET_NUMBER=${assetNumber}&P_REPORTED_DATE=${dateFrom}&P_EXP_RESOLUTION_DATE=${dateTo}&P_REQUEST_NUMBER=${requestNumber}
      // ?P_ORGANIZATION_ID=3201&P_ASSET_TYPE=Capital&P_DEPARTMENT_CODE=ENDO DIAB&P_ASSET_NUMBER=THAG00707&P_REPORTED_DATE=&P_EXP_RESOLUTION_DATE=&P_REQUEST_NUMBER=4325121
        const webserviceURL = `${baseURL}/workOrder/work_request_search_wo/?P_ORGANIZATION_ID=3201&P_ASSET_TYPE=${assetType}&P_DEPARTMENT_CODE=${department}&P_ASSET_NUMBER=${assetNumber}&P_REPORTED_DATE=${dateFrom}&P_EXP_RESOLUTION_DATE=${dateTo}&P_REQUEST_NUMBER=${requestNumber}`;
        console.log("Work Order Request URL =====> ", webserviceURL);
        const response = await axios.get(webserviceURL,
          {
            headers:{
              'Authorization': authHeader,
              'Content-Type': 'application/json'
            }
          }      
        )
        const Data = response.data
        setIsloading(false);
        navigation.navigate('Request',{Data});
      }
       catch (error){
        setIsloading(false);
        ToastError("Error", error);
       };   
      };
      const goToCreateWorkOrder = ()=>{
        navigation.navigate('Create Work Order');
      }

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading}/>
          <SelectBox
           label={t('Asset Type')}
            value={assetType} 
            onSelect={handleAssetType}
            endPoint={"/workReq/asset_type/"}
            responseKey = {"ASSET_TYPE"}
          />

          <SelectBox 
            value={department} 
            label={t('Department')} 
            onSelect={handleSelectDepartment}
            endPoint={"/workReq/assigned_dep/"}
            responseKey = {"ASSIGNED_DEP"}
            OrgId = {`?P_ORGANIZATION_ID=3201&P_DEPARTMENT=`}
          />
          <SelectBox   
            value={assetGroup}
            label={t('Asset Group')} 
            onSelect={handleAssetGroup} 
            endPoint={"/workOrder/get_asset_group/"}
            responseKey = {"GET_ASSET_GROUP"}
            OrgId = {`?P_ORGANIZATION_ID=3201&P_ASSET_GROUP=`}
            //isRequired="Required"
          />
          <SelectBox   
            value={assetNumber}
            label={t("Asset Number")} 
            onSelect={handleAssetNumber} 
            endPoint={"/workReq/asset_number/"}
            responseKey = {"ASSET_NUMBER"}
            OrgId = {`?P_ORGANIZATION_ID=3201&P_ASSET_NUMBER=`}
          />

          <DateAndTime
            label={t("Reported Date From")} 
            onSelect={handleDateFrom}
          />

          <DateAndTime 
            label={t("To")} 
            onSelect={handleDateTo}
          />

          <TextInputField
          value={requestNumber}
            label={t("Request Number")} 
            onChangeText={handleRequestNumber}
          />     

          <View style={{flexDirection: 'row',justifyContent:'space-around',marginTop:20}}>
              <CommonButton label={t('Search')} btnField="isNotCancelBtn" onPress={getWorkOrderResults}/>
            <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton}/>
          </View>
         
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        padding:20
    }
})

export default SearchWorkOrderRequest;