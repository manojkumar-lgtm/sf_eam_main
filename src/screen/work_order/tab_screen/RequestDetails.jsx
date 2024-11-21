import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../../constants/Colors'
import { useTranslation } from 'react-i18next';
import { fontScale } from '../../../constants/Styles';
import Icon from 'react-native-vector-icons/AntDesign';
import { hp, wp } from '../../../constants/Styles';

const RequestDetails = ({ navigation, route }) => {   //{route}
  const { t, i18n } = useTranslation();
  const RequestDetails = route.params.data;
  console.log('request Details', RequestDetails)  
  const goToCreateWorkOrder = () => {
    navigation.navigate('Create Work Order', { RequestDetails,"from":"REQUEST_DETAILS" });
  };
  const requestDetails = [
    { title: 'Request Number', key: 'REQUEST_NUMBER' },
    { title: 'Asset Group', key: 'ASSET_GROUP' },
    { title: 'Asset Type', key: 'ASSET_TYPE' },
    { title: 'Department', key: 'DEPARTMENT_CODE' },
    { title: 'Description', key: 'DESCRIPTION' },
    { title: 'Status', key: 'STATUS' },
  ];

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };

  const startDate = formatDateTime(RequestDetails.REPORTED_DATE);
  const completionDate = formatDateTime(RequestDetails.EXP_RESOLUTION_DATE);

  return (
    <View style={styles.container}>
      {requestDetails.map(({ title, key }) => (
        <View key={key} style={styles.textContainer}>
          <Text style={styles.textTitle}>{t(title)}:</Text>
          <Text style={styles.textValue}>{RequestDetails[key]}</Text>
        </View>
      ))}
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Expected Start Date')}:</Text>
        <Text style={styles.textValue}>{startDate}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Expected Resolution Date')}:</Text>
        <Text style={styles.textValue}>{completionDate}</Text>
      </View>
      { (RequestDetails["STATUS"] == "On Work Order") ? (
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}:</Text>
          <Text style={styles.textValue}>{RequestDetails["WORK_ORDER_NUM"]}</Text>
        </View>
      ) : (
        <TouchableOpacity onPress={goToCreateWorkOrder} style={{ marginTop: hp(40), alignSelf: 'flex-end', position: 'absolute' }}>
        <Icon name="pluscircle" size={50} style={{ alignSelf: "flex-end", marginRight: wp(4), marginTop: hp(5) }} color={'#008AA9'} />
      </TouchableOpacity>
      )}
      
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20
  },
  textContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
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
    textAlign: 'left',
    fontFamily: 'Mulish-Bold',
  },
})

export default RequestDetails;