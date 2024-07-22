import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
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


const ViewAssetBottomSheet = ({navigation}) => {

    const Tab = createBottomTabNavigator();

    const HeaderRight = () => {
        return (
          <View style={{flexDirection: 'row', gap: 5}}>
            <LogoutIcon Logout="Reset" />
            <NotificationIcon Notification="Menu" />
          </View>
        );
      };
      const HeaderLeft = () => {
        return (
          <ArrowBack
            name={'arrow-back'}
            size={30}
            color="#008AA9"
            onPress={() => navigation.goBack()}
          />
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
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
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
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
              <Icon name="bag-add" size={30} color={Colors.BlueLagoon} />
            ),
          }}
        />
        <Tab.Screen
          name="Work Requests"
          component={WorkRequestDetails}
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
              <Icon name="document-text-sharp" size={30} color="#008AA9" />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white
    },
    
})

export default ViewAssetBottomSheet