import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import { Card } from 'react-native-paper';
import Colors from '../../constants/Colors';
import { fontScale } from '../../constants/Styles';

const OperationSearchOrderResult = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const Operation = () => {
    navigation.navigate('Work Order Add Operation');
  };
  return (
    <View style={styles.container}>
        <View>
        <TouchableOpacity 
      onPress={Operation}
      style={styles.cardContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}:</Text>
          <Text style={styles.textValue}>501891</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
          <Text style={styles.textValue}>{t('DSFH03328')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Group')}:</Text>
          <Text style={styles.textValue}>{t('04-90')}</Text>
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}:</Text>
          <Text style={styles.textValue}>{t('New')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Scheduled Start Date')}:</Text>
          <Text style={styles.textValue}>{t('17-Oct-2023 15:18:05')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Duration')}:</Text>
          <Text style={styles.textValue}>{t('1')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Owing Department')}:</Text>
          <Text style={styles.textValue}>{t('ER')}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Status')}:</Text>
          <Text style={styles.textValue}>{t('Released')}</Text>
        </View>
        </TouchableOpacity>
        </View>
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
