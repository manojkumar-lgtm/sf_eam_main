import { View, Text, StyleSheet,TouchableOpacity,ScrollView} from 'react-native'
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

const ViewAssetResult = ({navigation,route}) => {
  const parsedData = parseResponse({ data: route.params.Data });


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
      const handleShowAssetDetails = (data)=>{
        navigation.navigate('ViewAssetBottomSheet',{data})
        console.log('assetDetailsData',data)
      }
  return (
    <ScrollView>
    <View style={styles.container}>
    
       {parsedData.map((item, index) => (
          <TouchableOpacity
          style={styles.cardContainer} key={index} onPress={()=>handleShowAssetDetails(item)}>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
              <Text style={styles.textValue}>{item.CONCATENATED_SEGMENTS}</Text>
            </View>

            {/* <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Description')}:</Text>
              <Text style={styles.textValue}>{t('CRITICARE,PULSE OXIMETER,504dx, 10013162')}</Text>
            </View>  */}

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Serial Number')}:</Text>
              <Text style={styles.textValue}>{item.SERIAL_NUMBER}</Text>
            </View>

           {/* <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Group')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>  */}

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Group Description')}:</Text>
              <Text style={styles.textValue}>{item.AG_DESCRIPTION}</Text>
            </View>

             {/* <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Parent Asset Number')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View> */}

            {/* <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Parent Asset Group')}:</Text>
              <Text style={styles.textValue}>01-42001</Text>
            </View>  */}


            {/* <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Linear Asset')}:</Text>
              <Text style={styles.textValue}>{t('No')}</Text>
            </View>  */}

            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Equipment Serial Number')}:</Text>
              <Text style={styles.textValue}>{item.SERIAL_NUMBER}</Text>
            </View>

          
            </TouchableOpacity>
            
         
       ))} 
       
    </View>
    </ScrollView>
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