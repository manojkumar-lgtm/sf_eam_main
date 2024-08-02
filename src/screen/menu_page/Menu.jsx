import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Card } from 'react-native-paper';
import { SvgXml } from 'react-native-svg';
import { WorkOrderIcon } from '../../assets/images/SvgImages/WorkOrderIcon';
import { WorkRequest } from '../../assets/images/SvgImages/WorkReqIcon';
import { AddOperationIcon } from '../../assets/images/SvgImages/AddOpeartionIcon';
import { AddMaterialIcon } from '../../assets/images/SvgImages/AddMaterialIcon';
import { WorkOrderCompletionIcon } from '../../assets/images/SvgImages/WorkOrderCompletionIcon';
import { ViewAssetsIcon } from '../../assets/images/SvgImages/ViewAssets';
import Colors from '../../constants/Colors';
import { fontScale, hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';

const Menu = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      const orgIDString = JSON.parse(orgIDData.orgID);
      const orgID = orgIDString.map(org => org.ORG_ID);
      if (orgIDData) {
        setOrgId(orgID);
      }
    };
    getOrgID();
  }, []);
  const getWorkOrders = async (navigateTo, navigatedFrom) => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const credentials = await getUserCredentials();
    const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);

    try {
      const response = await axios.get(`${baseURL}/workOrder/get_work_order/?P_ORGANIZATION_ID=${orgId}&P_PERSON_ID=1994`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )

      // console.log('data work order',Data)

      setIsloading(false);
      navigation.navigate(navigateTo, { "data": response.data, "from": navigatedFrom });

    }

    catch (error) {
      setIsloading(false);
      ToastError("Error", error);


    }
  }


  const WorkReq = () => {
    navigation.navigate('Search Work Request');
  };
  const WorkOrder = () => {
    getWorkOrders("Work Orders", "FROM_WORK_ORDER");
    //  navigation.navigate('Search Work Order', "FROM_WORK_ORDER");  //need to change
    // navigation.navigate('Create Work Order');
  };
  const AddOperation = () => {
    getWorkOrders("Work Orders", "FROM_ADD_OPERATION");
    //  navigation.navigate('Operation Details');
  };
  const AddMaterial = () => {
    navigation.navigate('Work Order Add Material');
    console.log('goes');
  };
  const WorkOrderCompletion = () => {
    navigation.navigate('Work Order Completion');
    console.log('goes');
  };
  const ViewAssets = () => {
    navigation.navigate('View Asset');
    console.log('goes');
  };

  const cardList = [
    {
      id: '1',
      title: 'Work Request',
      icon: WorkRequest,
      onPress: WorkReq,
    },
    {
      id: '2',
      title: 'Work Order',
      icon: WorkOrderIcon,
      onPress: WorkOrder,
    },
    {
      id: '3',
      title: 'Add Operation',
      icon: AddOperationIcon,
      onPress: AddOperation,
    },
    {
      id: '4',
      title: 'Add Material',
      icon: AddMaterialIcon,
      onPress: AddMaterial,
    },
    {
      id: '5',
      title: 'Work Order Completion',
      icon: WorkOrderCompletionIcon,
      onPress: WorkOrderCompletion,
    },
    {
      id: '7',
      title: 'View Assets',
      icon: ViewAssetsIcon,
      onPress: ViewAssets,
    },
    // Add more items as needed
  ];

  const renderItem = ({ item, index }) => (

    <TouchableOpacity
      onPress={item.onPress}
      style={[styles.CardDesignStyle, styles.shadow, { marginEnd: index % 2 === 0 ? wp(6) : 0, marginStart: index % 2 === 1 ? wp(6) : 0 }]}>
      <View
        style={{
          alignContent: 'center',
          marginTop: 20,
          flexDirection: 'column',
        }}>
        <SvgXml
          xml={item.icon}
          width={hp(6)}
          height={hp(6)}
          style={{ alignSelf: 'center' }}
        />
        <Card.Content>
          <Text
            variant="bodyMedium"
            style={{
              marginTop: 10,
              textAlign: 'center',
              fontSize: fontScale(14),
              color: '#000000',
              fontFamily: 'Mulish-Medium'
            }}>
            {t(item.title)}
          </Text>
        </Card.Content>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <FlatList
        style={{ width: '100%', marginTop: hp(3.5) }}
        data={cardList}
        numColumns={2}
        contentContainerStyle={{
          alignContent: 'center',
          alignSelf: 'center',
          paddingHorizontal: 10,
          paddingBottom: 20,
        }}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center'
  },
  CardLayoutStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  CardDesignStyle: {
    width: hp(16.5),
    height: hp(16),
    borderRadius: 10,
    marginTop: hp(5),
    paddingTop: 5,
    backgroundColor: Colors.CardBackground,
  },
  shadow: {
    shadowColor: 'black',
    shadowRadius: 10,
    shadowOpacity: 0.1,
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 5
    }
  },
  ArabicCardLayoutStyle: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingTop: hp(3.5),
  },
});
export default Menu;
