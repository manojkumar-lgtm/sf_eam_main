import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import { fontScale } from '../../constants/Styles';
const AssetDetails = ({navigation, route}) => {   //{route}
    const {t, i18n} = useTranslation();
  //  const AssetDetails = route.params.data;

   
    const AssetDetails = JSON.parse(JSON.stringify(route.params.route.params.data));
    console.log('New AssetDetails***$$',AssetDetails.AG_DESCRIPTION)
  
    return (
    <View style={styles.container}>
        <View style ={styles.cardContainer}>
     
       <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Asset Group Description')}</Text>
          <Text style={styles.textValue}>{AssetDetails.AG_DESCRIPTION}</Text>
        </View> 
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('SERIAL_NUMBER')}</Text>
          <Text style={styles.textValue}>{AssetDetails.SERIAL_NUMBER}</Text>
        </View> 
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Category')}</Text>
          <Text style={styles.textValue}>{AssetDetails.CATEGORY_NAME}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Status')}</Text>
          <Text style={styles.textValue}>{AssetDetails.ASSET_STATUS}</Text>
        </View>
        <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('CONCATENATED_SEGMENTS')}</Text>
        <Text style={styles.textValue}>{AssetDetails.CONCATENATED_SEGMENTS}</Text>
      </View>
       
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
        fontFamily: 'Mulish-Bold'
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
      }
})

export default AssetDetails;