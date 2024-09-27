import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale } from '../../constants/Styles';

const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_SEARCH_RESULTS.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};
const ViewAssetResult = ({ navigation, route }) => {
 
 // console.log('route from bottom',JSON.stringify(route))
  const parsedData = parseResponse({ data: route.params.route.params.Data});

  console.log('parsed Data View Assets')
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
    { title: 'Asset Number', key: 'ASSET_NUMBER' },
    { title: 'Asset Description', key: 'ASSET_DESC' }, 
    { title: 'Asset Group', key: 'ASSET_GROUP' }, 
    { title: 'Category', key: 'CATEGORY_NAME' },
    { title: 'Area', key: 'AREA' },  
    { title: 'Owning Department', key: 'OWNING_DEPARTMENT' },  
    { title: 'Criticality', key: 'CRITICALITY' },  
    { title: 'Status', key: 'ASSET_STATUS' },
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