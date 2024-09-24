import React from 'react';
import { View } from 'react-native';
import LoginPage from './src/screen/login_page/Login';
import './src/Translation/i18n';
import InstanceDetails from './src/screen/login_page/InstanceDetails';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LogoutIcon from './src/components/LogoutIcon';
import NotificationIcon from './src/components/NotificationIcon';
import Icon from 'react-native-vector-icons/Ionicons';
import Menu from './src/screen/menu_page/Menu';
import { fontScale } from './src/constants/Styles';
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
import ListPageCompletion from './src/screen/work_order_competion/ListPageCompletion';
import ViewAssets from './src/screen/view_asset/ViewAssets';
import ViewAssetResult from './src/screen/view_asset/ViewAssetResult';
import ViewAssetBottomSheet from './src/screen/view_asset/ViewAssetBottomSheet';
import WorkRequestDetails from './src/screen/work_req/WorkRequestDetails';
import SearchWorkReq from './src/screen/work_req/SearchWorkReq';
import AddWorkReq from './src/screen/work_req/AddWorkReq';
import WorkReqResult from './src/screen/work_req/WorkReqResult';
import WorkOrderCompletion from './src/screen/work_order_competion/WorkOrderCompletion';
import Responsibility from './src/screen/responsibility/Responsibility';
import AssetDetails from './src/screen/view_asset/ViewAssetsDetails';
import DigitalSignature from './src/screen/add_operation/DigitalSignature';
import SignatureModal from './src/screen/add_operation/SignatureModal';
import sampleScreen from './src/screen/add_operation/sampleScreen';
import attachmentScreen from './src/screen/add_operation/sampleScreen';
import AttachmentScreen from './src/screen/add_operation/sampleScreen';
import MaterialList from './src/screen/add_material/MaterialList';

const App = () => {
  const Stack = createNativeStackNavigator();

  const DefaultStack = () => {
    const navigation = useNavigation();

    const HeaderRight = () => {
      return (
        <View style={{ flexDirection: 'row', gap: 5 }}>
          <LogoutIcon Logout="Reset" />
          <NotificationIcon Notification="Menu" />
        </View>
      );
    };
    const HeaderLeft = ({ onPress }) => {
      return (
        <Icon name={'arrow-back'} size={30} color="#008AA9" onPress={onPress} />
      );
    };
    const commonOptions = (navigation, goToScreenName) => ({
      headerTitleStyle: {
        fontSize: fontScale(16),
      },
      headerShown: true,
      headerTitleAlign: 'center',
      headerRight: () => <HeaderRight />,
      headerLeft: () => (
        <HeaderLeft onPress={() => navigation.navigate(goToScreenName)} />
      ),
    });
    const commonOptionsGoBack =(navigation)=>({
      headerTitleStyle: {
        fontSize: fontScale(16),
      },
      headerShown: true,
      headerTitleAlign: 'center',
      headerRight: () => <HeaderRight />,
      headerLeft: () => (
        <HeaderLeft onPress={() => navigation.goBack()} />
      ),
    })

    return (
      <Stack.Navigator
        initialRouteName={'SpashScreen'}
        mode="modal"
        headerMode="none">
        <Stack.Screen
          options={{ headerShown: false }}
          name="SpashScreen"
          component={Spash}></Stack.Screen>

        <Stack.Screen
          options={{ headerShown: false }}
          name="LoginPage"
          component={LoginPage}></Stack.Screen>

        <Stack.Screen
          options={{ headerShown: false }}
          name="BottomTab"
          component={BottomTab}></Stack.Screen>

        <Stack.Screen
          options={{ headerShown: false }}
          name="Instance"
          component={InstanceDetails}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Menu"
          component={Menu}></Stack.Screen>
        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Search Work Order"
          component={SearchWorkOrder}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Orders"
          component={SearchWorkOrdersListPage}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Order Details"
          component={WorkOrderResult}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Notifications"
          component={Notifications}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Details"
          component={NotificationDescription}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Search Request"
          component={SearchWorkOrderRequest}></Stack.Screen>
        <Stack.Screen
          options={({ navigation }) =>  commonOptionsGoBack(navigation)}
          name="Request"
          component={Request}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) =>  commonOptionsGoBack(navigation)}
          name="Request Details"
          component={RequestDetails}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Create Work Order"
          component={AddEditWorkOrder}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Operation Details"
          component={OperationList}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) =>
            commonOptionsGoBack(navigation)
          }
          name="Operation Result"
          component={OperationResult}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Order Add Material"
          component={WorkOrderAddMaterial}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Operation Search Order"
          component={OperationSearchWorkOrder}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Operation Order Result"
          component={OperationSearchOrderResult}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Order Add Operation"
          component={WorkOrderAddOperation}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="List Page Completion"
          component={ListPageCompletion}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="View Asset"
          component={ViewAssets}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Asset Result"
          component={ViewAssetResult}></Stack.Screen>

        <Stack.Screen
          options={{ headerShown: false }}
          name="ViewAssetBottomSheet"
          component={ViewAssetBottomSheet}></Stack.Screen>
           <Stack.Screen
         // options={{  }}
          name="ViewAssetDetails"
          component={AssetDetails}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Request Details"
          component={WorkRequestDetails}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Search Work Request"
          component={SearchWorkReq}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Add Work Request"
          component={AddWorkReq}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Request Result"
          component={WorkReqResult}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Order Completion"
          component={WorkOrderCompletion}></Stack.Screen>

        <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Responsibility"
          component={Responsibility}></Stack.Screen>

          {/* <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Operation Completion"
          component={DigitalSignature}></Stack.Screen> */}
             <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Operation Completion"
          component={SignatureModal}></Stack.Screen>
         <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="attachment"
          component={AttachmentScreen}></Stack.Screen>
          <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Material List"
          component={MaterialList}></Stack.Screen>
        
      </Stack.Navigator>
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="DefaultScreens"
          component={DefaultStack}
          options={{ headerShown: false }}></Stack.Screen>
      </Stack.Navigator>
      <Toast ref={ref => Toast.setRef(ref)} />
    </NavigationContainer>
  );
};

export default App;