import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Colors from '../../constants/Colors';
import { fontScale } from '../../constants/Styles';

const parseResponse = (response) => {
const rows = response.data.OutputParameters.WORK_ORDER_SEARCH.Row;
return rows.map(row => {
  const parsedRow = {};
  row.Column.forEach(column => {
    parsedRow[column['@name']] = column['$'];
  });
  return parsedRow;
});
};

const OperationSearchOrderResult = ({navigation,route}) => {
  const parsedData = parseResponse({ data: route.params.Data });
  const {t, i18n} = useTranslation();
  const Operation = () => {
    navigation.navigate('Work Order Add Operation');
  };
  return (
    <View style={styles.container}>
        <ScrollView>
        {parsedData.map((item, index) => ( 
        <TouchableOpacity 
      onPress={Operation} 
      key ={index} 
      style={styles.cardContainer}>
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
          <Text style={styles.textValue}>{item.SEGMENT1}</Text>
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}:</Text>
          <Text style={styles.textValue}>{item.DESCRIPTION}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Scheduled Start Date')}:</Text>
          <Text style={styles.textValue}>{item.SCHEDULED_START_DATE}</Text>
        </View>

        {/* <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Duration')}:</Text>
          <Text style={styles.textValue}>{t('1')}</Text>
        </View> */}

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department Code ')}:</Text>
          <Text style={styles.textValue}>{item.OWNING_DEPARTMENT_CODE}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Status')}:</Text>
          <Text style={styles.textValue}>{item.MEANING}</Text>
        </View>
        </TouchableOpacity>
        ))}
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
        width: '40%',
        fontFamily: 'Mulish-Bold',
      },
      textValue: {
        fontSize: fontScale(11),
        color: Colors.Black,
        width: '60%',
        textAlign: 'left',
        fontFamily: 'Mulish-Bold',
      },
})

export default OperationSearchOrderResult;
