import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Colors from '../../constants/Colors';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import DateAndTime from '../../components/DateAndTime';
import CommonButton from '../../components/CommonButton';
import {useTranslation} from 'react-i18next';
import {hp, wp} from '../../constants/Styles';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getOrgId,
  getUserId,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import {ToastError, ToastSuccess} from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';

const WorkOrderAddMaterial = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [operation, setOperation] = useState('');
  const [itemType, setItemType] = useState('Stocked Inventory');
  const [itemTypeCode, setItemTypeCode] = useState('1');
  const [lineType, setLineType] = useState('');
  const [item, setItem] = useState('');
  const [itemId, setItemId] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [quantityAmount, setQuantityAmount] = useState('');
  const [UOM, setUOM] = useState('');
  const [requiredDate, setRequiredDate] = useState('');
  const [operationDescription, setOperationDescription] = useState('');
  const [subinventory, setSubinventory] = useState('');
  const [locator, setLocator] = useState('');
  const [locatorId, setLocatorId] = useState('');
  const [onHand, setOnHand] = useState('0');
  const [available, setAvailable] = useState('0');
  const [issuedQuantity, setIssuedQuantity] = useState('0');
  const [allocatedQuantity, setAllocatedQuantity] = useState('0');
  const [currency, setCurrency] = useState('SAR');
  const [itemCost, setItemCost] = useState('');
  const [autoRequestMaterial, setAutoRequestMaterial] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setIsloading] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [entityId, setEntityId] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [height, setHeight] = useState(40);
  const [initialDateTime, setInitialDateTime] = useState('');
  const [isStoreAccess, setIsStoreAccess] = useState('N');

  const [status, setStatus] = useState('');

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID[0]);
      } else {
        setOrgId('');
      }
    };

    if (route.params.from === 'MATERIAL_LIST') {
      const fromOperationResult = route.params.route.params.data;
      console.log('goess', route.params.route.params.data);
      if (fromOperationResult) {
        setOperation(fromOperationResult.OPERATION_NUMBER);
        setOperationDescription(fromOperationResult.OP_DESC);
        setEntityId(fromOperationResult.WIP_ENTITY_ID);
        setInitialDateTime(
          formatDate(fromOperationResult.SCHEDULED_START_DATE),
        );
      }
      // setOperation(fromOperationResult.OPERATION_NUMBER)
      // setOperationDescription(fromOperationResult.OP_DESC);
      // setEntityId(fromOperationResult.WIP_ENTITY_ID);
      // setInitialDateTime(formatDate(fromOperationResult.SCHEDULED_START_DATE))
    }
    if (route.params.from === 'ADD_MATERIAL') {
      console.log('from add mateiral');
      setInitialDateTime(defaultFormatDate());
    }

    getOrgID();
    checkStoreResp();
  }, []);
  const checkStoreResp = async () => {
    const isStore = await AsyncStorage.getItem('IS_STORE_RESP');
    isStore === 'Y' ? setIsStoreAccess('Y') : setIsStoreAccess('N');
  };

  const GoToPage = page => {
    setCurrentPage(page);
  };
  const handleOperation = value => {
    setOperation(value);
  };
  const handleItemType = option => {
    setIsDropdownOpen(false);
    setItemType(option.MEANING);
    setItemTypeCode(option.LOOKUP_CODE);
    console.log('option', option);
  };
  const handleLineType = value => {
    setLineType(value);
  };
  const handleItem = option => {
    setIsDropdownOpen(false);
    setItem(option.SEGMENT1);
    setItemId(option.INVENTORY_ITEM_ID);
    setItemDescription(option.DESCRIPTION);
    setUOM(option.UOM);
    setOnHand(option.ON_HAND);
    setAvailable(option.AVAILABE_QTY);
  };
  const handleItemDescription = value => {
    setItemDescription(value);
  };
  const handleQuantityAmount = value => {
    setQuantityAmount(value);
    setIssuedQuantity(value);
  };
  const handleUOM = value => {
    setUOM(value);
  };
  const handleRequiredDate = date => {
    setRequiredDate(date);
  };
  const handleOperationDescription = value => {
    setOperationDescription(value);
  };
  const handleSubinventory = option => {
    setIsDropdownOpen(false);
    setSubinventory(option.SECONDARY_INVENTORY_NAME);
    // handleSubinventoryAvailableQtyAPI(option.SECONDARY_INVENTORY_NAME)
  };
  const handleLocator = option => {
    setIsDropdownOpen(false);
    setLocator(option.CONCATENATED_SEGMENTS);
    setLocatorId(option.INVENTORY_LOCATION_ID);
    handleLocatorAvailableQtyAPI(option.INVENTORY_LOCATION_ID);
  };
  const handleOnHand = value => {
    setOnHand(value);
  };
  const handleAvailable = value => {
    setAvailable(value);
  };
  const handleIssuedQuantity = value => {
    setIssuedQuantity(value);
  };
  const handleAllocatedQuantity = value => {
    setAllocatedQuantity(value);
  };
  const handleCurrency = value => {
    setCurrency(value);
  };
  const handleItemCost = value => {
    setItemCost(value);
  };
  const handleAutoRequestMaterial = option => {
    setIsDropdownOpen(false);
    setAutoRequestMaterial(option);
  };
  const handleComment = value => {
    setComment(value);
  };
  const handleAdd = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const reqDate = route.params.route.params.data;
    const payload = {
      XX_ADD_MATERIAL_Input: {
        InputParameters: {
          P_INVENTORY_ITEM_ID: itemId,
          P_REQUIRED_QUANTITY: quantityAmount,
          P_OPERATION_SEQ_NUM: operation,
          P_WIP_ENTITY_ID: entityId,
          P_ITEM_TYPE: itemTypeCode,
          P_REQ_DATE: formatDate(reqDate.SCHEDULED_START_DATE),
          P_SUBINV: subinventory,
          P_LOCATOR_ID: locatorId,
          // "P_AUTO_REQUEST_MATERIAL": autoRequestMaterial, // comment
          P_COMMENTS: comment,
        },
      },
    };

    console.log('Add Material payload', payload);
    try {
      const response = await axios.post(
        `${baseURL}/woMaterial/xx_add_material/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      console.log('response Add Material', response.data, response);
      const {X_RETURN_STATUS} = response.data.OutputParameters;
      console.log('Return Status', X_RETURN_STATUS);
      if (response.status === 200) {
        if (X_RETURN_STATUS === 'S') {
          ToastSuccess(t('Success'), t('Material Added'));
          setStatus(X_RETURN_STATUS);
          if (isStoreAccess === 'N') {
            if (route.params.from === 'MATERIAL_LIST') {
              navigation.navigate('Operation Result');
            } else {
              navigation.goBack();
            }
          }
        }
      } else {
        ToastError(t('Error'));
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };
  const formatDate = formatDate => {
    const date = new Date(formatDate);
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };
  const defaultFormatDate = () => {
    const date = new Date();
    return date.toLocaleString('sv-SE').replace('T', ' ');
  };
  const handleSubinventoryAvailableQtyAPI = async value => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const payload = {
      GET_AVAILABLE_ON_HAND_QTY_Input: {
        InputParameters: {
          P_ORGANIZATION_ID: orgId,
          P_INVENTORY_ITEM_ID: itemId,
          P_SUBINVENTORY_CODE: value,
          P_LOCATOR_ID: locatorId,
        },
      },
    };
    console.log('paylaod', payload);

    try {
      const response = await axios.post(
        `${baseURL}/woMaterial/get_available_on_hand_qty/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      const {X_RETURN_STATUS} = response.data.OutputParameters;
      const {X_QOH} = response.data.OutputParameters;
      const {X_ATT} = response.data.OutputParameters;
      if (response.status === 200) {
        if (X_RETURN_STATUS === 'S') {
          setOnHand(X_QOH);
          setAvailable(X_ATT);
        }
      } else {
        ToastError(t('Error'));
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };
  const handleLocatorAvailableQtyAPI = async value => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const payload = {
      GET_AVAILABLE_ON_HAND_QTY_Input: {
        InputParameters: {
          P_ORGANIZATION_ID: orgId,
          P_INVENTORY_ITEM_ID: itemId,
          P_SUBINVENTORY_CODE: subinventory,
          P_LOCATOR_ID: value,
        },
      },
    };
    console.log('paylaod', payload);

    try {
      const response = await axios.post(
        `${baseURL}/woMaterial/get_available_on_hand_qty/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      const {X_RETURN_STATUS} = response.data.OutputParameters;
      const {X_QOH} = response.data.OutputParameters;
      const {X_ATT} = response.data.OutputParameters;
      if (response.status === 200) {
        if (X_RETURN_STATUS === 'S') {
          setOnHand(X_QOH);
          setAvailable(X_ATT);
        }
      } else {
        ToastError(t('Error'));
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };
  const handleIssueMaterial = async () => {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader =
      'Basic ' +
      btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    const getUserIdData = await getUserId();
    const userId = getUserIdData.userID;
    console.log('userId', userId);
    const payload = {
      PROCESSMATERIALTRANSACTION_Input: {
        InputParameters: {
          P_INVENTORY_ITEM_ID: itemId,
          P_REQUIRED_QUANTITY: quantityAmount,
          P_OPERATION_SEQ_NUM: operation,
          P_WIP_ENTITY_ID: entityId,
          P_UOM: UOM,
          P_SUB_CODE: subinventory,
          P_ORG_ID: orgId,
          P_USER_ID: userId,
          P_LOCATOR_ID: locatorId,
        },
      },
    };

    console.log('Issue Material payload', payload);
    try {
      const response = await axios.post(
        `${baseURL}/woMaterial/processmaterialtransaction/`,
        payload,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          },
        },
      );
      setIsloading(false);
      console.log('response Issue Material', response.data, response);
      const {X_STATUS} = response.data.OutputParameters;
      const {X_ERROR} = response.data.OutputParameters;
      if (response.status === 200) {
        if (X_STATUS === 'S') {
          ToastSuccess(t('Success'), t('Material Issued'));
          if (route.params.from === 'MATERIAL_LIST') {
            navigation.navigate('Operation Result');
          } else {
            navigation.goBack();
          }
        } else {
          if (X_ERROR !== null) {
            ToastError(X_ERROR);
          }
        }
      } else {
        ToastError(t('Error'));
      }
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'), error.toString());
    }
  };

  // const RenderPageContent = page => {
  //   switch (page) {
  //     case 1:
  //       return (
  //         <ScrollView style={{
  //           marginBottom: hp(6),
  //         }}
  //           showsVerticalScrollIndicator={false}
  //         >
  //           <TextInputField
  //             value={operation}
  //             label={t('Operation')}
  //             onChangeText={handleOperation}
  //           />
  //           <SelectBox
  //             value={itemType}
  //             label={t('Item Type')}
  //             onSelect={handleItemType}
  //             endPoint={'/woMaterial/list_of_item_type/'}
  //             responseKey={'LIST_OF_ITEM_TYPE'}
  //           />
  //           <TextInputField
  //             value={lineType}
  //             label={t('lineType')}
  //             onChangeText={handleLineType}
  //           />
  //           <SelectBox
  //             value={item}
  //             label={t('Item')}
  //             onSelect={handleItem}
  //             endPoint={'/woMaterial/list_of_item/'}
  //             responseKey={'LIST_OF_ITEM'}
  //             OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ITEM_NUMBER=`}
  //           />
  //           <TextInputField
  //             value={itemDescription}
  //             label={t('Item Description')}
  //             onChangeText={handleItemDescription}
  //           />
  //           <TextInputField
  //             value={quantityAmount}
  //             label={t('Quantity/Amount')}
  //             onChangeText={handleQuantityAmount}
  //           />
  //           <TextInputField
  //             value={UOM}
  //             label={t('UOM')}
  //             onChangeText={handleUOM}
  //           />
  //           <DateAndTime
  //             label={t("Required Date")}
  //             onSelect={handleRequiredDate}
  //           />
  //           <TextInputField
  //             value={operationDescription?operationDescription:fromDescription}
  //             label={t('Operation Description')}
  //             onChangeText={handleOperationDescription}
  //           />
  //         </ScrollView>
  //       );
  //     case 2:
  //       return (
  //         <ScrollView style={{
  //           marginBottom: hp(6),
  //         }}
  //           showsVerticalScrollIndicator={false}
  //         >
  //           <SelectBox
  //             value={subinventory}
  //             label={t('Sub inventory')}
  //             onSelect={handleSubinventory}
  //             endPoint={'/woMaterial/list_of_subinventory/'}
  //             responseKey={'LIST_OF_SUBINVENTORY'}
  //             OrgId={`?P_ORGANIZATION_ID=${orgId}&P_SUBINVENTORY_NAME=`}
  //           />
  //           <SelectBox
  //             value={locator}
  //             label={t('Locator')}
  //             onSelect={handleLocator}
  //             endPoint={'/woMaterial/list_of_locator/'}
  //             responseKey={'LIST_OF_LOCATOR'}
  //             OrgId={`?P_ORGANIZATION_ID=${orgId}&P_SUBINV_CODE=&P_LOCATOR_NAME=`}
  //           />
  //           <TextInputField
  //             value={onHand}
  //             label={t('On hand')}
  //             onChangeText={handleOnHand}
  //           />
  //           <TextInputField
  //             value={available}
  //             label={t('Available')}
  //             onChangeText={handleAvailable}
  //           />
  //           <TextInputField
  //             value={issuedQuantity}
  //             label={t('Issued Quantity')}
  //             onChangeText={handleIssuedQuantity}
  //           />
  //           <TextInputField
  //             value={allocatedQuantity}
  //             label={t('Allocated Quantity')}
  //             onChangeText={handleAllocatedQuantity}
  //           />
  //           <TextInputField
  //             value={currency}
  //             label={t('Currency')}
  //             onChangeText={handleCurrency}
  //           />
  //         </ScrollView>
  //       );
  //     case 3:
  //       return (
  //         <ScrollView style={{
  //           marginBottom: hp(6),
  //         }}
  //           showsVerticalScrollIndicator={false}
  //         >
  //           <TextInputField
  //             value={itemCost}
  //             label={t('Item Cost')}
  //             onChangeText={handleItemCost}
  //           />
  //           <SelectBox
  //             value={autoRequestMaterial}
  //             label={t('Auto Request Material')}
  //             onSelect={handleAutoRequestMaterial}
  //             endPoint={'/woMaterial/list_auto_request_mtl/'}
  //             responseKey={'LIST_AUTO_REQUEST_MTL'}
  //             OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ITEM_NUMBER=`}
  //           />
  //           <TextInputField
  //             value={comment}
  //             numberOfLines={5}
  //             multiline={true}
  //             textInputStyle={{
  //               maxHeight: hp(14),
  //               height: hp(14),
  //             }}
  //             label={t('Comment')}
  //             onChangeText={handleComment}
  //           />
  //           <View
  //             style={{
  //               flexDirection: 'row',
  //               marginVertical: hp(3),
  //               justifyContent: 'space-around',
  //             }}>
  //             <TouchableOpacity >
  //               <CommonButton label={t('Add')} btnField="isNotCancelBtn" onPress={handleAdd} />
  //             </TouchableOpacity>
  //             <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancel} />
  //           </View>
  //         </ScrollView>
  //       );
  //     default:
  //       return null;
  //   }
  // };
  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <ScrollView
        style={{marginBottom: hp(6)}}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!isDropdownOpen}>
        <TextInputField
          value={operation}
          label={t('Operation')}
          onChangeText={handleOperation}
          // editable={false}
        />
        <SelectBox
          value={itemType}
          label={t('Item Type')}
          onSelect={handleItemType}
          endPoint={'/woMaterial/list_of_item_type/'}
          responseKey={'LIST_OF_ITEM_TYPE'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={lineType}
          label={t('Line Type')}
          onChangeText={handleLineType}
        />
        <SelectBox
          value={subinventory}
          label={t('Sub inventory')}
          onSelect={handleSubinventory}
          endPoint={'/woMaterial/list_of_subinventory/'}
          responseKey={'LIST_OF_SUBINVENTORY'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_SUBINVENTORY_NAME=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
          isInputValidationRequired={true}
        />
        <SelectBox
          value={item}
          label={t('Item')}
          onSelect={handleItem}
          endPoint={'/woMaterial/list_of_item/'}
          responseKey={'LIST_OF_ITEM'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_SUB_INV=${subinventory}&P_ITEM_NUMBER=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
          showScanner={true}
          isInputValidationRequired={true}
        />
        <TextInputField
          value={itemDescription}
          label={t('Item Description')}
          onChangeText={handleItemDescription}
          numberOfLines={5}
          multiline={true}
          textInputStyle={{
            maxHeight: hp(14),
            height: hp(14),
          }}
          editable={false}
        />
        <TextInputField
          value={quantityAmount}
          label={t('Quantity/Amount')}
          onChangeText={handleQuantityAmount}
          keyboardType="number-pad"
        />
        <TextInputField
          value={UOM}
          label={t('Unit Of Measure')}
          onChangeText={handleUOM}
          editable={false}
        />
        <DateAndTime
          label={t('Required Date')}
          onSelect={handleRequiredDate}
          defaultValue={initialDateTime}
        />
        <TextInputField
          value={operationDescription}
          label={t('Operation Description')}
          onChangeText={handleOperationDescription}
          // editable={false}
          multiline={true}
          textInputStyle={{
            height: height,
          }}
          onContentSizeChange={event => {
            setHeight(event.nativeEvent.contentSize.height);
          }}
        />
        {/* <SelectBox
          value={subinventory}
          label={t('Sub inventory')}
          onSelect={handleSubinventory}
          endPoint={'/woMaterial/list_of_subinventory/'}
          responseKey={'LIST_OF_SUBINVENTORY'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_SUBINVENTORY_NAME=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        /> */}
        <SelectBox
          value={locator}
          label={t('Locator')}
          onSelect={handleLocator}
          endPoint={'/woMaterial/list_of_locator/'}
          responseKey={'LIST_OF_LOCATOR'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_SUBINV_CODE=${subinventory}&P_LOCATOR_NAME=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <TextInputField
          value={onHand}
          label={t('On hand')}
          onChangeText={handleOnHand}
          // keyboardType="number-pad"
          editable={false}
        />
        <TextInputField
          value={available}
          label={t('Available')}
          onChangeText={handleAvailable}
          // keyboardType="number-pad"
          editable={false}
        />
        <TextInputField
          value={issuedQuantity}
          label={t('Issued Quantity')}
          onChangeText={handleIssuedQuantity}
          // keyboardType="number-pad"
          editable={false}
        />
        <TextInputField
          value={allocatedQuantity}
          label={t('Allocated Quantity')}
          onChangeText={handleAllocatedQuantity}
          // keyboardType="number-pad"
          editable={false}
        />
        <TextInputField
          value={currency}
          label={t('Currency')}
          onChangeText={handleCurrency}
        />

        {/* <SelectBox
          value={autoRequestMaterial}
          label={t('Auto Request Material')}
          onSelect={handleAutoRequestMaterial}
          endPoint={'/woMaterial/list_auto_request_mtl/'}
          responseKey={'LIST_AUTO_REQUEST_MTL'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ITEM_NUMBER=`}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        /> */}
        <TextInputField
          value={comment}
          numberOfLines={5}
          multiline={true}
          textInputStyle={{
            maxHeight: hp(14),
            height: hp(14),
          }}
          label={t('Comment')}
          onChangeText={handleComment}
        />
        <View
          style={{
            flexDirection: 'row',
            marginVertical: hp(3),
            justifyContent: 'space-around',
          }}>
          {status === 'S' && isStoreAccess === 'Y' ? (
            <CommonButton
              label={t('Issue')}
              btnField="isNotCancelBtn"
              onPress={handleIssueMaterial}
            />
          ) : (
            <CommonButton
              label={t('Add')}
              btnField="isNotCancelBtn"
              onPress={handleAdd}
            />
          )}
          <CommonButton
            label={t('Cancel')}
            btnField="isCancelBtn"
            onPress={handleCancel}
          />
        </View>
      </ScrollView>
      {/* {RenderPageContent(currentPage)} */}

      {/* <View style={styles.bottomView}>
        {currentPage === 1 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage + 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-end', }]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-right" : "keyboard-arrow-left"} size={30} color="white" />
          </TouchableOpacity>
        )}
        {currentPage === 2 && (
          <View style={{
            flexDirection: 'row',
            marginHorizontal: hp(3),
            justifyContent: 'space-between', gap: 250
          }}>
            <TouchableOpacity
              onPress={() => GoToPage(currentPage - 1)}
              style={[styles.arrowContainer]}>
              <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-left" : "keyboard-arrow-right"} size={30} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => GoToPage(currentPage + 1)}
              style={[styles.arrowContainer, { alignSelf: 'flex-end', }]}>
              <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-right" : "keyboard-arrow-left"} size={30} color="white" />
            </TouchableOpacity>
          </View>
        )
        }
        {currentPage === 3 && (
          <TouchableOpacity
            onPress={() => GoToPage(currentPage - 1)}
            style={[styles.arrowContainer, { alignSelf: 'flex-start', }]}>
            <MaterialIcons name={i18n.language === 'en' ? "keyboard-arrow-left" : 'keyboard-arrow-right'} size={30} color="white" />
          </TouchableOpacity>
        )}
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  bottomView: {
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(8),
    shadowColor: 'black',
    alignItems: 'center',
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    shadowOffset: {
      width: -5,
      height: -5,
    },
  },
  arrowContainer: {
    backgroundColor: Colors.BlueLagoon,
    height: hp(6),
    width: hp(6),
    borderRadius: hp(6 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  leftArrowContainer: {
    backgroundColor: Colors.BlueLagoon,
    height: hp(6),
    width: hp(6),
    borderRadius: hp(6 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
});

export default WorkOrderAddMaterial;
