import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import { fontScale } from '../../constants/Styles'
import { useTranslation } from 'react-i18next'

const WorkOrderResult = ({ route }) => {
  const { t, i18n } = useTranslation();
  const WorkOrderDetails = route.params.data;
  console.log('work order Details',WorkOrderDetails)
  const details = [
    { title: 'Work Order', key: 'WIP_ENTITY_NAME' },
    // { title: 'Work Order Id', key: 'WIP_ENTITY_ID' },
    { title: 'Asset Number', key: 'ASSET_NUMBER' },
    { title: 'Department', key: 'OWNING_DEPARTMENT' },
    { title: 'Description', key: 'DESCRIPTION' },
    { title: 'Asset Group', key: 'ASSET_GROUP' },
    { title: 'Status', key: 'STATUS' },
    { title: 'Work Order Type', key: 'WORK_ORDER_TYPE' },
    { title: 'Priority', key: 'PRIORITY' },
    // { title: 'Work Request', key: '' },


  ];

  // console.log("Details ===> ", WorkOrderDetails);

  const formatDateTime = date => {
    const dateObject = new Date(date);
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`;
  };

  const startDate = formatDateTime(WorkOrderDetails.START_DATE);
  const completionDate = formatDateTime(WorkOrderDetails.COMPLETION_DATE);

  return (
    <View style={styles.container}>
      {details.map(({ title, key }) => (
        <View key={key} style={styles.textContainer}>
          <Text style={styles.textTitle}>{t(title)}</Text>
          <Text style={styles.textValue}>{WorkOrderDetails[key]}</Text>
        </View>
      ))}

      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Duration')}</Text>
        <Text style={styles.textValue}>{parseFloat(WorkOrderDetails.DURATION_IN_HOURS).toFixed(3)}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Schedule Start Date')}</Text>
        <Text style={styles.textValue}>{startDate}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Schedule Completion Date')}</Text>
        <Text style={styles.textValue}>{completionDate}</Text>
      </View>
      {/*<View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Asset Number')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.ASSET_NUMBER}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Department')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.OWNING_DEPARTMENT}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Description')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.DESCRIPTION}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Asset Group')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.ASSET_GROUP}</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Status')}</Text>
        <Text style={styles.textValue}>{WorkOrderDetails.STATUS}</Text>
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

export default WorkOrderResult;