import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import { fontScale } from '../../constants/Styles';

const WorkRequestDetails = ({ navigation, route }) => {
  console.log('from work asset to work request details', route.params.data)
  const workRequestDetail = route.params.data
  const { t, i18n } = useTranslation();
  const details = [
    { title: 'Request Number', key: '442534' },
    { title: 'Description', key: 'cryo flasK not WORKING again ' },
    { title: 'Asset Type', key: 'capital' },
    { title: 'Asset Group', key: '04-29' },
    { title: 'Asset Number', key: 'THAG00972' },
    { title: 'Status', key: 'Complete' },
    { title: 'Request By Date', key: '2022/07/31 17:30:38' },
  ];
  return (
    <View style={styles.container}>
      {details.map(({ title, key }) => (
        <View key={key} style={styles.textContainer}>
          <Text style={styles.textTitle}>{t(title)}</Text>
          <Text style={styles.textValue}>{workRequestDetail[key]}</Text>
        </View>
      ))}
      {/* <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Description')}:</Text>
        <Text style={styles.textValue}>{t('REQ01,PULSE OXIMETER,504dx, 10013162')}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Serial Number')}:</Text>
        <Text style={styles.textValue}>02-7818</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Request Group')}:</Text>
        <Text style={styles.textValue}>01-42002</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Parent Request Number')}:</Text>
        <Text style={styles.textValue}>01-42001</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Maintainable')}:</Text>
        <Text style={styles.textValue}>{t('Yes')}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Request Cancel')}:</Text>
        <Text style={styles.textValue}>{t('No')}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Supplier Warranty Expiration Date')}:</Text>
        <Text style={styles.textValue}>{t('09/22/2023 07:18:05')}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Attachments')}:</Text>
        <Text style={styles.textValue}>{t('None')}</Text>
      </View> */}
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

export default WorkRequestDetails;