import { View, Text, StyleSheet } from 'react-native'
import React,{useEffect,useState,useCallback,useRef} from 'react'
import Colors from '../../constants/Colors'
import { fontScale } from '../../constants/Styles'
import { useTranslation } from 'react-i18next'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId,getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError,ToastSuccess } from '../../utils/Utils';

const parseResponse = (response,key) => {
  const rows = response.data.OutputParameters.GET_WO_ASSET.Row ;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};
const WorkOrderResult = ({ route }) => {
//  console.log('route',route.params)

  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [workOrderDetail,setWorkOrderDetails ] = useState('');
  const [assetWorkOrders, setAssetWorkOrders]= useState('');
  const details = [
    { title: 'Work Order', key: 'WIP_ENTITY_NAME' },
    // { title: 'Work Order Id', key: 'WIP_ENTITY_ID' },
    { title: 'Asset Number', key: 'ASSET_NUMBER' },
    { title: 'Department', key: 'OWNING_DEPARTMENT_CODE' },
    { title: 'Description', key: 'DESCRIPTION'},
    { title: 'Asset Group', key: 'ASSET_GROUP' },
    { title: 'Status', key: 'WORK_ORDER_STATUS' },
    { title: 'Work Order Type', key: 'WORK_ORDER_TYPE_DESC' },
    { title: 'Priority', key: 'PRIORITY' },
    {title:'Work Request Number',key:'WORK_REQUEST_NUMBER'}
  ];
   useEffect(()=>{
   
  
  const workOrderDetails = route.params.data;
  
  console.log('workOrder Details',route.params.from)
  if(workOrderDetails)
  {
    setWorkOrderDetails(workOrderDetails)  
  }
  if(route.params.from === 'VIEW_ASSET' )
  {
    console.log('get work orders**',route.params.from)
    getWorkOrders(workOrderDetails.ASSET_NUMBER)
  }

},[])

const getWorkOrders = async (assetNumber) => {
  console.log('assetNumber',assetNumber)
  setIsloading(true);
  const baseURL = await AsyncStorage.getItem('instance_url');
  const authCredentials = await getApiAuthCredentials();
  const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
  const orgIDData = await getOrgId();
  const orgIDString = JSON.parse(orgIDData.orgID);
  const orgID = orgIDString.map(org => org.ORG_ID);
  
 console.log('url',`${baseURL}/viewAssets/get_wo_asset/?P_ORGANIZATION_ID=${orgID[0]}&P_ASSET_NUMBER=${assetNumber}`)
  try {
    const response = await axios.get(`${baseURL}/viewAssets/get_wo_asset/?P_ORGANIZATION_ID=${orgID[0]}&P_ASSET_NUMBER=${workOrderDetail.ASSET_NUMBER}`,
      {
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        }
      }
    )
      setIsloading(false); 
      console.log('search**',response.data)
     // const parsedData = parseResponse({ data: response.data });
     // console.log('parsedData',parsedData[0])
      // if(response.status === 200)
      // {
      //    setAssetWorkOrders(parsedData[0])
      // }
    //  console.log('get',assetWorkOrders)
          // if(response.status === 200 ){
          //   if()
          //     {
               
          //     }
          //     else{
             
          //     } 
          // }
          // else {
            
          // }
             
  }
  catch (error) {
    setIsloading(false);
    ToastError(t('Error'),error.toString());
  }
};
  

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };

  const startDate = formatDateTime(workOrderDetail.START_DATE);
  const completionDate = formatDateTime(workOrderDetail.COMPLETION_DATE);

  return (
    <View style={styles.container}>
       <CustomProgressBar visible={loading} />
      {details.map(({ title, key }) => (
        <View key={key} style={styles.textContainer}>
          <Text style={styles.textTitle}>{t(title)}:</Text>
          <Text style={styles.textValue}>{workOrderDetail[key]}</Text>
        </View>
      ))}

      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Duration')}:</Text>
        <Text style={styles.textValue}>{parseFloat(workOrderDetail.DURATION_IN_HOURS).toFixed(3)}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Schedule Start Date')}:</Text>
        <Text style={styles.textValue}>{startDate}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Schedule Completion Date')}:</Text>
        <Text style={styles.textValue}>{completionDate}</Text>
      </View>
      {/*<View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Asset Number')}</Text>
        <Text style={styles.textValue}>{workOrderDetail.ASSET_NUMBER}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Department')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.OWNING_DEPARTMENT}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Description')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.DESCRIPTION}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Asset Group')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.ASSET_GROUP}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Status')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.STATUS}</Text>
      </View> */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20
  },
  textContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },

  textTitle: {
    fontSize: fontScale(12),
    color: Colors.Black,
    width: '50%',
    fontFamily: 'Mulish-Bold',
  },
  textValue: {
    fontSize: fontScale(12),
    color: Colors.Black,
    width: '50%',
    textAlign: 'left',
    fontFamily: 'Mulish-Bold',
  },
})

export default WorkOrderResult;