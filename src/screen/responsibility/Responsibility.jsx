import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { fontScale, hp, wp } from '../../constants/Styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import { storeResponsibilityData, getResponsibilityData, getIsResetResponsibility, getUserCredentials, storeOrgId, getOrgId } from '../../StoreData/Storage';
const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_USER_RESP.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const getOrgResponse = (response) => {
  console.log('response Org', response.data)

  const rows = response.data.OutputParameters.GET_ORG.Row;
  console.log('rows', response, rows)
  return rows.map(row => {
    const org = {};
    row.Column.forEach(col => {
      org[col["@name"]] = col["$"];
    });
    return org;
  });
};

const Responsibility = ({ navigation, route }) => {
  const parsedData = parseResponse({ data: route.params.Data });

  const [selectedData, setSelectedData] = useState(null);
  const [loading, setIsloading] = useState(false);

  // useEffect(() => {
  //   const fetchResponsibilityData = async () => {
  //     const responsibilityData = await getResponsibilityData();
  //     if (responsibilityData) {
  //       setSelectedData(responsibilityData);
  //     }
  //   };

  //   fetchResponsibilityData();
  // }, []);
  // const handleClick = async (item) => {
  //   const getIsResetResponse = await getIsResetResponsibility();
  //   console.log('get New res', getIsResetResponse);
  //   setSelectedData(item);
  //   console.log('selectedData ****', item, item.RESPONSIBILITY_NAME);
  //   const itemData = JSON.stringify(item);
  //   await storeResponsibilityData(itemData);
  //   const responsibilityData = await getResponsibilityData();
  //   console.log('Responsibility Stored in Storage **', responsibilityData, );
  // };

  const handleClick = async (item, index) => {
    const getIsResetResponse = await getIsResetResponsibility();
    console.log('get New res', getIsResetResponse)
    setSelectedData(item);
    console.log('selectedData ****', item, item.RESPONSIBILITY_NAME)
    const itemData = JSON.stringify(item);

    await storeResponsibilityData(itemData);
    const ResponsiblityData = await getResponsibilityData();
    console.log('Responsibility Stored in Storage **', ResponsiblityData, JSON.parse(ResponsiblityData.responsibilityData).RESPONSIBILITY_NAME)
  };

  const handleArrowClick = async (item) => {
    console.log('item', item)
    setIsloading(true);
    //  navigation.navigate('Menu');
    const responsibilityId = item.RESPONSIBILITY_ID;
    const applicationId = item.APPLICATION_ID;
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    try {

      const getOrgWs = await axios.get(`${baseURL}/userDetails/get_org/?P_RESPONSIBILITY_ID=51093&P_RESP_APP_ID=426`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      );
      setIsloading(false);
      const getOrgData = getOrgResponse(getOrgWs);
      const itemData = JSON.stringify(getOrgData);
      await storeOrgId(itemData);
      const getOrgID = await getOrgId();
      const orgIDString = JSON.parse(getOrgID.orgID);
      const orgID = orgIDString.map(org => org.ORG_ID);
      console.log('getOrgID', orgID)
    }
    catch (error) {
      setIsloading(false);
      ToastError("Error", error);
    }
  }

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      {parsedData.map((item, index) => (
        <View style={styles.cardContainer} key={index}>
          <TouchableOpacity onPress={() => handleClick(item)} style={{ marginEnd: 10 }}>
            <Fontisto
              name={selectedData?.RESPONSIBILITY_NAME === item.RESPONSIBILITY_NAME ? 'radio-btn-active' : 'radio-btn-passive'}
              color={Colors.white}
              size={wp(6)}
            // style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => handleArrowClick(item)}>
                <Text style={styles.cardText}>{item.RESPONSIBILITY_NAME}</Text>
                <AntDesign
                  name={'arrowright'}
                  color={Colors.white}
                  size={wp(7)}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>
      ))}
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4f99ba',
    borderRadius: 10,
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
    marginTop: 20
  },
  cardText: {
    fontFamily: 'Mulish-Bold',
    color: Colors.white,
    fontSize: fontScale(16),
  },
  icon: {
    position: 'absolute',
    left: wp(65),
    alignSelf: 'center',
  },
});

export default Responsibility;
