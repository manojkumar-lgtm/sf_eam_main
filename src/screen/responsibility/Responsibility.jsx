import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Colors from '../../constants/Colors';
import {fontScale, hp, wp} from '../../constants/Styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { storeResponsibilityData ,getResponsibilityData} from '../../StoreData/Storage';
const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_USER_RESP.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};


const Responsibility = ({navigation,route}) => {
  const parsedData = parseResponse({ data: route.params.Data });
  const [selectedData, setSelectedData] = useState('');

  const handleClick = async(item,index) => {
    setSelectedData(item);
    console.log('selectedData ****',item,item.RESPONSIBILITY_NAME)
    const itemData = JSON.stringify(item);
    
    await storeResponsibilityData(itemData);
    const ResponsiblityData = await getResponsibilityData();
    console.log('Responsibility Stored in Storage **',ResponsiblityData,JSON.parse(ResponsiblityData.responsibilityData).RESPONSIBILITY_NAME)
   navigation.navigate('Menu');
  };
  

  return (
    <View style={styles.container}>
         {parsedData.map((item, index) => (
      <TouchableOpacity
      onPress={()=>handleClick(item,index)}
      style={styles.cardContainer} key={index}>
        <TouchableOpacity
        //  onPress={() => handleCheckEnterprice(checkEnterprice)}
      //  onPress={()=>handleClick(item)}
          style={{
            marginEnd: 10,
          }}>
          <Fontisto
            name={selectedData?.RESPONSIBILITY_NAME === item.RESPONSIBILITY_NAME ? 'radio-btn-active' : 'radio-btn-passive'}
            color={Colors.white}
            size={wp(6)}
            // style={styles.icon}
          />
        </TouchableOpacity>
        <Text style={styles.cardText}>{item.RESPONSIBILITY_NAME}</Text>

        <AntDesign
          name={'arrowright'}
          color={Colors.white}
          size={wp(7)}
          style={styles.icon}
        />
      </TouchableOpacity>
))}
      {/* <TouchableOpacity 
      onPress={handleClick}
      style={styles.cardContainer}>
        <TouchableOpacity
          onPress={() => handleCheckMaintaince(checkMaintaince)}
          style={{
            marginEnd: 10,
          }}>
          <Fontisto
            name={checkMaintaince ? 'radio-btn-active' : 'radio-btn-passive'}
            color={Colors.white}
            size={wp(6)}
            // style={styles.icon}
          />
        </TouchableOpacity>
        <Text style={styles.cardText}>Maintence Super User</Text>

        <AntDesign
          name={'arrowright'}
          color={Colors.white}
          size={wp(7)}
          style={styles.icon}
        />
      </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4f99ba',
    borderRadius: 10,
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
    marginTop:20
  },
  cardText: {
    fontFamily: 'Mulish-Bold',
    color: Colors.white,
    fontSize: fontScale(16),
  },
  icon: {
    position: 'absolute',
    right: wp(3),
    alignSelf: 'center',
  },
});

export default Responsibility;
