import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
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
  // console.log('route.params',route.params)
  const [fromWorkOrder, setFromWorkOrder] = useState(route.params.from === "FROM_WORK_ORDER");
  const parsedData = parseResponse({ data: route.params.data });
  const {t, i18n} = useTranslation();

  
  const goToWorkOrderDetails = async (data) => {
    navigation.navigate('Work Order Details', { data });
  };

  const loadWorkOrderRequestSearchScreen = () => {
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
      {fromWorkOrder && (
        <View style={styles.bottomView}>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={loadWorkOrderRequestSearchScreen}
          >
            <Icon
              name="page-search"
              size={30}
              color="#008AA9"
            />
            <Text style={styles.bottomText}>
              {t("Search Request")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ alignItems: 'center' }}
            onPress={GoToCreateWorkOrderPage}
          >
            <Icon
              name="page-add"
              size={30}
              color="#008AA9"
            />
            <Text style={styles.bottomText}>
              {t("Create Work Order")}
            </Text>
          </TouchableOpacity>
        </View>
      )}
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
  icon: {
    position: 'absolute',
    top: wp(3),
    right: wp(3),
  },
  bottomView: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    position:'absolute',
    bottom:0,
    left:0,
    right:0,
    
  },
  bottomText: {
    color: 'black', 
    fontSize: fontScale(14),
    fontFamily:'Mulish-Medium'
  }
});

export default SearchWorkOrdersListPage;
