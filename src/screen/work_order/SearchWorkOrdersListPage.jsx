import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import {Card, shadow} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Foundation';
import {fontScale,hp, wp} from '../../constants/Styles';


const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_WORK_ORDER.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const SearchWorkOrdersListPage = ({navigation, route}) => {
  console.log('route.params',route.params)
  const parsedData = parseResponse({ data: route.params.data });
  const {t, i18n} = useTranslation();

  
  const goToWorkOrderDetails = async (data) => {
    navigation.navigate('Work Order Details', { data });
  };
  const GoToSearchWorkOrderPage = () => {
    navigation.navigate('Search Request');
  };
  const GoToCreateWorkOrderPage = () => {
   navigation.navigate('Create Work Order');
  };
  return (
    <View style ={{flex:1}}>
    <ScrollView>
    <View style={styles.container}>
      
      {parsedData.map((item, index) => ( 
      <TouchableOpacity  key ={index}  
      onPress={()=>goToWorkOrderDetails(item)}   
      style={styles.cardContainer}>
        {/* Work Order */}
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Work Order')}:</Text>
          <Text style={styles.textValue}>{item.WIP_ENTITY_NAME}</Text>
        </View>
          {/* Asset Number */} 
        {/* <View style={styles.textContainer}>
        <Text style={styles.textTitle}>{t('Asset Number')}:</Text>
        <Text style={styles.textValue}>{item.ASSET_NUMBER}</Text>
      </View> */}

        {/* Description */}
        <View style={[styles.textContainer,{marginTop:15}]}>
          <Text style={styles.textTitle}>{t('Description')}:</Text>
          <Text style={styles.textValue}>
          {item.DESCRIPTION}
          </Text>
        </View>

      

        {/* Date 
        <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Date')}:</Text>
          <Text style={styles.textValue}>{item.SCHEDULED_START_DATE}</Text>
        </View>
        */}

        {/* ID */}
        {/* <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Department Code')}:</Text>
          <Text style={styles.textValue}>{item.OWNING_DEPARTMENT_CODE}</Text>
        </View> */}
        {/* Status */}
        {/* <View style={styles.textContainer}>
          <Text style={styles.textTitle}>{t('Status')}:</Text>
          <Text style={styles.textValue}>{item.MEANING}</Text>
        </View> */}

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
    ))}  
     
      </View>
    </ScrollView>
    <View
        style={{
          flexDirection: 'row',
       //   marginTop: hp(1),
          marginBottom:hp(0),
          backgroundColor: '#FFFFFF',
         // paddingTop:300
        }}>
        <View
          style={{
           // alignSelf: 'flex-start',
            marginLeft: wp(20)
          }}>
          <TouchableOpacity onPress={GoToSearchWorkOrderPage}>
            <Icon
              name="page-search"
              size={30}
              color="#008AA9"
              style={{ left: wp(4),
               }}
            />
            <Text style={{color: 'black', fontSize: 14, left:wp(2)}}> {t('Search Request')}</Text>
          </TouchableOpacity>
        </View>
        <View
          style={{marginLeft: wp(20), flexDirection: 'column', }}>
          <TouchableOpacity onPress={GoToCreateWorkOrderPage}>
            <Icon
              name="page-add"
              size={30}
              color="#008AA9"
              style={{
                marginLeft: wp(8),
              //  marginRight: i18n.language === 'en' ? 0 : 10,
              }}
            />
            <Text
              style={{
                color: 'black',
                fontSize: 14,
               left:wp(6)
              }}>
              {' '}
              {t('Add')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding:20
  },
  cardContainer: {
    marginTop: 10,
    backgroundColor: Colors.CardBackground2,
    // backgroundColor:'white',
    // margin: 20,
    borderRadius: 10,
    borderColor: Colors.BlueLagoon,
    borderWidth: 1,
    padding: 15,
    // margin:20
    // shadowColor: 'black',
    // shadowRadius: 10,
    // shadowOpacity: 0.3,
    // elevation: 5,
    // shadowOffset: {
    //   width: 0,
    //   height: 5,
    // },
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
  icon: {
    position: 'absolute',
    top: wp(3),
    right: wp(3),
  },
});

export default SearchWorkOrdersListPage;
