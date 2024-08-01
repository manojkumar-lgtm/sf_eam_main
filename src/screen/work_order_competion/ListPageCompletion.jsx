import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import Colors from '../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale, wp } from '../../constants/Styles';
import Icon from 'react-native-vector-icons/Foundation';

const ListPageCompletion = ({navigation}) => {
    const {t, i18n} = useTranslation();

    const GoToSearchWorkOrderPage = () => {
        navigation.navigate('Operation Search Order');
      };
      const GoToOperationResultPage = () => {
        navigation.navigate('Operation Result');
      };

      useEffect (()=>{
        navigation.setOptions({
         headerTitle:t('Work Orders')
        })
      })

    return (
        <View style={styles.container}>
          <TouchableOpacity
          onPress={GoToOperationResultPage}
          style={styles.cardContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Work Order')}:</Text>
              <Text style={styles.textValue}>501891</Text>
            </View>
            {/* WO Description */}
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('WO Description')}:</Text>
              <Text style={styles.textValue}>{t('The Work Order has been Started Pending')}</Text>
            </View>
    
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('OPR Description')}:</Text>
              <Text style={styles.textValue}>{t('The Operation Starts Pending')}</Text>
            </View>
            {/* Sequence */}
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Sequence')}:</Text>
              <Text style={styles.textValue}>{t('124582OL')}</Text>
            </View>
    
            {/* Date */}
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Date')}:</Text>
              <Text style={styles.textValue}>{t('17-Nov-2023 25:12:05')}</Text>
            </View>
    
            {/* Department */}
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Department')}:</Text>
              <Text style={styles.textValue}>{t('F-Maint')}</Text>
            </View>
            <Icon
                  name="alert"
                  size={wp(7)}
                  color="red"
                  style={{
                    position: 'absolute',
                    right: wp(4),
                    top: wp(3),
                  }}
                />
          </TouchableOpacity>
          <View style={{flexDirection:'row',position:'absolute',bottom:10,left:0,right:0,alignSelf:'center',justifyContent:'center'}}> 
       <TouchableOpacity onPress={GoToSearchWorkOrderPage} style={{alignItems:'center',}}>
       <Icon name='page-search' size={30} color="#008AA9"  />
       <Text style ={{color:'black',fontSize: fontScale(14),textAlign:'center'}}>{t('Search')}</Text> 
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
    });
export default ListPageCompletion;