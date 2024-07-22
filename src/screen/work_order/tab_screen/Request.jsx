import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import React from 'react';
import Colors from '../../../constants/Colors';
import {useTranslation} from 'react-i18next';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Foundation';
import {fontScale, wp} from '../../../constants/Styles';
// import { useNavigation, NavigationContainer } from '@react-navigation/native';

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



const Request = ({navigation, route}) => {  // need  {route}
  const parsedData = parseResponse({ data: route.params.Data });
  const {t, i18n} = useTranslation();
  // const navigation = useNavigation();
  const goToRequestDetails = (data) => {
    navigation.navigate('Request Details', { data });
  };

  return (
    <ScrollView>
      <View style={styles.container}>
      {parsedData.map((item, index) => (
        <TouchableOpacity 
        onPress={()=>goToRequestDetails(item)}
        style={styles.cardContainer} key={index}>
          <View style={styles.textContainer}>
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

        
          {/* Department */}
          <View style={styles.textContainer}>
            <Text style={styles.textTitle}>{t('Department')}</Text>
            <Text style={styles.textValue}> {item.DEPARTMENT_CODE}</Text>
          </View>
          {/* Date  */}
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
      </View>

          <Icon name="alert" size={30} color="red" style={styles.icon} />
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
    padding:20
  },
  cardContainer: {
    marginTop: 10,
    backgroundColor: Colors.CardBackground2,
    // backgroundColor:'white',
    // margin: 20,
    borderRadius: 10,
    borderColor: Colors.BlueLagoon,
    borderWidth: 1,
    padding: 15,
    // margin:20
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
