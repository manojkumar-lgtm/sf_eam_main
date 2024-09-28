import { View, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { fontScale, hp, wp } from '../../constants/Styles';
import Colors from '../../constants/Colors';
import ViewAssetResult from './ViewAssetResult';
import LogoutIcon from '../../components/LogoutIcon';
import NotificationIcon from '../../components/NotificationIcon';
import ArrowBack from 'react-native-vector-icons/Ionicons';
import WorkRequestDetails from '../work_req/WorkRequestDetails';
import AssetDetails from './ViewAssetsDetails';
import WorkOrderResult from '../work_order/WorkOrderResult';
import AssetWorkOrders from './AssetWorkOrders';
import AssetWorkRequests from './AssetWorkRequests';
import {useTranslation} from 'react-i18next';

const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_SEARCH_RESULTS.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};
const ViewAssetBottomSheet = ({ navigation, route }) => {
  const parsedData = parseResponse({ data: route.params.Data});
  const {t, i18n} = useTranslation();
//  console.log('route bottom tab',parsedData)
  const Tab = createBottomTabNavigator();

  const HeaderRight = () => {
    return (
      <View style={{ flexDirection: 'row', gap: 5, right: i18n.language === 'ar' ? wp(1) : wp(2) }}>
        <LogoutIcon Logout="Reset" />
        <NotificationIcon Notification="Menu" />
      </View>
    );
  };
  
  const HeaderLeft = () => {
    return (
      <View style={{ marginLeft: 10 }}>
        <ArrowBack
          name={i18n.language === 'ar' ? 'arrow-forward' : 'arrow-back'}
          size={30}
          color="#008AA9"
          onPress={() => navigation.goBack()}
          style={{ right: i18n.language === 'ar' ? wp(1) : wp(0) }}
        />
      </View>
    );
  };
  const commonOptions = {
    headerTitleStyle: {
      fontSize: fontScale(16),
    },
    headerShown: true,
    headerTitleAlign: 'center',
    headerRight: () => i18n.language === 'en' ? <HeaderRight /> : <HeaderRight />,
    headerLeft: () => (i18n.language === 'en' ? <HeaderLeft /> : <HeaderLeft />),
  }

  return (
    <View style={styles.container}>
      <Tab.Navigator
        initialRouteName="Summary"
        screenOptions={{
          tabBarLabelStyle: {
            fontSize: fontScale(12),
            textAlign: 'center',
          },
          tabBarStyle: {
            height: hp(6.5),
            width: wp(100),
          },

          tabBarActiveTintColor: Colors.BlueLagoon,
          tabBarInactiveTintColor: 'black',
        }}>
        <Tab.Screen
          name = {t("Summary")}
          component={ViewAssetResult}
          initialParams={{ route }}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon
                name="folder"
                size={30}
                color={Colors.BlueLagoon}
              />
            ),
          }}
        />
        <Tab.Screen
          name={t("Work Orders")}
          component={AssetWorkOrders}
          initialParams={{data: parsedData[0],from:'VIEW_ASSET' }}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="bag-add" size={30} color={Colors.BlueLagoon} />
            ),
          }}
        />
        <Tab.Screen
          name= {t("Work Requests")}
          component={AssetWorkRequests}
          initialParams={{data: parsedData[0],from:'VIEW_ASSET' }}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="document-text-sharp" size={30} color="#008AA9" />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white
  },

})

export default ViewAssetBottomSheet;