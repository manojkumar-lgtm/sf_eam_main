import { View, Text, StyleSheet,TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale } from '../../../constants/Styles';
import Icon from 'react-native-vector-icons/AntDesign';
import { hp,wp } from '../../../constants/Styles';

const RequestDetails = ({navigation, route}) => {   //{route}
    const {t, i18n} = useTranslation();
    const RequestDetails = route.params.data;
    const goToCreateWorkOrder = ()=>{
      navigation.navigate('Create Work Order',{RequestDetails});
    };
    return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Request Number')}</Text>
          <Text style={styles.textValue}>{RequestDetails.REQUEST_NUMBER}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Group')}</Text>
          <Text style={styles.textValue}>{RequestDetails.ASSET_GROUP}</Text>
        </View>
        <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Asset Type')}</Text>
        <Text style={styles.textValue}>{RequestDetails.ASSET_TYPE}</Text>
      </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department')}</Text>
          <Text style={styles.textValue}>{RequestDetails.DEPARTMENT_CODE}</Text>
        </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}</Text>
          <Text style={styles.textValue}>{RequestDetails.DESCRIPTION}</Text>
        </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Reported Date')}</Text>
          <Text style={styles.textValue}>{RequestDetails.REPORTED_DATE}</Text>
        </View>
        <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Expiry Resolution Date')}</Text>
        <Text style={styles.textValue}>{RequestDetails.EXP_RESOLUTION_DATE}</Text>
      </View>
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Status')}</Text>
          <Text style={styles.textValue}>{RequestDetails.STATUS}</Text>
        </View>
       
       
        
        <TouchableOpacity onPress={goToCreateWorkOrder} style={{ marginTop: hp(40),alignSelf:'flex-end', position:'absolute'}}>
        <Icon name="pluscircle" size={50} style={{ alignSelf: "flex-end", marginRight: wp(4),marginTop:hp(5) }} color={'#008AA9'} />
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
    textContainer: {flexDirection: 'row', justifyContent: 'space-between',marginVertical:5},

    textTitle: {
        fontSize: fontScale(12),
        color: Colors.Black,
        width: '50%',
        fontFamily: 'Mulish-Bold',
      },
      textValue: {
        fontSize: fontScale(12),
        color: Colors.Black,
        width: '50%',
        textAlign:'left',
        fontFamily: 'Mulish-Bold',
      },
})

export default RequestDetails;