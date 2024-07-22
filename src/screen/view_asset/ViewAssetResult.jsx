import { View, Text, StyleSheet,TouchableOpacity} from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale } from '../../constants/Styles';

const ViewAssetResult = ({navigation}) => {
    const {t, i18n} = useTranslation();
    const [highlight, isHighLight] = useState(false)
    useEffect (()=>{
      navigation.setOptions({
       headerTitle:t('Asset Result')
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
  return (
    <View style={styles.container}>
          <TouchableOpacity
        //   onPress={GoToOperationResultPage}
          style={styles.cardContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
              <Text style={styles.textValue}>01-101079</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Description')}:</Text>
              <Text style={styles.textValue}>{t('CRITICARE,PULSE OXIMETER,504dx, 10013162')}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Serial Number')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Group')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Group Description')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Parent Asset Number')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Parent Asset Group')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Accounting Class')}:</Text>
              <Text style={styles.textValue}>N3040501</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Maintainable')}:</Text>
              <Text style={styles.textValue}>{t('Yes')}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Linear Asset')}:</Text>
              <Text style={styles.textValue}>{t('No')}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Equipment Serial Number')}:</Text>
              <Text style={styles.textValue}>2457543</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Route')}:</Text>
              <Text style={styles.textValue}>{t('No')}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Supplier Warranty Expiration Date')}:</Text>
              <Text style={styles.textValue}>{t('28-Sep-2023 07:18:05')}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Attachments')}:</Text>
              <Text style={styles.textValue}>{t('None')}</Text>
            </View>

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Failure Set')}:</Text>
              <Text style={styles.textValue}></Text>
            </View>
            </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        padding:20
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