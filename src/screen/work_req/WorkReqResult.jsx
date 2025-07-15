import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import {fontScale, hp, wp} from '../../constants/Styles';

const parseResponse = response => {
  const rows = response.data.OutputParameters.WORK_REQUEST_SEARCH.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const formatDate = dateString => {
  // console.log('datestring dfd', dateString);
  const dateObject = new Date(dateString);
  return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString(
    'en-US',
    {hour12: false},
  )}`;
};

const WorkReqResult = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [parsedData, setParsedData] = useState(
    parseResponse({data: route.params.data}),
  );

  useEffect(() => {
    setParsedData(parseResponse({data: route.params.data}));
  }, [route.params.data]);

  return (
    // <View style={styles.container}>
    //   <View style={styles.textContainer}>
    //     <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
    //     <Text style={styles.textValue}>NM10001002</Text>
    //   </View>
    //   <View style={[styles.textContainer, { marginTop: 15 }]}>
    //     <Text style={styles.textTitle}>{t('Request Number')}:</Text>
    //     <Text style={styles.textValue}>
    //       457852
    //     </Text>
    //   </View>
    //   <View style={styles.textContainer}>
    //     <Text style={styles.textTitle}>{t('Priority')}:</Text>
    //     <Text style={styles.textValue}>{t('Normal')}</Text>
    //   </View>
    //   <View style={styles.textContainer}>
    //     <Text style={styles.textTitle}>{t('Request By Start Date')}:</Text>
    //     <Text style={styles.textValue}>{t('14-Oct-2023 07:20:05')}</Text>
    //   </View>
    //   <View style={styles.textContainer}>
    //     <Text style={styles.textTitle}>{t('Request By Completion Date')}:</Text>
    //     <Text style={styles.textValue}>{t('28-Sep-2023 07:18:05')}</Text>
    //   </View>
    // </View>
    <ScrollView
      style={{flex: 1, backgroundColor: Colors.white, marginBottom: hp(2)}}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingBottom: hp(7)}}>
      <View style={styles.container}>
        {parsedData.map((item, index) => (
          <TouchableOpacity
            key={index}
            // onPress={() => goToWorkOrderDetails(item)}
            style={styles.cardContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Work Request')}:</Text>
              <Text style={styles.textValue}>{item.WORK_REQUEST_NUMBER}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Description')}:</Text>
              <Text style={styles.textValue}> {item.DESCRIPTION} </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Type')}:</Text>
              <Text style={styles.textValue}>{item.ASSET_TYPE}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
              <Text style={styles.textValue}>{item.ASSET_NUMBER}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Description')}:</Text>
              <Text style={styles.textValue}>{item.ASSET_DESC}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Asset Group')}:</Text>
              <Text style={styles.textValue}>{item.ASSET_GROUP}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Status')}:</Text>
              <Text style={styles.textValue}>{item.STATUS}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Priority')}:</Text>
              <Text style={styles.textValue}>{item.WR_PRIORITY}</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Request Start Date')}:</Text>
              <Text style={styles.textValue}>
                {
                  item.REQUEST_BY_START_DATE
                  ? formatDate(item.REQUEST_BY_START_DATE)
                  : ''
                }
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>
                {t('Request Completion Date')}:
              </Text>
              <Text style={styles.textValue}>
                {
                  item.REQEUST_BY_COMPLE_DATE
                  ? formatDate(item.REQEUST_BY_COMPLE_DATE)
                  : ''
                }
              </Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.textTitle}>{t('Requested For')}:</Text>
              <Text style={styles.textValue}>{item.REQUESTED_FOR}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  cardContainer: {
    marginTop: 10,
    backgroundColor: Colors.CardBackground2,
    borderRadius: 10,
    borderColor: Colors.BlueLagoon,
    borderWidth: 1,
    padding: 15,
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
export default WorkReqResult;
