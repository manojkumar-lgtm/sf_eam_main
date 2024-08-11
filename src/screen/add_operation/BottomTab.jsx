import { View, Text } from 'react-native';
import React from 'react';
const Tab = createBottomTabNavigator();
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import OperationResult from './OperationResult';
import { fontScale, hp, wp } from '../../constants/Styles';
import NotificationIcon from '../../components/NotificationIcon';
import LogoutIcon from '../../components/LogoutIcon';
import Icon from 'react-native-vector-icons/Entypo';
import ArrowBack from 'react-native-vector-icons/Ionicons';
import Colors from '../../constants/Colors';
import WorkOrderAddOperation from './WorkOrderAddOperation';
import WorkOrderCompletion from '../work_order_competion/WorkOrderCompletion';
import WorkOrderAddMaterial from '../add_material/WorkOrderAddMaterial';
import { useIsFocused } from '@react-navigation/native';

const BottomTab = ({ navigation,route }) => {
  const isFocused = useIsFocused();
  console.log('bottom tab route',route)
  const HeaderRight = () => {
    return (
      <View style={{ flexDirection: 'row', gap: 5 }}>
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
    headerLeft: () => <HeaderLeft onPress={() => navigation.goBack()} />,
  };


  const Completion = () => {
    return (
      <View style={{
        alignSelf: 'center',
        flex: 1,
        width: '100%',
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center'

      }}><Text>Completion</Text></View>
    )
  }
  const ClockIn = () => {
    return (
      <View style={{
        alignSelf: 'center',
        flex: 1,
        width: '100%',
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center'

      }}><Text>CLock-In</Text></View>
    )
  }
  const Materials = () => {
    return (
      <View style={{
        alignSelf: 'center',
        flex: 1,
        width: '100%',
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center'

      }}><Text>Materials</Text></View>
    )
  }

  const Add = () => {
    
    return (
      <View>
      
      </View>
      
    )
  }

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: wp(2),
        backgroundColor: Colors.white,
      }}>
      <Tab.Navigator
        initialRouteName="Details"      
        screenOptions={{
          tabBarLabelStyle: {
            fontSize: fontScale(12),
            textAlign: 'center',
          },
          tabBarActiveTintColor: Colors.BlueLagoon,
          tabBarInactiveTintColor: 'black',
        }}>
        <Tab.Screen
          name="Add"
          component={WorkOrderAddOperation}
          initialParams={{ route }}        
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon
                name="circle-with-plus"
                size={30}
                color={Colors.BlueLagoon}
              />
            ),
            tabBarStyle: { display: 'none' } 
          }}
        />
        <Tab.Screen
          name="Details"
          component={OperationResult}
          initialParams={{ route }}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="archive" size={30} color={Colors.BlueLagoon} />
            ),
            tabBarStyle:{ height: hp(6.5), width: wp(100), marginStart: -wp(5) },
          }}
        />
        <Tab.Screen
          name="Materials"
          component={WorkOrderAddMaterial}         
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="folder" size={30} color="#008AA9" />
            ),
            tabBarStyle:{display:'none'}
          }}
        />
        <Tab.Screen
          name="Clock-in"
          component={ClockIn}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="clock" size={30} color="#008AA9" />
            ),
            tabBarStyle:{display:'none'}
          }}
        />
        <Tab.Screen
          name="Completion"
          component={WorkOrderCompletion}
          options={{
            ...commonOptions,
            tabBarIcon: ({ color, size }) => (
              <Icon name="layers" size={30} color="#008AA9" />
            ),
            tabBarStyle:{display:'none'}
          }}
        />
      </Tab.Navigator>
    </View>
  );
};

export default BottomTab;
