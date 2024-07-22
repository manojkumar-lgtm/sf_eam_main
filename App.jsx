import React, {useState} from 'react';
import {View} from 'react-native';
import SelectBox from './src/components/SelectBox';
import DateAndTime from './src/components/DateAndTime';
import TextInputField from './src/components/TextInputField';
import LoginPage from './src/screen/login_page/Login';
import './src/Translation/i18n';
import InstanceDetails from './src/screen/login_page/InstanceDetails';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LogoutIcon from './src/components/LogoutIcon';
import NotificationIcon from './src/components/NotificationIcon';
import Colors from './src/constants/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
import Menu from './src/screen/menu_page/Menu';
import {fontScale} from './src/constants/Styles';
import SearchWorkOrder from './src/screen/work_order/SearchWorkOrder';
import SearchWorkOrdersListPage from './src/screen/work_order/SearchWorkOrdersListPage';
import WorkOrderResult from './src/screen/work_order/WorkOrderResult';
import Notifications from './src/screen/notification_page/Notifications';
import NotificationDescription from './src/screen/notification_page/NotificationDescription';
import Spash from './src/screen/splash_page/Spash';
import SearchWorkOrderRequest from './src/screen/work_order/SearchWorkOrderRequest';
import Request from './src/screen/work_order/tab_screen/Request';
import RequestDetails from './src/screen/work_order/tab_screen/RequestDetails';
import AddEditWorkOrder from './src/screen/work_order/AddEditWorkOrder';
import Toast from 'react-native-toast-message';
import OperationList from './src/screen/add_operation/OperationList';
import OperationResult from './src/screen/add_operation/OperationResult';
import BottomTab from './src/screen/add_operation/BottomTab';
import WorkOrderAddMaterial from './src/screen/add_material/WorkOrderAddMaterial';
import OperationSearchWorkOrder from './src/screen/add_operation/OperationSearchWorkOrder';
import OperationSearchOrderResult from './src/screen/add_operation/OperationSearchOrderResult';
import WorkOrderAddOperation from './src/screen/add_operation/WorkOrderAddOperation';

const App = () => {
  const [assetType, setAssetType] = useState(null);
  const [department, setDepartment] = useState(null);

  const handleSelectAssetType = value => {
    setAssetType(value);
  };
  const handleSelectDepartment = value => {
    setDepartment(value);
  };

  const testdata = [
    {id: '1', name: 'Item 1', description: 'Description 1'},
    {id: '2', name: 'Item 2', description: 'Description 2'},
    {id: '3', name: 'Item 3', description: 'Description 3'},
    {id: '4', name: 'Item 4', description: 'Description 4'},
    {id: '5', name: 'Item 5', description: 'Description 5'},
  ];

  const Stack = createNativeStackNavigator();

  const DefaultStack = () => {
    const navigation = useNavigation();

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
        <Icon
          name={'arrow-back'}
          size={30}
          color="#008AA9"
          onPress={() => navigation.navigate('Operation Search Order')}
          //Operation Search Order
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
      <Stack.Navigator
        initialRouteName={'SpashScreen'}
        mode="modal"
        headerMode="none">
        <Stack.Screen
          options={{headerShown: false}}
          name="SpashScreen"
          component={Spash}></Stack.Screen>
        <Stack.Screen
          options={{headerShown: false}}
          name="LoginPage"
          component={LoginPage}></Stack.Screen>

        <Stack.Screen
          options={{headerShown: false}}
          name="Instance"
          component={InstanceDetails}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Menu"
          component={Menu}></Stack.Screen>
        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Search Work Order"
          component={SearchWorkOrder}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Work Orders"
          component={SearchWorkOrdersListPage}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Work Order Details"
          component={WorkOrderResult}></Stack.Screen>
        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Notifications"
          component={Notifications}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Details"
          component={NotificationDescription}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Search Request"
          component={SearchWorkOrderRequest}></Stack.Screen>
        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Request"
          component={Request}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Request Details"
          component={RequestDetails}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Create Work Order"
          component={AddEditWorkOrder}></Stack.Screen>

        {/* <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Operation Details"
          component={OperationList}></Stack.Screen> */}

        {/* <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Operation Result"
          component={OperationResult}></Stack.Screen> */}

        <Stack.Screen
          options={{headerShown: false}}
          name="BottomTab"
          component={BottomTab}></Stack.Screen>


        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Operation Details"
          component={OperationList}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Operation Result"
          component={OperationResult}></Stack.Screen>

        <Stack.Screen
          options={{
            ...commonOptions,
          }}
          name="Work Order Add Material"
          component={WorkOrderAddMaterial}></Stack.Screen>

        <Stack.Screen 
          options={{
            ...commonOptions,
          }}
          name="Operation Search Order"
          component={OperationSearchWorkOrder}></Stack.Screen>

        <Stack.Screen 
          options={{
            ...commonOptions,
          }}
          name="Operation Order Result"
          component={OperationSearchOrderResult}></Stack.Screen>

        <Stack.Screen 
            options={{
              ...commonOptions,
            }}
          name="Work Order Add Operation"
          component={WorkOrderAddOperation}>

          </Stack.Screen>
      </Stack.Navigator>
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="DefaultScreens"
          component={DefaultStack}
          options={{headerShown: false}}></Stack.Screen>
      </Stack.Navigator>
      <Toast ref={ref => Toast.setRef(ref)} />
    </NavigationContainer>
  );
};

export default App;
