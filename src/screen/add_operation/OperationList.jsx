import { View, Text, StyleSheet, TouchableOpacity,ScrollView} from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/AntDesign';
import { fontScale,hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId, getPersonId,getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';


const parseResponse = (response) => {
//  console.log("PARSE RESPONSE ===> ", response);
  const rows = response.data.OutputParameters.LIST_OF_OPERATIONS.Row;
  console.log('rows',rows)
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};


const OperationList = ({ navigation, route }) => {
   console.log('Operation Details Route',route.params.data);
  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  // const [orgId, setOrgId] = useState('');
  // const [personId, setPersonId] = useState('');
  const [operationData, setOperationData] = useState([]);
  
  
  useEffect(() => {
    // getOrgID();
    // getPersonID();
    getOperationList(route.params.data.WIP_ENTITY_NAME);
  }, []);

  // const getOrgID = async () => {
  //   const orgIDData = await getOrgId();
  //   // if (orgIDData) {
  //   const orgIDString = JSON.parse(orgIDData.orgID);
  //   const orgID = orgIDString.map(org => org.ORG_ID);
  //   setOrgId(orgID);
  //   // }
  //   // else {setOrgId(''); }
  // };

  // const getPersonID = async () => {
  //   const personIDData = await getPersonId();
  //   if (personIDData) {
  //     setPersonId(personIDData.personID);
  //   }
  //   else { setPersonId('');}
  // };

  const getOperationList = async(workOrder) => { //490290
  
     
    setIsloading(true);
    const orgIDData = await getOrgId();
    const orgIDString = JSON.parse(orgIDData.orgID);
    const orgID = orgIDString.map(org => org.ORG_ID);
    // setOrgId(orgID[0]);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const credentials = await getUserCredentials();
      
    let user=credentials.username
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    let pFlag = "E";
    const isStore = await AsyncStorage.getItem('IS_STORE_RESP');
    (isStore === 'Y') ? pFlag = "M" : pFlag = "E";
    console.log("URL ===>", orgID[0], `${baseURL}/woOpraction/list_of_operations/?P_ORGANIZATION_ID=${orgID[0]}&P_WORK_ORDER_NUMBER=${workOrder}&P_OPERATION_SEQ_NUM=&P_USER_NAME=${user}&P_FLAG=${pFlag}`);
    try {
      const response = await axios.get(`${baseURL}/woOpraction/list_of_operations/?P_ORGANIZATION_ID=${orgID[0]}&P_WORK_ORDER_NUMBER=${workOrder}&P_OPERATION_SEQ_NUM=&P_USER_NAME=${user}&P_FLAG=${pFlag}`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )

      console.log("OPERATION RESPONSE ===>** ",response.data);
      setIsloading(false);
     const {LIST_OF_OPERATIONS} = response.data.OutputParameters
    console.log('list of operat',LIST_OF_OPERATIONS)
      if(response.status == 200) {
        if(LIST_OF_OPERATIONS !== null)
        { 
           setOperationData(parseResponse(response));
        }
       else {
          console.log("NO DATA FOUND ========");
           setOperationData(LIST_OF_OPERATIONS)
           console.log('opraiton list ',operationData)
        }
        
      } else {
        ToastError(t('Error'),t('Failed to get operations'));
      }
      
      // navigation.navigate(navigateTo, { "data": response.data, "from": navigatedFrom });

    }
    catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }
  }

  const handleAddOperation = () => {
    setIsloading(true)
    navigation.navigate('Work Order Add Operation',{"from":"OPERATION_DETAILS"});
    setIsloading(false)
  };
  
  const GoToOperationResultPage = () => {
    navigation.navigate('BottomTab')
  };
  
  const handleDetails = (data, workOrderData) => {
    navigation.navigate('Operation Result', { data, workOrderData});
  };

  return (
    <View style={styles.container}>
    <ScrollView showsVerticalScrollIndicator={false}>
      <View >
      <CustomProgressBar visible={loading} />
      
      { operationData !== null? (operationData.map((item, index) => (        
      <TouchableOpacity
        onPress={()=>handleDetails(item, route.params.data)} key={index}
        style={styles.cardContainer}>
          <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}:</Text>
          <Text style={styles.textValue}>{item.WORK_ORDER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('WO Description')}:</Text>
          <Text style={styles.textValue}>{item.WO_DESC}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Number')}:</Text>
          <Text style={styles.textValue}>{item.OPERATION_NUMBER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Operation Description')}:</Text>
          <Text style={styles.textValue}>{item.OP_DESC}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department')}:</Text>
          <Text style={styles.textValue}>{item.DEPARTMENT_CODE}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
          <Text style={styles.textValue}>{item.ASSET_NUMBER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Description')}:</Text>
          <Text style={styles.textValue}>{item.ASSET_DESCRIPTION}</Text>
        </View>
        {item.OPERATION_COMPLETED === "Y" ?
          <Icon
            name="checkcircleo"
            size={wp(7)}
            color="green"
            style={{
              position: 'absolute',
              right: wp(4),
              top: wp(3),
            }}
          />
          :null}
        
      </TouchableOpacity>
     
    ))):(<TouchableOpacity onPress={handleAddOperation} style ={{justifyContent: 'flex-end', alignItems: 'flex-end',marginTop:hp(70)}} >
    <Icon name="pluscircle" size={50}  color={'#008AA9'} />
  </TouchableOpacity>)}
     
      {/* <View style={{ flexDirection: 'row', position: 'absolute', bottom: 10, left: 0, right: 0, alignSelf: 'center', justifyContent: 'center' }}>
        <TouchableOpacity onPress={GoToSearchWorkOrderPage} style={{ alignItems: 'center', }}>
          <Icon name='page-search' size={30} color="#008AA9" />
          <Text style={{ color: 'black', fontSize: fontScale(14), textAlign: 'center' }}>{t('Search')}</Text>
        </TouchableOpacity>
      </View> */}
      </View>
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: Colors.white,
  },
  cardContainer: {
    marginTop: 10,
    backgroundColor: Colors.CardBackground2,
    borderRadius: 10,
    borderColor: Colors.BlueLagoon,
    borderWidth: 1,
    padding: 15,
    shadowColor: Colors.BlueLagoon,
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 5,
    },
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
});

export default OperationList;
