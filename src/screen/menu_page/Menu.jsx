import React, {useState, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Card} from 'react-native-paper';
import {SvgXml} from 'react-native-svg';
import {WorkOrderIcon} from '../../assets/images/SvgImages/WorkOrderIcon';
import {WorkRequest} from '../../assets/images/SvgImages/WorkReqIcon';
import {AddOperationIcon} from '../../assets/images/SvgImages/AddOperationIcon';
import {AddMaterialIcon} from '../../assets/images/SvgImages/AddMaterialIcon';
import {WorkOrderCompletionIcon} from '../../assets/images/SvgImages/WorkOrderCompletionIcon';
import {ViewAssetsIcon} from '../../assets/images/SvgImages/ViewAssets';
import Colors from '../../constants/Colors';
import {fontScale, hp, wp} from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getOrgId,
  getPersonId,
  getApiAuthCredentials,
  getResponsibilityData,
} from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import {ToastError} from '../../utils/Utils';

const Menu = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [personId, setPersonId] = useState('');
  let [menuResponse, setMenuResponse] = useState('');

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID);
      } else {
        setOrgId('');
      }
    };
    const getPersonID = async () => {
      const personIDData = await getPersonId();
      if (personIDData) {
        setPersonId(personIDData.personID);
      } else {
        setPersonId('');
      }
    };
    getOrgID();
    getPersonID();
    getRespBasedMenu();
  }, []);

  const parseResponse = response => {
    const rows = response.data.OutputParameters.GET_SCREEN_NAME.Row;
    return rows.map(row => {
      const parsedRow = {};
      row.Column.forEach(column => {
        if (column['@name'] === 'PROMPT') {
          parsedRow[column['@name']] = column['$'];
        }
      });
      return parsedRow;
    });
  };

  const getRespBasedMenu = async () => {
    const getSelectedResp = await getResponsibilityData();
    const data = JSON.parse(getSelectedResp.data);
    // console.log("RESP DATA 12==> ", data.RESPONSIBILITY_ID);

    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);

    try {
      const response = await axios.get(
        `${baseURL}/userDetails/get_screen_name/?P_RESPONSIBILITY_ID=${data.RESPONSIBILITY_ID}`,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      const parsedResponse = parseResponse(response);
      setMenuResponse(JSON.stringify(parsedResponse));
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };

  const getWorkOrders = async (navigateTo, navigatedFrom) => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const isDraftStatus =
      navigatedFrom === 'WORK_ORDER_COMPLETION' ? 'P_WO_OPR=N' : 'P_WO_OPR=Y';
    console.log(
      'GET WORK ORDERS ===> ',
      `${baseURL}/workOrder/get_work_order/?P_ORGANIZATION_ID=${orgId}&P_PERSON_ID=${personId}&P_PLANNED=A&${isDraftStatus}`,
    );
    try {
      const response = await axios.get(
        `${baseURL}/workOrder/get_work_order/?P_ORGANIZATION_ID=${orgId}&P_PERSON_ID=${personId}&P_PLANNED=A&${isDraftStatus}`,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      console.log(
        'RESPONSE ====> ',
        response.data.OutputParameters.GET_WORK_ORDER,
      );
      if (response.data.OutputParameters.GET_WORK_ORDER) {
        navigation.navigate(navigateTo, {
          data: response.data,
          from: navigatedFrom,
          OutPutKey: 'GET_WORK_ORDER',
        });
      } else {
        ToastError(t('Error'), t('No Data Found'));
      }
      // setIsloading(false);
      // navigation.navigate(navigateTo, { "data": response.data, "from": navigatedFrom, "OutPutKey": "GET_WORK_ORDER" });
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };

  // const getAddOperations = async (navigateTo, navigatedFrom) => {
  //   setIsloading(true);
  //   const baseURL = await AsyncStorage.getItem('instance_url');
  //   const credentials = await getUserCredentials();
  //   const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
  //   try {
  //     const response = await axios.get(`${baseURL}/woOpraction/list_of_operations/?P_ORGANIZATION_ID=${orgId}&P_WORK_ORDER_NUMBER=490290&P_OPERATION_SEQ_NUM=`,
  //       {
  //         headers: {
  //           'Authorization': authHeader,
  //           'Content-Type': 'application/json'
  //         }
  //       }
  //     )
  //     setIsloading(false);
  //     navigation.navigate(navigateTo, { "data": response.data, "from": navigatedFrom });

  //   }
  //   catch (error) {
  //     setIsloading(false);
  //     ToastError("Error", error);
  //   }
  // }

  const WorkReq = () => {
    navigation.navigate('Search Work Request');
  };

  const WorkOrder = () => {
    getWorkOrders('Work Orders', 'WORK_ORDER');
  };

  const AddOperation = () => {
    getWorkOrders('Work Orders', 'ADD_OPERATION');
    // getAddOperations("Operation Details", "FROM_ADD_OPERATION");
  };

  const AddMaterial = () => {
    // navigation.navigate('Work Order Add Material');
    getWorkOrders('Work Orders', 'ADD_MATERIAL');
  };

  const WorkOrderCompletion = () => {
    // navigation.navigate('Work Order Completion');
    getWorkOrders('Work Orders', 'WORK_ORDER_COMPLETION');
  };

  const ViewAssets = () => {
    navigation.navigate('View Asset');
  };

  // const renderItem = ({ item, index }) => (
  //   <TouchableOpacity
  //     onPress={item.onPress}
  //     style={[styles.CardDesignStyle, styles.shadow, { marginEnd: index % 2 === 0 ? wp(6) : 0, marginStart: index % 2 === 1 ? wp(6) : 0 }]}>
  //     <View
  //       style={{
  //         alignContent: 'center',
  //         marginTop: 20,
  //         flexDirection: 'column',
  //       }}>
  //       <SvgXml
  //         xml={item.icon}
  //         width={hp(6)}
  //         height={hp(6)}
  //         style={{ alignSelf: 'center' }}
  //       />
  //       <Card.Content>
  //         <Text
  //           variant="bodyMedium"
  //           style={{
  //             marginTop: hp(2),
  //             textAlign: 'center',
  //             fontSize: fontScale(14),
  //             color: '#000000',
  //             fontFamily: 'Mulish-Medium'
  //           }}>
  //           {t(item.title)}
  //         </Text>
  //       </Card.Content>
  //     </View>
  //   </TouchableOpacity>
  // );

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View style={styles.menuContainer}>
        {/* Menu For Work Request */}
        {menuResponse.includes('Work Requests') && (
          <TouchableOpacity
            // onPress={WorkReq}
            //
            style={[styles.CardDesignStyle, styles.shadow]}>
            <View
              style={{
                alignContent: 'center',
                marginTop: 20,
                flexDirection: 'column',
              }}>
              <SvgXml
                xml={WorkRequest}
                width={hp(6)}
                height={hp(6)}
                style={{alignSelf: 'center'}}
              />
              <Card.Content>
                <Text
                  variant="bodyMedium"
                  style={{
                    marginTop: hp(2),
                    textAlign: 'center',
                    fontSize: fontScale(14),
                    color: '#000000',
                    fontFamily: 'Mulish-Medium',
                  }}>
                  {t('Work Request')}
                </Text>
              </Card.Content>
            </View>
          </TouchableOpacity>
        )}

        {/* Menu For Work Order */}
        {menuResponse.includes('Work Orders') && (
          <TouchableOpacity
            onPress={WorkOrder}
            style={[styles.CardDesignStyle, styles.shadow]}>
            <View
              style={{
                alignContent: 'center',
                marginTop: 20,
                flexDirection: 'column',
              }}>
              <SvgXml
                xml={WorkOrderIcon}
                width={hp(6)}
                height={hp(6)}
                style={{alignSelf: 'center'}}
              />
              <Card.Content>
                <Text
                  variant="bodyMedium"
                  style={{
                    marginTop: hp(2),
                    textAlign: 'center',
                    fontSize: fontScale(14),
                    color: '#000000',
                    fontFamily: 'Mulish-Medium',
                  }}>
                  {t('Work Orders')}
                </Text>
              </Card.Content>
            </View>
          </TouchableOpacity>
        )}

        {/* Menu For Operation */}
        {menuResponse.includes('Work Orders') && (
          <TouchableOpacity
            onPress={AddOperation}
            style={[styles.CardDesignStyle, styles.shadow]}>
            <View
              style={{
                alignContent: 'center',
                marginTop: 20,
                flexDirection: 'column',
              }}>
              <SvgXml
                xml={AddOperationIcon}
                width={hp(6)}
                height={hp(6)}
                style={{alignSelf: 'center'}}
              />
              <Card.Content>
                <Text
                  variant="bodyMedium"
                  style={{
                    marginTop: hp(2),
                    textAlign: 'center',
                    fontSize: fontScale(14),
                    color: '#000000',
                    fontFamily: 'Mulish-Medium',
                  }}>
                  {t('Operations')}
                </Text>
              </Card.Content>
            </View>
          </TouchableOpacity>
        )}

        {/* Menu For Material */}
        {menuResponse.includes('Stores') && (
          <TouchableOpacity
            onPress={AddMaterial}
            style={[styles.CardDesignStyle, styles.shadow]}>
            <View
              style={{
                alignContent: 'center',
                marginTop: 20,
                flexDirection: 'column',
              }}>
              <SvgXml
                xml={AddMaterialIcon}
                width={hp(6)}
                height={hp(6)}
                style={{alignSelf: 'center'}}
              />
              <Card.Content>
                <Text
                  variant="bodyMedium"
                  style={{
                    marginTop: hp(2),
                    textAlign: 'center',
                    fontSize: fontScale(14),
                    color: '#000000',
                    fontFamily: 'Mulish-Medium',
                  }}>
                  {t('Add Material')}
                </Text>
              </Card.Content>
            </View>
          </TouchableOpacity>
        )}

        {menuResponse.includes('Work Orders') && (
          <TouchableOpacity
            onPress={WorkOrderCompletion}
            style={[styles.CardDesignStyle, styles.shadow]}>
            <View
              style={{
                alignContent: 'center',
                marginTop: 20,
                flexDirection: 'column',
              }}>
              <SvgXml
                xml={WorkOrderCompletionIcon}
                width={hp(6)}
                height={hp(6)}
                style={{alignSelf: 'center'}}
              />
              <Card.Content>
                <Text
                  variant="bodyMedium"
                  style={{
                    marginTop: hp(2),
                    textAlign: 'center',
                    fontSize: fontScale(14),
                    color: '#000000',
                    fontFamily: 'Mulish-Medium',
                  }}>
                  {t('Work Order Completion')}
                </Text>
              </Card.Content>
            </View>
          </TouchableOpacity>
        )}

        {menuResponse.includes('Assets') && (
          <TouchableOpacity
            onPress={ViewAssets}
            style={[styles.CardDesignStyle, styles.shadow]}>
            <View
              style={{
                alignContent: 'center',
                marginTop: 20,
                flexDirection: 'column',
              }}>
              <SvgXml
                xml={ViewAssetsIcon}
                width={hp(6)}
                height={hp(6)}
                style={{alignSelf: 'center'}}
              />
              <Card.Content>
                <Text
                  variant="bodyMedium"
                  style={{
                    marginTop: hp(2),
                    textAlign: 'center',
                    fontSize: fontScale(14),
                    color: '#000000',
                    fontFamily: 'Mulish-Medium',
                  }}>
                  {t('View Assets')}
                </Text>
              </Card.Content>
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* <FlatList
        style={{ width: '100%', marginTop: hp(3.5) }}
        data={cardList}
        numColumns={2}
        contentContainerStyle={{
          alignContent: 'center',
          alignSelf: 'center',
          paddingHorizontal: 10,
          paddingBottom: 20,
        }}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    // justifyContent: 'space-between',
    // alignItems: 'center'
  },

  menuContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },

  CardLayoutStyle: {
    width: '45%', // Width to fit two items per row with padding
    height: hp(20),
    borderRadius: 10,
    marginVertical: hp(1),
    backgroundColor: Colors.CardBackground,
    // flexDirection: 'row',
    // justifyContent: 'space-between',
  },
  CardDesignStyle: {
    width: hp(18),
    height: hp(20),
    borderRadius: 10,
    marginTop: hp(5),
    paddingTop: 5,
    backgroundColor: Colors.CardBackground,
  },
  shadow: {
    shadowColor: 'black',
    shadowRadius: 10,
    shadowOpacity: 0.1,
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  ArabicCardLayoutStyle: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingTop: hp(3.5),
  },
});
export default Menu;
