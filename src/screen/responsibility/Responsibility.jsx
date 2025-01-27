import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { fontScale, hp, wp } from '../../constants/Styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { ToastSuccess, ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import { storeResponsibilityData, getResponsibilityData, getIsResetResponsibility, getUserCredentials, storeOrgId, getOrgId,getApiAuthCredentials } from '../../StoreData/Storage';
import {useTranslation} from 'react-i18next';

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
  const rows = response.data.OutputParameters.GET_ORG.Row;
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
 // console.log('parsedData', parsedData);
  const [selectedData, setSelectedData] = useState(null);
  const [loading, setIsloading] = useState(false);
  const {t, i18n} = useTranslation();

  useEffect(() => {
    if(JSON.stringify(parsedData).includes("EAM DSFH 405 Store")) {
      isStoreResponsibility('Y');
    } else {
      isStoreResponsibility('N');
    }
    // const initializeSelectState = async () => {
    //   const storedValue = await getIsResetResponsibility();
    //   if (storedValue === null) {
    //     await storeIsResetResponsibility('false');
    //     setIsSwitchOn(false);
    //   } else {
    //     setIsSwitchOn(storedValue);
    //   }
    //   console.log('Initial getIsResetON/Off', storedValue);
    // };
    // initializeSwitchState();
  }, []);

  const isStoreResponsibility = async(val) => {
    await AsyncStorage.setItem('IS_STORE_RESP', val);
  }

  const handleSelect = async (item,id) => {
    setSelectedData(item);
    const itemData = JSON.stringify(item);
    await storeResponsibilityData(itemData);

    const ResponsiblityData = await getResponsibilityData();
       console.log('Responsibility Stored in Storage **', ResponsiblityData, id)
  };

  const handleArrowClick = async (item) => {
    setIsloading(true);
    //navigation.navigate('Menu');
    const itemData = JSON.stringify(item);
    await storeResponsibilityData(itemData);
    const responsibilityId = item.RESPONSIBILITY_ID;
    const applicationId = item.APPLICATION_ID;
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    try {
      const getOrgWs = await axios.get(`${baseURL}/userDetails/get_org/?P_RESPONSIBILITY_ID=${responsibilityId}&P_RESP_APP_ID=${applicationId}`,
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
      navigation.navigate('Menu');
    }
    catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }
  }

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
        <ScrollView showsVerticalScrollIndicator={false}>
      {parsedData.map((item, index) => (
        <View style={styles.cardContainer} key={index}>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity onPress={() => handleSelect(item,index)} style={{ marginTop: hp(1) }} >
              <Fontisto
                name={selectedData?.RESPONSIBILITY_NAME === item.RESPONSIBILITY_NAME ? 'radio-btn-active' : 'radio-btn-passive'}
                color={Colors.white}
                size={wp(6)}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleArrowClick(item)} style={{ flexDirection: 'row', alignItems: 'flex-start', flexGrow: 1, flexWrap: 'wrap' }} >
              <AntDesign
                name={i18n.language === 'en'?'arrowright':'arrowleft'}
                color={Colors.white}
                size={wp(7)}
                style={styles.icon}
              />
              <Text style={[
                i18n.language === 'en'?styles.cardText:styles.arabicCardText,
                {
                  flexShrink: 1,
                  maxWidth: wp(60),
                  height: wp(12),
                }
              ]}
                // numberOfLines={2}
                ellipsizeMode="tail">{item.RESPONSIBILITY_NAME}</Text>
              <View onPress={() => handleArrowClick(item)}>

              </View>
            </TouchableOpacity>
          </View>


        </View>
      ))}
      </ScrollView>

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
    marginTop: hp(2),
  },
  cardText: {
    fontFamily: 'Mulish-Bold',
    color: Colors.white,
    fontSize: fontScale(16),
    // flexShrink:1,
    flexWrap: 'wrap',
    flexGrow: 2,
    verticalAlign: 'middle',
    marginVertical: 'auto',
    marginLeft:wp(3)
  },
  arabicCardText: {
    fontFamily: 'Mulish-Bold',
    color: Colors.white,
    fontSize: fontScale(16),
    // flexShrink:1,
    flexWrap: 'wrap',
    flexGrow: 2,
    verticalAlign: 'middle',
    marginVertical: 'auto',
    marginLeft:-wp(1)
  },
  icon: {
    position: 'absolute',
    // justifyContent:'flex-end',
    //  alignItems:'flex-end',
    left: wp(65),
    alignSelf: 'center',
    verticalAlign: 'middle',
    marginVertical: 'auto'
  },
});

export default Responsibility;
