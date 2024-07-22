import {View, Text} from 'react-native';
import React from 'react';
const Tab = createBottomTabNavigator();
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import OperationResult from './OperationResult';
import WorkOrderAddMaterial from '../add_material/WorkOrderAddMaterial';
import {fontScale, hp, wp} from '../../constants/Styles';
import NotificationIcon from '../../components/NotificationIcon';
import LogoutIcon from '../../components/LogoutIcon';
import Icon from 'react-native-vector-icons/Entypo';
import ArrowBack from 'react-native-vector-icons/Ionicons';
import Colors from '../../constants/Colors';

const BottomTab = ({navigation}) => {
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


  const Completion = ()=>{
    return(
        <View style={{
            alignSelf:'center',
            flex:1,
            width:'100%',
            backgroundColor:Colors.white,
            alignItems:'center',
            justifyContent:'center'

        }}><Text>Completion</Text></View>
    )
  }
  const ClockIn = ()=>{
    return(
        <View style={{
            alignSelf:'center',
            flex:1,
            width:'100%',
            backgroundColor:Colors.white,
            alignItems:'center',
            justifyContent:'center'

        }}><Text>CLock-In</Text></View>
    )
  }

  const Materials = ()=>{
    return(
        <View style={{
            alignSelf:'center',
            flex:1,
            width:'100%',
            backgroundColor:Colors.white,
            alignItems:'center',
            justifyContent:'center'

        }}><Text>Materials</Text></View>
    )
  }

  const Add = ()=>{
    return(
        <View style={{
            alignSelf:'center',
            flex:1,
            width:'100%',
            backgroundColor:Colors.white,
            alignItems:'center',
            justifyContent:'center'

        }}><Text>Add</Text></View>
    )
  }

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: wp(5),
        backgroundColor: Colors.white,
      }}>
      <Tab.Navigator
        initialRouteName="Details"
        screenOptions={{
          tabBarLabelStyle: {
            fontSize: fontScale(12),
            textAlign: 'center',
          },
          tabBarStyle: {
            height: hp(6.5),
            width: wp(100),
            marginStart: -wp(5),
          },
         
          tabBarActiveTintColor: Colors.BlueLagoon,
          tabBarInactiveTintColor: 'black',
        }}>
        <Tab.Screen
          name="Add"
          component={Add}
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
              <Icon
                name="circle-with-plus"
                size={30}
                color={Colors.BlueLagoon}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Details"
          component={OperationResult}
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
              <Icon name="archive" size={30} color={Colors.BlueLagoon} />
            ),
          }}
        />
        <Tab.Screen
          name="Materials"
          component={Materials}
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
              <Icon name="folder" size={30} color="#008AA9" />
            ),
          }}
        />
        <Tab.Screen
          name="Clock-in"
          component={ClockIn}
          options={{
            ...commonOptions,
            tabBarIcon: ({color, size}) => (
              <Icon name="clock" size={30} color="#008AA9" />
            ),
          }}
        />
        <Tab.Screen
          name="Completion"
          component={Completion}
          options={{
            ...commonOptions,

            tabBarIcon: ({color, size}) => (
              <Icon name="layers" size={30} color="#008AA9" />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  );
};

export default BottomTab;
