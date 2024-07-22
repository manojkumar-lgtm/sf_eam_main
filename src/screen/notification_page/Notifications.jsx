import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Colors from '../../constants/Colors';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/AntDesign';
import { fontScale, wp } from '../../constants/Styles';

const Notifications = ({navigation}) => {
  const {t, i18n} = useTranslation();

  const NotificationDetails = () => {
    navigation.navigate('Details');
  };

  return (
    <View style={styles.container}>
      <View style={styles.cardContainer} >
      <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}</Text>
          <Text style={styles.textValue}>501891</Text>
        </View>
       
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Description')}</Text>
          <Text style={styles.textValue}>{t('AK98 NO.19 BYPASS')}</Text>
        </View>
            
             {/* From */}
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('From')}</Text>
          <Text style={styles.textValue}>{t('Abduljabar Ansari')}</Text>
        </View>
         {/* Date */}
         <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Date')}</Text>
          <Text style={styles.textValue}>{t('17-Oct-2023 15:18:05')}</Text>
        </View>

    

            <TouchableOpacity
              onPress={NotificationDetails}>
              <Card.Content
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-end',
                  marginTop: 5,
                }}>
                <Text
                  style={{
                    fontSize: fontScale(13),
                    fontFamily:'Mulish-Bold',
                    color: '#000000',
                    flexShrink: 1,
                    marginRight: 10,
                    marginTop: 5,
                  }}>
                  {' '}
                  {t('More')}
                </Text>
                <Icon
                  name={i18n.language === 'en' ? 'arrowright' : 'arrowleft'}
                  size={wp(7)}
                  style={{
                    marginTop:3
                  }}
                  color="#008AA9"
                />
              </Card.Content>
            </TouchableOpacity>
          </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding:10
  },
  cardContainer: {
    marginTop: 10,
    // backgroundColor: Colors.CardBackground2,
    backgroundColor:'white',
    margin: 5,
    borderRadius: 10,
    borderColor: Colors.BlueLagoon,
    // borderWidth: 1,
    padding: 15,
    shadowColor: 'black',
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  textContainer: {flexDirection: 'row', justifyContent: 'space-between',marginVertical:3},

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
      textAlign:'left',
      fontFamily: 'Mulish-Bold',
    },
});
export default Notifications;
