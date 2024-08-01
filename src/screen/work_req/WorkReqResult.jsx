import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale, wp } from '../../constants/Styles';

const WorkReqResult = ({navigation}) => {
    const {t, i18n} = useTranslation();

  return (
    <View style={styles.container}>

<View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
          <Text style={styles.textValue}>NM10001002</Text>
        </View>
        {/* Description */}
        <View style={[styles.textContainer,{marginTop:15}]}>
          <Text style={styles.textTitle}>{t('Request Number')}:</Text>
          <Text style={styles.textValue}>
          457852
          </Text>
        </View>

        {/* From */}
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Priority')}:</Text>
          <Text style={styles.textValue}>{t('Normal')}</Text>
        </View>

        {/* Date */}
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Request By Start Date')}:</Text>
          <Text style={styles.textValue}>{t('14-Oct-2023 07:20:05')}</Text>
        </View>

        {/* ID */}
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Request By Completion Date')}:</Text>
          <Text style={styles.textValue}>{t('28-Sep-2023 07:18:05')}</Text>
        </View>

    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        padding:20
    },
    textContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 3,
      },
    
      textTitle: {
        fontSize: fontScale(11),
        color: Colors.Black,
        width: '50%',
        fontFamily: 'Mulish-Bold',
      },
      textValue: {
        fontSize: fontScale(11),
        color: Colors.Black,
        width: '50%',
        textAlign: 'left',
        fontFamily: 'Mulish-Bold',
      },
     
})
export default WorkReqResult;