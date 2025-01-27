import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import { fontScale, hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId, getPersonId, getUserId, getApiAuthCredentials } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import Icon from 'react-native-vector-icons/Foundation';
import CommonButton from '../../components/CommonButton';


const parseResponse = (response) => {
    //   console.log('parse response',response)
    const rows = response.data.OutputParameters.LIST_OF_WO_MATERIAL.Row;
    return rows.map(row => {
        const parsedRow = {};
        row.Column.forEach(column => {
            parsedRow[column['@name']] = column['$'];
        });
        return parsedRow;
    });
};

const MaterialList = ({ route, navigation }) => {
    //   console.log('route material list***', route.params)
    const { t, i18n } = useTranslation();
    const [loading, setIsloading] = useState(false);
    const [materialList, setMaterialList] = useState([]);
    const [isStoreAccess, setIsStoreAccess] = useState('N');

    useEffect(() => {
        getMaterialList();
        checkStoreResp();
    }, []);

    const checkStoreResp = async() => {
        const isStore = await AsyncStorage.getItem('IS_STORE_RESP');
        (isStore === 'Y') ? setIsStoreAccess('Y') : setIsStoreAccess('N');
        console.log("IS STORE ======> ", isStoreAccess);
    }


    const getMaterialList = async () => {
        console.log('called')
        setIsloading(true);
        const orgIDData = await getOrgId();
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map((org) => org.ORG_ID);
        const baseURL = await AsyncStorage.getItem("instance_url");
        const sequenceNumber = route.params.SequenceNumber;
        const workOrderId = route.params.WorkOrderId;
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        console.log("Material List URL ====> ", `${baseURL}/woMaterial/list_of_wo_material/?P_ORGANIZATION_ID=${orgID[0]}&P_WORK_ORDER_ID=${workOrderId}&P_SEQ_NUM=${sequenceNumber}&P_MATERIAL=`);
        try {
            const response = await axios.get(
                `${baseURL}/woMaterial/list_of_wo_material/?P_ORGANIZATION_ID=${orgID[0]}&P_WORK_ORDER_ID=${workOrderId}&P_SEQ_NUM=${sequenceNumber}&P_MATERIAL=`,
                {
                    headers: {
                        Authorization: authHeader,
                        "Content-Type": "application/json",
                    },
                }
            );

            setIsloading(false);
            const { LIST_OF_WO_MATERIAL } = response.data.OutputParameters
            console.log('list of material',LIST_OF_WO_MATERIAL,response.status)
            if (response.status == 200) {
                const parsedResponse = parseResponse(response);
              
                if (LIST_OF_WO_MATERIAL !== null) {
                    setMaterialList(parsedResponse);
                }
                else {
                    ToastError(t('Error'),t('No data found'));
                    setMaterialList(LIST_OF_WO_MATERIAL)
                }
            } else {
                ToastError(t('Error'), t('Failed to get Material List'));
            }
        } catch (error) {
            setIsloading(false);
           // console.log('error',error.data)
           // ToastError(t('Error'),error.toString());
        }
    };
    // console.log('material list',materialList)


    const formatDate = (dateString) => {
        const dateObject = new Date(dateString);
        return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`
    };

    const goAddMaterial = () => {
        navigation.navigate('Work Order Add Material', { route, "from": 'MATERIAL_LIST' });
    };
    const handleIssueMaterial = async (itemId) => {
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem("instance_url");
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const getUserIdData = await getUserId();
        const userId = getUserIdData.userID;
        const orgIDData = await getOrgId();
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map((org) => org.ORG_ID);
        console.log('userId', userId)
        //  console.log('Material List',materialList[0].SUPPLY_LOCATOR_ID)
        const item = materialList.find((material) => material.ITEM_ID === itemId);
        console.log('i', item)
        const payload = {
            "PROCESSMATERIALTRANSACTION_Input": {
                "InputParameters": {
                    "P_INVENTORY_ITEM_ID": item.ITEM_ID,
                    "P_REQUIRED_QUANTITY": item.REQUIRED_QUANTITY,
                    "P_OPERATION_SEQ_NUM": item.OPERATION_SEQ_NUM,
                    "P_WIP_ENTITY_ID": item.WIP_ENTITY_ID,
                    "P_UOM": item.UOM,
                    "P_SUB_CODE": item.SUPPLY_SUBINVENTORY,
                    "P_ORG_ID": orgID[0],
                    "P_USER_ID": userId,
                    "P_LOCATOR_ID": item.SUPPLY_LOCATOR_ID ? item.SUPPLY_LOCATOR_ID : "",
                },
            },

        }

        console.log("Issue Material payload", payload);
        try {
            const response = await axios.post(`${baseURL}/woMaterial/processmaterialtransaction/`,
                payload,
                {
                    headers: {
                        Authorization: authHeader,
                        "Content-Type": "application/json",
                    },
                }
            );
            setIsloading(false);
            console.log("response Issue Material", response.data, response);
            const { X_STATUS } = response.data.OutputParameters;
            const { X_ERROR } = response.data.OutputParameters;
            if (response.status === 200) {
                if (X_STATUS === "S") {
                    ToastSuccess(t('Success'), t('Material Issued'));
                    getMaterialList();
                    //navigation.goBack();


                }
                else {
                    if (X_ERROR !== null) {
                        ToastError(t('Error'),X_ERROR)
                    }

                }
            } else {
                ToastError(t('Error'));
            }
        } catch (error) {
            setIsloading(false);
            ToastError(t('Error'),error.toString());
        }

    };
    const handleDelete = async (itemId) => {
        setIsloading(true);

        const baseURL = await AsyncStorage.getItem("instance_url");
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const getUserIdData = await getUserId();
        const userId = getUserIdData.userID;
        const orgIDData = await getOrgId();
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map((org) => org.ORG_ID);
        console.log('userId', userId)

        const item = materialList.find((material) => material.ITEM_ID === itemId);
        console.log('i', item)
        const payload = {
            "": {
                "InputParameters": {

                },
            },

        }

        console.log("Delete Material", payload);
        try {
            const response = await axios.post(`${baseURL}`,
                payload,
                {
                    headers: {
                        Authorization: authHeader,
                        "Content-Type": "application/json",
                    },
                }
            );
            setIsloading(false);
            console.log("Delete Material", response.data, response);
            const { X_STATUS } = response.data.OutputParameters;
            const { X_ERROR } = response.data.OutputParameters;
            if (response.status === 200) {
                if (X_STATUS === "S") {



                }
                else {
                    if (X_ERROR !== null) {
                    }
                }
            } else {
                ToastError(t('Error'));
            }
        } catch (error) {
            setIsloading(false);
            ToastError(t('Error'),error.toString());
        }
    };
    const handleUpdate = async (itemId) => {
        setIsloading(true);

        const baseURL = await AsyncStorage.getItem("instance_url");
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const getUserIdData = await getUserId();
        const userId = getUserIdData.userID;
        const orgIDData = await getOrgId();
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map((org) => org.ORG_ID);
        console.log('userId', userId)

        const item = materialList.find((material) => material.ITEM_ID === itemId);
        console.log('i', item)
        const payload = {
            "": {
                "InputParameters": {

                },
            },

        }

        console.log("Update Material", payload);
        try {
            const response = await axios.post(`${baseURL}`,
                payload,
                {
                    headers: {
                        Authorization: authHeader,
                        "Content-Type": "application/json",
                    },
                }
            );
            setIsloading(false);
            console.log("Update Material", response.data, response);
            const { X_STATUS } = response.data.OutputParameters;
            const { X_ERROR } = response.data.OutputParameters;
            if (response.status === 200) {
                if (X_STATUS === "S") {
                }
                else {
                    if (X_ERROR !== null) {
                    }

                }
            } else {
                ToastError(t('Error'));
            }
        } catch (error) {
            setIsloading(false);
            ToastError(t('Error'),error.toString());
        }

    };

    return (
        <View style={styles.container}>
            <ScrollView style={{ backgroundColor: '#FFFFFF' }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: hp(6) }}>
                <CustomProgressBar visible={loading} />
                {materialList !== null ? (materialList.map((item, index) => (
                    <View
                        key={index}
                        style={styles.cardContainer}>
                        {/* <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('SequenceNumber')}:</Text>
                            <Text style={styles.textValue}>{item.OPERATION_SEQ_NUM}</Text>
                        </View> 
                         <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Operation Description')}:</Text>
                            <Text style={styles.textValue}>{item.OPERATION_DESC}</Text>
                        </View> */}
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Operation Department')}:</Text>
                            <Text style={styles.textValue}>{item.OP_DEPARTMENT}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Item Code')}:</Text>
                            <Text style={styles.textValue}>{item.ITEM}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Item Description')}:</Text>
                            <Text style={styles.textValue}>{item.ITEM_DESC}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Required Quantity')}:</Text>
                            <Text style={styles.textValue}>{item.REQUIRED_QUANTITY}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Issued Quantity')}:</Text>
                            <Text style={styles.textValue}>{item.QUANTITY_ISSUED}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Allocated Quantity')}:</Text>
                            <Text style={styles.textValue}>{item.QUANTITY_ALLOCATED}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Subinventory')}:</Text>
                            <Text style={styles.textValue}>{item.SUPPLY_SUBINVENTORY}</Text>
                        </View>
                        {/* <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Quantity')}:</Text>
                            <Text style={styles.textValue}>{item.QUANTITY_PER_ASSEMBLY}</Text>
                        </View> */}
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Unit Of Measure')}:</Text>
                            <Text style={styles.textValue}>{item.UOM}</Text>
                        </View>

                        {/* <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('On hand')}:</Text>
                            <Text style={styles.textValue}>{item.ON_HAND}</Text>
                        </View> */}
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Required Date')}:</Text>
                            <Text style={styles.textValue}>{formatDate(item.DATE_REQUIRED)}</Text>
                        </View>
                        <View style={{ alignSelf: 'center' }}>
                            {(Number(item.REQUIRED_QUANTITY) !== Number(item.QUANTITY_ISSUED) && isStoreAccess === 'Y') ? (
                                <CommonButton label={t('Issue')} btnField="isNotCancelBtn" onPress={() => handleIssueMaterial(item.ITEM_ID)} />) : null}
                        </View>
                        {/* <View style={{flexDirection:'row',    justifyContent: 'space-between'}}>
                            
                            <CommonButton label={t('Update')} btnField="isNotCancelBtn" onPress={() => handleUpdate(item.ITEM_ID)} />
                        </View>
                        <View style={{ flexDirection:'row' ,   justifyContent: 'space-between'}}>
                            <CommonButton label={t('Refresh')} btnField="isNotCancelBtn" onPress={() => handleIssueMaterial(item.ITEM_ID)} />
                            <CommonButton label={t('Delete')} btnField="isNotCancelBtn" onPress={() => handleDelete(item.ITEM_ID)} />
                        </View> */}
                    </View>
                ))) : []}


            </ScrollView>
            <View style={styles.bottomView}>
                <TouchableOpacity
                    style={{ alignItems: 'center' }}
                    onPress={goAddMaterial}
                >
                    <Icon
                        name="page-add"
                        size={30}
                        color="#008AA9"
                    />
                    <Text style={styles.bottomText}>
                        {t("Add Material")}
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: Colors.white,
        //  bottom:hp(22)
    },
    cardContainer: {
        //  marginTop: 10,
        backgroundColor: Colors.CardBackground2,
        borderRadius: 10,
        borderColor: Colors.BlueLagoon,
        borderWidth: 1,
        padding: 15,
        shadowColor: Colors.BlueLagoon,
        shadowRadius: 10,
        shadowOpacity: 0.3,
        elevation: 5,
        shadowOffset: {
            width: 0,
            height: 5,
        },
        //  bottom:hp(10),
        marginTop: hp(2)
    },
    textContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 3,
    },

    textTitle: {
        fontSize: fontScale(11),
        color: Colors.Black,
        width: '35%',
        fontFamily: 'Mulish-Bold',
    },
    textValue: {
        fontSize: fontScale(11),
        color: Colors.Black,
        width: '65%',
        textAlign: 'left',
        fontFamily: 'Mulish-Bold',
    },
    bottomView: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        justifyContent: 'space-around',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    bottomText: {
        color: 'black',
        fontSize: fontScale(14),
        fontFamily: 'Mulish-Medium'
    },
  
    
});

export default MaterialList;