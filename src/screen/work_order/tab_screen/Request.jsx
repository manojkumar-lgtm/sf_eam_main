import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import React from 'react';
import Colors from '../../../constants/Colors';
import {useTranslation} from 'react-i18next';
import Icon from 'react-native-vector-icons/Foundation';
import {fontScale, wp} from '../../../constants/Styles';

const parseResponse = (response) => {
  const rows = response.data.OutputParameters.WORK_REQUEST_SEARCH_WO.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const Request = ({navigation, route}) => {
  console.log('request route',route.params.data)
  const parsedData = parseResponse({ data: route.params.data });
  //  const parsedData = [];
  const {t, i18n} = useTranslation();
  const goToRequestDetails = (data) => {
    navigation.navigate('Request Details', { data });
  };

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };
  
  console.log("PARSED DATA ===> ", parsedData);
  const startDate = formatDateTime(parsedData[0].REPORTED_DATE);
  const completionDate = formatDateTime(parsedData[0].EXP_RESOLUTION_DATE);

  const details = [
    { title: 'Request Number', key: 'REQUEST_NUMBER' },
    { title: 'Asset Group', key: 'ASSET_GROUP' },
    { title: 'Asset Type', key: 'ASSET_TYPE' },
    { title: 'Description', key: 'DESCRIPTION' },
    { title: 'Department', key: 'DEPARTMENT_CODE' },
    // { title: 'Reported Date', key: 'REPORTED_DATE' },
    // { title: 'Expiry Resolution Date', key: 'EXP_RESOLUTION_DATE' },
    { title: 'Status', key: 'STATUS' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View >
        {parsedData.map((item, index) => (
          <TouchableOpacity
            onPress={()=>goToRequestDetails(item)}
            style={styles.cardContainer} key={index}>
            {details.map(({title, key}) => (
              <View key={key} style={styles.textContainer}>
                <Text style={styles.textTitle}>{t(title)}:</Text>
                <Text style={styles.textValue}>{item[key]}</Text>
              </View>
            ))}
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Expected Start Date')}:</Text>
              <Text style={styles.textValue}>{startDate}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Expected Resolution Date')}:</Text>
              <Text style={styles.textValue}>{completionDate}</Text>
            </View>
            {/* <View style={styles.textContainer}>
            <Text style={styles.textTitle}>{t('Request Number')}</Text>
            <Text style={styles.textValue}>{item.REQUEST_NUMBER}</Text>
          </View>
          <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Group')}</Text>
          <Text style={styles.textValue}>{item.ASSET_GROUP}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Type')}</Text>
          <Text style={styles.textValue}>{item.ASSET_TYPE}</Text>
        </View>

          <View style={styles.textContainer}>
            <Text style={styles.textTitle}>{t('Description')}</Text>
            <Text style={styles.textValue}>
            {item.DESCRIPTION}
            </Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.textTitle}>{t('Department')}</Text>
            <Text style={styles.textValue}> {item.DEPARTMENT_CODE}</Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.textTitle}>{t('Reported Date')}</Text>
            <Text style={styles.textValue}>{item.REPORTED_DATE}</Text>
          </View>
          <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Expiry Resolution Date')}</Text>
          <Text style={styles.textValue}>{item.EXP_RESOLUTION_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Status')}</Text>
        <Text style={styles.textValue}>{item.STATUS}</Text>
      </View> */}
            {/* <Icon name="alert" size={30} color="red" style={styles.icon} /> */}
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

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
  icon: {
    position: 'absolute',
    top: wp(3),
    right: wp(3),
  },
});

export default Request;
