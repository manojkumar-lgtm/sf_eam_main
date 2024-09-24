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
import WorkOrderResult from '../work_order/WorkOrderResult';
import WorkRequestDetails from '../work_req/WorkRequestDetails';
import AssetDetails from './ViewAssetsDetails';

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
  

  console.log('route bottom tab',route,parsedData)
  const Tab = createBottomTabNavigator();

  const HeaderRight = () => {
    return (
      <View style={{ flexDirection: 'row', gap: 5, marginRight: 10 }}>
        <LogoutIcon Logout="Reset" />
        <NotificationIcon Notification="Menu" />
      </View>
    );
  };
  const HeaderLeft = () => {
    return (
      <View style={{ marginLeft: 10 }}>
        <ArrowBack
          name={'arrow-back'}
          size={30}
          color="#008AA9"
          onPress={() => navigation.goBack()}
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
    headerRight: () => <HeaderRight />,
    headerLeft: () => <HeaderLeft />,
  };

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
          name="Summary"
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
          name="Work Orders"
          component={WorkOrderResult}
          initialParams={{data: parsedData[0],from:'VIEW_ASSET' }}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="bag-add" size={30} color={Colors.BlueLagoon} />
            ),
          }}
        />
        <Tab.Screen
          name="Work Requests"
          component={WorkRequestDetails}
          initialParams={{data: parsedData[0] }}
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