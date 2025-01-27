import React ,{useEffect,useCallback} from 'react';
import { View ,} from 'react-native';
import LoginPage from './src/screen/login_page/Login';
import './src/Translation/i18n';
import InstanceDetails from './src/screen/login_page/InstanceDetails';
import { NavigationContainer, useNavigation ,useFocusEffect} from '@react-navigation/native';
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
import AssetWorkOrders from './src/screen/view_asset/AssetWorkOrders';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Scanner } from './src/components/Scanner';
import FlashMessage from "react-native-flash-message";

const App = () => {
  const Stack = createNativeStackNavigator();
  const { t, i18n } = useTranslation();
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
        <Icon name={i18n.language === 'en' ? 'arrow-back' : 'arrow-forward'} size={30} color="#008AA9" onPress={onPress} />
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
    const commonOptionsGoBack = (navigation) => ({
      headerTitleStyle: {
        fontSize: fontScale(16),
      },
      headerShown: true,
      headerTitleAlign: 'center',
      headerRight: () => (i18n.language === 'en' ? <HeaderRight /> : <HeaderLeft onPress={() => navigation.goBack()} />),
      headerLeft: () => (
        i18n.language === 'en' ? <HeaderLeft onPress={() => navigation.goBack()} /> : <HeaderRight />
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
          name="Menu"
          component={Menu}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Menu")
          })}
        /> 
        <Stack.Screen
          name="Search Work Order"
          component={SearchWorkOrder}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Search Work Order")
          })}
        />

        <Stack.Screen
          //  options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Work Orders"
          component={SearchWorkOrdersListPage}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Orders")
          })}
        ></Stack.Screen>

        <Stack.Screen
          name="Work Order Details"
          component={WorkOrderResult}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Order Details")
          })}
        />

        <Stack.Screen
          name="Notifications"
          component={Notifications}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Notifications")
          })}
        />

        <Stack.Screen
          name="Details"
          component={NotificationDescription}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Details")
          })}
        />

        <Stack.Screen
          name="Search Request"
          component={SearchWorkOrderRequest}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Search Request")
          })}
        />
        <Stack.Screen
          name="Request"
          component={Request}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Request")
          })}
        />

        <Stack.Screen
          name="Request Details"
          component={RequestDetails}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Request Details")
          })}
        />

        <Stack.Screen
          name="Create Work Order"
          component={AddEditWorkOrder}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Create Work Order")
          })}
        />

        <Stack.Screen
          name="Operation Details"
          component={OperationList}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Operation Details")
          })}
        />

        <Stack.Screen
          name="Operation Result"
          component={OperationResult}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Operation Result")
          })}
        />

        <Stack.Screen
          name="Work Order Add Material"
          component={WorkOrderAddMaterial}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Order Add Material")
          })}
        />

        <Stack.Screen
          name="Operation Search Order"
          component={OperationSearchWorkOrder}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Operation Search Order")
          })}
        />

        <Stack.Screen
          name="Operation Order Result"
          component={OperationSearchOrderResult}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Operation Order Result")
          })}
        />

        <Stack.Screen
          name="Work Order Add Operation"
          component={WorkOrderAddOperation}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Order Add Operation")
          })}
        />

        <Stack.Screen
          name="List Page Completion"
          component={ListPageCompletion}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("List Page Completion")
          })}
        />

        <Stack.Screen
          name="View Asset"
          component={ViewAssets}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("View Asset")
          })}
        />

        <Stack.Screen
          name="Asset Result"
          component={ViewAssetResult}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Asset Result")
          })}
        />

        <Stack.Screen
          name="ViewAssetBottomSheet"
          component={ViewAssetBottomSheet}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("ViewAssetBottomSheet"),
            headerShown: false
          })}
        />

        <Stack.Screen
          name="ViewAssetDetails"
          component={AssetDetails}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("ViewAssetDetails")
          })}
        />

        <Stack.Screen
          name="Work Request Details"
          component={WorkRequestDetails}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Request Details")
          })}
        />

        <Stack.Screen
          name="Search Work Request"
          component={SearchWorkReq}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Search Work Request")
          })}
        />

        <Stack.Screen
          name="Add Work Request"
          component={AddWorkReq}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Add Work Request")
          })}
        />

        <Stack.Screen
          name="Work Request Result"
          component={WorkReqResult}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Request Result")
          })}
        />
        <Stack.Screen
          name="Work Order Completion"
          component={WorkOrderCompletion}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Work Order Completion")
          })}
        />

        <Stack.Screen
          name="Responsibility"
          component={Responsibility}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Responsibility")
          })}
        />


        {/* <Stack.Screen
          options={({ navigation }) => commonOptionsGoBack(navigation)}
          name="Operation Completion"
          component={DigitalSignature}></Stack.Screen> */}
        <Stack.Screen
          name="Operation Completion"
          component={SignatureModal}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Operation Completion")
          })}
        />

        <Stack.Screen
          name="attachment"
          component={AttachmentScreen}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Attachment")
          })}
        />

        <Stack.Screen
          name="Material List"
          component={MaterialList}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Material List")
          })}
        />

        <Stack.Screen
          name="Asset Work Orders"
          component={AssetWorkOrders}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: t("Asset Work Orders")
          })}
        />
        <Stack.Screen
          name="Scanner"
          component={Scanner}
          options={({ navigation }) => ({
            ...commonOptionsGoBack(navigation),
            title: "Scanner"
          })}
        />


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
      {/* <Toast ref={ref => Toast.setRef(ref)} /> */}
      <FlashMessage position="top" />
    </NavigationContainer>
  );
};

export default App;