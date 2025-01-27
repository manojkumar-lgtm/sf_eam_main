import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/Foundation';
import { fontScale, hp, wp } from '../../constants/Styles';
import CommonButton from '../../components/CommonButton';
import {getApiAuthCredentials,getOrgId,getPersonId} from '../../StoreData/Storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';

const parseResponse = (response,key) => {
  const rows = response.data.OutputParameters[key].Row ;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const SearchWorkOrdersListPage = ({ navigation, route }) => {
  const [processedStartDate, setProcessedStartDate] = useState("");
  const [processedCompletionDate,setProcessedCompletionDate] = useState("")
  const [workOrders, setWorkOrders] = useState('');
  // const [fromWorkOrder, setFromWorkOrder] = useState(route.params.from === "WORK_ORDER");
  const fromWorkOrder  = (route.params.from === "WORK_ORDER");
  const {OutPutKey} = route.params;
  const fromMenu = route.params.from;
 // const parsedData = parseResponse({ data: route.params.data }, OutPutKey); 
  const [parsedData, setParsedData] = useState(parseResponse({ data: route.params.data }, OutPutKey));
  const [loading,  setIsloading] = useState(false);

  useEffect(()=>{
    setParsedData(parseResponse({ data: route.params.data }, OutPutKey))
  },[route.params.data])

  const { t, i18n } = useTranslation();
 // console.log('parsed Data Work Orders',parsedData[0]) 
  const goToWorkOrderDetails = async (data) => {
    if(fromMenu === "WORK_ORDER") {
      console.log("DATA =====> ",data);
      navigation.navigate('Work Order Details', { data,"from":fromMenu });
    }

    if(fromMenu === "ADD_OPERATION") {
      navigation.navigate('Operation Details', { data });
    }

    if(fromMenu === "WORK_ORDER_COMPLETION") {
      navigation.navigate('Work Order Completion', { data });
    }

    if(fromMenu === "ADD_MATERIAL") {
      navigation.navigate('Work Order Add Material', { data,"from":fromMenu });
    }

  };
  const loadWorkOrderRequestSearchScreen = () => {
    navigation.navigate('Search Request',{ parsedData });
  };
  
  const loadWorkOrderSearchScreen = () => {
    navigation.navigate('Search Work Order',fromMenu);
  };

  const GoToCreateWorkOrderPage = () => {
    console.log('data',parsedData)
   navigation.navigate('Create Work Order',{parsedData});
  };
  
  
  const formatDate = (dateString) => {
    // console.log('datestring',dateString)
    const dateObject = new Date(dateString);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };
  
  const handleFetchWorkOrders = async (plannedType) => {  
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const orgIDData = await getOrgId();
    const orgIDString = JSON.parse(orgIDData.orgID);
    const orgID = orgIDString.map(org => org.ORG_ID);
    const personIDData = await getPersonId();
    const isDraftStatus = (fromMenu === "WORK_ORDER_COMPLETION") ? 'P_WO_OPR=N': 'P_WO_OPR=Y';
    try {
      const response = await axios.get(`${baseURL}/workOrder/get_work_order/?P_ORGANIZATION_ID=${orgID[0]}&P_PERSON_ID=${personIDData.personID}&P_PLANNED=${plannedType}&${isDraftStatus}
`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )
      setIsloading(false);
      const Data = response.data;
      const { GET_WORK_ORDER } = response.data.OutputParameters;
      console.log('url',`${baseURL}/workOrder/get_work_order/?P_ORGANIZATION_ID=${orgID[0]}&P_PERSON_ID=${personIDData.personID}&P_PLANNED=${plannedType}`)

      if (response.status === 200) {
        if (GET_WORK_ORDER === null) {
          ToastError(t('Error'),t("No data found"));
          setParsedData([]);
        }
        else {
          const newParsedData = parseResponse({ data: Data }, OutPutKey); 
          console.log('newParsedData',newParsedData[0])
          setParsedData(newParsedData);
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
  };
  
  return (
    <View style={{ flex: 1,  backgroundColor:Colors.white, }}>
      <CustomProgressBar visible={loading} />
      <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
          }}>
          <CommonButton
            label={t('Preventive')}
            btnField="isNotCancelBtn"
            onPress={()=>handleFetchWorkOrders('Preventive')}
          />
          <CommonButton
            label={t('Corrective')}
            btnField="isNotCancelBtn"
            onPress={()=>handleFetchWorkOrders('')}
          />
        </View>
      <ScrollView style={{flex:1,backgroundColor:Colors.white,marginBottom:hp(2)}} 
       showsVerticalScrollIndicator={false}
       contentContainerStyle= {{paddingBottom:hp(7)}}>
        
        <View style={styles.container}>
          {parsedData.map((item, index) => (
            <TouchableOpacity key={index}
              onPress={() => goToWorkOrderDetails(item)}
              style={styles.cardContainer}>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Work Order')}:</Text>
                <Text style={styles.textValue}>{item.WIP_ENTITY_NAME}</Text>
              </View>
              {/* <View style={[styles.textContainer, { marginTop: 15 }]}> */}
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Description')}:</Text>
                <Text style={styles.textValue}>  {item.DESCRIPTION} </Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Department')}:</Text>
                <Text style={styles.textValue}>
                  {item.OWNING_DEPARTMENT?item.OWNING_DEPARTMENT:item.OWNING_DEPARTMENT_CODE}
                </Text>
              </View> 
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Status')}:</Text>
                <Text style={styles.textValue}>{item.STATUS}</Text>
              </View>               
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Schedule Start Date')}:</Text>
                <Text style={styles.textValue}>{formatDate(item.START_DATE?item.START_DATE:item.SCHEDULED_START_DATE)} </Text>
              </View>
             
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Schedule Completion Date')}:</Text>
                <Text style={styles.textValue}>{formatDate(item.COMPLETION_DATE?item.COMPLETION_DATE:item.SCHEDULED_COMPLETION_DATE )} </Text>
              </View>
              
              {/* <View style={[styles.textContainer, { marginTop: 15 }]}>
                <Text style={styles.textTitle}>{t('Created By User')}:</Text>
                <Text style={styles.textValue}>  {""}</Text>
              </View>
              */}
             
              {item.PRIORITY === "High Priority" ?
                <Icon
                  name="alert"
                  size={wp(7)}
                  color="red"
                  style={{
                    position: 'absolute',
                    right: wp(4),
                    top: wp(3),
                  }}
                />
                :null}
            </TouchableOpacity>
          ))}
        </View>
      
      </ScrollView>
 
      {fromWorkOrder && (
        <View style={styles.bottomView}>
          {/* {parsedData.map((item, index) => (
            <View> */}
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={()=>loadWorkOrderRequestSearchScreen()}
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
            onPress={()=>GoToCreateWorkOrderPage()}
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
          {/* </View>
          ))} */}
        </View>
      )}



      {!fromWorkOrder && (
        <View style={styles.bottomView}>
          {/* {parsedData.map((item, index) => (
            <View> */}
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={loadWorkOrderSearchScreen}
          >
            <Icon
              name="page-search"
              size={30}
              color="#008AA9"
            />
            <Text style={styles.bottomText}>
              {t("Search Work Order")}
            </Text>
          </TouchableOpacity>

          {/* </View>
          ))} */}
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
  cardContainer: {
    marginTop: 10,
    backgroundColor: Colors.CardBackground2,
    borderRadius: 10,
    borderColor: Colors.BlueLagoon,
    borderWidth: 1,
    padding: 15,

  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 3,
  },

  textTitle: {
    fontSize: fontScale(11),
    color: Colors.Black,
    width: '35%',
    fontFamily: 'Mulish-Bold',
  },
  textValue: {
    fontSize: fontScale(11),
    color: Colors.Black,
    width: '65%',
    textAlign: 'left',
    fontFamily: 'Mulish-Bold',
  },
  icon: {
    position: 'absolute',
    top: wp(3),
    right: wp(3),
  },
  bottomView: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  bottomText: {
    color: 'black',
    fontSize: fontScale(14),
    fontFamily: 'Mulish-Medium'
  }
});

export default SearchWorkOrdersListPage;
