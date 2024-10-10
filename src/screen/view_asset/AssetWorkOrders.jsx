import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState, useCallback, useRef } from 'react'
import Colors from '../../constants/Colors'
import { fontScale, wp, hp } from '../../constants/Styles'
import { useTranslation } from 'react-i18next'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId ,getApiAuthCredentials} from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import { useFocusEffect } from '@react-navigation/native';

const parseResponse = (response, key) => {
  const rows = response.data.OutputParameters.GET_WO_ASSET.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const AssetWorkOrders = ({ route, navigation }) => {
  console.log('route', route.params.data.ASSET_NUMBER)

  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [assetWorkOrder, setAssetWorkOrder] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const getAssetWorkOrders = async () => {
        const assetNumber = route.params.data.ASSET_NUMBER;
        console.log('assetNumber', assetNumber)
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem('instance_url');
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const orgIDData = await getOrgId();
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);

        console.log('url', `${baseURL}/viewAssets/get_wo_asset/?P_ORGANIZATION_ID=${orgID[0]}&P_ASSET_NUMBER=${assetNumber}`)
        try {
          const response = await axios.get(`${baseURL}/viewAssets/get_wo_asset/?P_ORGANIZATION_ID=${orgID[0]}&P_ASSET_NUMBER=${assetNumber}`,
            {
              headers: {
                'Authorization': authHeader,
                'Content-Type': 'application/json'
              }
            }
          )
          setIsloading(false);
          console.log('search**', response.data.OutputParameters.GET_WO_ASSET)

          const { GET_WO_ASSET } = response.data.OutputParameters;
          console.log('Data', GET_WO_ASSET)
          if (response.status === 200) {
            if (GET_WO_ASSET !== null) {
              const parsedData = parseResponse({ data: response.data });
              setAssetWorkOrder(parsedData)

            }
            else {
              ToastError(t('Error'),t('No data found'));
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
      getAssetWorkOrders();
    }, []));
  const formatDate = (dateString) => {
    const dateObject = new Date(dateString);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomProgressBar visible={loading} />
      <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} showsVerticalScrollIndicator={false}>

        <View style={styles.container}>
          {assetWorkOrder !== null ? (assetWorkOrder.map((item, index) => (
            <View style={styles.cardContainer} key={index}>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Work Order')}:</Text>
                <Text style={styles.textValue}>{item.WIP_ENTITY_NAME}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
                <Text style={styles.textValue}>{item.ASSET_NUMBER}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Asset Group')}:</Text>
                <Text style={styles.textValue}>{item.ASSET_GROUP}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Asset Description')}:</Text>
                <Text style={styles.textValue}>{item.ASSET_DESCRIPTION}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Scheduled Start Date')}:</Text>
                <Text style={styles.textValue}>{formatDate(item.START_DATE)}</Text>
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Status')}:</Text>
                <Text style={styles.textValue}>{item.STATUS}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Duration')}:</Text>
                <Text style={styles.textValue}>{parseFloat(item.DURATION).toFixed(3)}</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.textTitle}>{t('Owning Department')}:</Text>
                <Text style={styles.textValue}>{item.ASSET_OWNING_DEPARTMENT}</Text>
              </View>
            

            </View>))) : []}

        </View>

      </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20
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
export default AssetWorkOrders