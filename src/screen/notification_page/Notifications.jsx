import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import { Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/AntDesign';
import { fontScale, wp,hp } from '../../constants/Styles';


const parseResponse = (response) => {
  const rows = response.data.OutputParameters.LIST_OF_WO_RELEASE_NOTIF.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const formatDateTime = date => {
  const dateObject = new Date(date);
  return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
};

const Notifications = ({ navigation, route }) => {
  console.log('route notify',route)
  const parsedData = parseResponse({ data: route.params.Data });
  // console.log('parsedDatas',route.params.Data)

  const { t, i18n } = useTranslation();
  const NotificationDetails = (data) => {
    navigation.navigate('Details', { data });
  };
  return (
    <ScrollView>
      <View style={styles.container}>
        {parsedData.map((item, index) => (
          <View style={styles.cardContainer} key={index}>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Work Order')}</Text>
              <Text style={styles.textValue}>{item.WO}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Description')}</Text>
              <Text style={styles.textValue}>{item.SUBJECT}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('From')}</Text>
              <Text style={styles.textValue}>{item.FROM_USER}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('To')}</Text>
              <Text style={styles.textValue}>{item.TO_USER}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Date')}</Text>
              <Text style={styles.textValue}>{formatDateTime(item.SENT_DATE)}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Notification Id')}</Text>
              <Text style={styles.textValue}>{item.NOTIFICATION_ID}</Text>
            </View>
            <TouchableOpacity
              onPress={() => NotificationDetails(item)}>
              <Card.Content
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-end',
                  //marginTop: hp(0),
               //   justifyContent:'space-between'
                }}>
                <Text
                  style={{
                    fontSize: fontScale(13),
                    fontFamily: 'Mulish-Bold',
                    color: '#000000',
                    flexShrink: 1,
                    marginRight: wp(2),
                    marginTop: hp(1),
                  }}>
                  {t('More')}
                </Text>
                <Icon
                  name={i18n.language === 'en' ? 'arrowright' : 'arrowleft'}
                  size={wp(7)}
                  style={{
                    marginTop: hp(0.6)
                  }}
                  color="#008AA9"
                />
              </Card.Content>
            </TouchableOpacity>

          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 10
  },
  cardContainer: {
    marginTop: 10,
    // backgroundColor: Colors.CardBackground2,
    backgroundColor: 'white',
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
  textContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 3 },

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
export default Notifications;
