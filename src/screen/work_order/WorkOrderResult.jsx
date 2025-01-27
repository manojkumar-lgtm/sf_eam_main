import { View, Text, StyleSheet,TouchableOpacity } from 'react-native'
import React,{useEffect,useState, useCallback,useRef} from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId,getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError,ToastSuccess } from '../../utils/Utils';
import Icon from 'react-native-vector-icons/Entypo';
import SelectBox from '../../components/SelectBox';
import { fontScale, hp, wp } from '../../constants/Styles';
import CommonButton from '../../components/CommonButton';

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
 console.log('route =====> ',route.params)

  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [workOrderDetail,setWorkOrderDetails ] = useState('');
  const [assetWorkOrders, setAssetWorkOrders]= useState('');
  const [status, setStatus] = useState(route.params.data.STATUS);
  const [statusID, setStatusID] = useState(route.params.data.STATUS_TYPE);
  const [editStatusFlag, setEditStatusFlag] = useState(false);
  const [workOrderType, setWorkOrderType] = useState(route.params.data.WORK_ORDER_TYPE_DESC);
  const [workOrderTypeID, setWorkOrderTypeID] = useState(route.params.data.WORK_ORDER_TYPE);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [editWOTypeFlag, setEditWOTypeFlag] = useState(false);
  

  const details = [
    { title: 'Work Order', key: 'WIP_ENTITY_NAME' },
    // { title: 'Work Order Id', key: 'WIP_ENTITY_ID' },
    { title: 'Asset Number', key: 'ASSET_NUMBER' },
    { title: 'Department', key: 'OWNING_DEPARTMENT_CODE' },
    { title: 'Description', key: 'DESCRIPTION'},
    { title: 'Asset Group', key: 'ASSET_GROUP' },
    { title: 'Status', key: 'STATUS' },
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

const handleEditStatusFlag = () => {
  setEditStatusFlag(true);
}

const handleStatus = option => {
  setIsDropdownOpen(false);
  setStatus(option.WORK_ORDER_STATUS);
  setStatusID(option.STATUS_ID);
};

const handleEditWOTypeFlag = () => {
  setEditWOTypeFlag(true);
}

const handleWorkOrderType = option => {
  setIsDropdownOpen(false);
  setWorkOrderType(option.MEANING);
  setWorkOrderTypeID(option.LOOKUP_CODE);
};

const handleClear = () => {
  setEditWOTypeFlag(false);
  setEditStatusFlag(false);
}

const handleUpdate = async () => {

  setIsloading(true);
  const baseURL = await AsyncStorage.getItem('instance_url');
  const authCredentials = await getApiAuthCredentials();
  const credentials = await getUserCredentials();
  const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

  const payload = {
    "UPDATE_WO_Input": {
        "InputParameters": {
            "P_WIP_ENTITY_ID": route.params.data.WIP_ENTITY_ID,
            "P_ORG_ID": route.params.data.ORGANIZATION_ID,
            "P_STATUS_TYPE": statusID,
            "P_WORK_ORDER_TYPE": workOrderTypeID,
            "P_USER_NAME": credentials.username,
        }
    }
  }

  try {
    const response = await axios.post(`${baseURL}/workOrder/update_wo/`,
      payload, {
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json'
      },
    });
    console.log('response Completion ', payload, response.data)
    setIsloading(false);
    const { X_STATUS } = response.data.OutputParameters;
    if (response.status === 200 && "S" === X_STATUS) {
      ToastSuccess(t('Success'), t('Successfully updated the Work Order'));
      // navigation.goBack()
      handleClear()
    } else {
      ToastError(t('Error'), t('Failed to updated the Work Order'));
    }
  } catch (error) {
    setIsloading(false);
    ToastError(t('Error'),error.toString());
  }
}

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
        <View key={key} >
          {title != 'Status' && title != 'Work Order Type' && (<View style={styles.textContainer}>
            <Text style={styles.textTitle}>{t(title)}:</Text>
            <Text style={styles.textValue}>{workOrderDetail[key]}</Text>
          </View>)}
            {title === 'Status' && !editStatusFlag && (<View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t(title)}:</Text>
                <Text style={styles.textValue}>{status}</Text>
                <TouchableOpacity
                  onPress={()=> handleEditStatusFlag()}
                  style={{ alignItems: 'center' }}>
                  <Icon name="edit" size={20} color={Colors.BlueLagoon} />
                </TouchableOpacity>
            </View>)}

            {title === 'Status' && editStatusFlag && (<View style={styles.selectBoxContainer}>
              {/* <Text style={styles.textTitle}>{t(title)}:</Text> */}
              <SelectBox
                value={status}
                label={t('Status')}
                onSelect={handleStatus}
                endPoint={'/workOrder/list_of_status_wo/'}
                responseKey={'LIST_OF_STATUS_WO'}
                onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
              />
            </View>)}

            {title === 'Work Order Type' && !editWOTypeFlag && (<View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t(title)}:</Text>
                <Text style={styles.textValue}>{workOrderType}</Text>
                <TouchableOpacity
                  onPress={()=> handleEditWOTypeFlag()}
                  style={{ alignItems: 'center' }}>
                  <Icon name="edit" size={20} color={Colors.BlueLagoon} />
                </TouchableOpacity>
            </View>)}

            {title === 'Work Order Type' && editWOTypeFlag && (<View style={styles.selectBoxContainer}>
              <SelectBox
                value={workOrderType}
                label={t('Work Order Type')}
                onSelect={handleWorkOrderType}
                endPoint={'/workOrder/work_order_type/'}
                responseKey={'WORK_ORDER_TYPE'}
                onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
              />
            </View>)}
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

      {(editStatusFlag || editWOTypeFlag) && 
        <View style={{ flexDirection: 'row', marginVertical: hp(10), justifyContent: 'space-around' }}>
        <CommonButton label={t('Update')} btnField="isNotCancelBtn" onPress={handleUpdate}/>
        <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleClear} />
      </View>
      }
      
    </View>
    
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
    paddingRight: 30,
    paddingLeft: 30
  },

  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },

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

  selectBoxContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    // marginVertical: 5,
  },
});

export default WorkOrderResult;