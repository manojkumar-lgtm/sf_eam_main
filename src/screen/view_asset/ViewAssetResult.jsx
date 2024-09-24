import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale } from '../../constants/Styles';

const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_WO_ASSET.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};
const ViewAssetResult = ({ navigation, route }) => {
 
  console.log('route from bottom',JSON.stringify(route))
  const parsedData = parseResponse({ data: route.params.route.params.Data});

  console.log('parsed Data View Assets',parsedData)
  const assetResult = parsedData[0]
  const { t, i18n } = useTranslation();
  const [highlight, isHighLight] = useState(false)
  useEffect(() => {
    navigation.setOptions({
      headerTitle: t('Asset Result')
    })
  })
  const GoToSamePage = () => {
    navigation.navigate('Asset Result');
    isHighLight(!highlight)
  };
  const GoToWorkOrderDetailsPage = () => {
    navigation.navigate('Work Order Details');
    isHighLight(!highlight)
  };
  const GoToWorkRequestDetailsPage = () => {
    navigation.navigate('Work Request Details');
    isHighLight(!highlight)
  };
  const handleShowAssetDetails = (data) => {
    navigation.navigate('ViewAssetBottomSheet', { data })
  }
  const results = [
    { title: 'Asset Description', key: 'ASSET_DESCRIPTION' },
    { title: 'Asset Group', key: 'ASSET_GROUP' },
    { title: 'Asset Group Description', key: 'ASSET_GROUP_DESC' },
    { title: 'Asset Number', key: 'ASSET_NUMBER' },
    { title: 'Inventory Item ID', key: 'INVENTORY_ITEM_ID' },
    { title: 'Last Valid Organization ID', key: 'LAST_VLD_ORGANIZATION_ID' },
    { title: 'Linear Asset', key: 'LINEAR_ASSET' },
    { title: 'Maintainable Flag', key: 'MAINTAINABLE_FLAG' },
    { title: 'Maintainable Flag Display', key: 'MAINTAINABLE_FLAG_DISPLAY' },
    { title: 'Network Asset Flag Display', key: 'NETWORK_ASSET_FLAG_DISPLAY' },
    { title: 'Parent Asset Group', key: 'PARENT_ASSET_GROUP' },
    { title: 'Parent Instance Number', key: 'PARENT_INSTANCE_NUMBER' },
    { title: 'Serial Number', key: 'SERIAL_NUMBER' },
    { title: 'WIP Accounting Class Code', key: 'WIP_ACCOUNTING_CLASS_CODE' }
];
  return (
    <ScrollView style={styles.container}>
          <View
            style={styles.cardContainer}>
               {results.map(({title, key}) => (
                <View key={key} style={styles.textContainer}>
                    <Text style={styles.textTitle}>{t(title)}:</Text>
                    <Text style={styles.textValue}>
                        { assetResult[key]}
                    </Text>
                </View>
            ))}
      </View>
    </ScrollView>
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
})

export default ViewAssetResult