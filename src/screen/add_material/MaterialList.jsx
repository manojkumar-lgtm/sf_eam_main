import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import { fontScale, hp, wp } from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getOrgId, getPersonId } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { ToastError } from '../../utils/Utils';
import Icon from 'react-native-vector-icons/Foundation';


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

const MaterialList = ({ route,navigation }) => {
    console.log('route material list***', route.params)
    const { t, i18n } = useTranslation();
    const [loading, setIsloading] = useState(false);
    const [materialList, setMaterialList] = useState([]);

    useEffect(() => {
        getMaterialList();
    }, []);
    const getMaterialList = async () => {
        console.log('called')
        setIsloading(true);
        const orgIDData = await getOrgId();
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map((org) => org.ORG_ID);
        const baseURL = await AsyncStorage.getItem("instance_url");
        const credentials = await getUserCredentials();
        const sequenceNumber = route.params.SequenceNumber;
        const workOrderId = route.params.WorkOrderId;
        const authHeader = "Basic " + btoa(credentials.username + ":" + credentials.password);
        console.log("URL ===>", orgID[0], `${baseURL}/woMaterial/list_of_wo_material/?P_ORGANIZATION_ID=${orgID[0]}&P_WORK_ORDER_ID=${workOrderId}&P_SEQ_NUM=${sequenceNumber}&P_MATERIAL=`
        );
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
            const {LIST_OF_WO_MATERIAL} = response.data.OutputParameters
            console.log('list ',LIST_OF_WO_MATERIAL)
            if (response.status == 200) {
                const parsedResponse = parseResponse(response);
                console.log('response', parsedResponse);
                 if(LIST_OF_WO_MATERIAL !== null )
                 {
                    setMaterialList(parsedResponse);
                 }
                 else{
                    setMaterialList(LIST_OF_WO_MATERIAL)
                 }
            } else {
                ToastError("Failed to get Material List");  
            }
        } catch (error) {
            setIsloading(false);
         //   ToastError(error.toString());
        }
    };


    // const materialDetails = [
    //     { label: t('Sequence Number'), value: materialList.OPERATION_SEQ_NUM },
    //     { label: t('Operation Description'), value: materialList.OPERATION_DESC },
    //     { label: t('Required Quantity'), value: materialList.REQUIRED_QUANTITY },
    //     { label: t('Quantity'), value: materialList.QUANTITY_PER_ASSEMBLY },
    //     { label: t('Subinventory'), value: materialList.SUPPLY_SUBINVENTORY },
    //     { label: t('Operation Department'), value: materialList.OP_DEPT },
    //     { label: t('Resource Sequence Number'), value: materialList.RESOURCE_SEQ_NUM },
    //     { label: t('Locator Id'), value: materialList.SUPPLY_LOCATOR_ID },
    //     { label: t('Auto Request Material'), value: materialList.AUTO_REQUEST_MATERIAL },
    //     { label: t('On hand'), value: materialList.ON_HAND },
    // ];

    const formatDate = (dateString) => {
        const dateObject = new Date(dateString);
        return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString('en-US', { hour12: false })}`
    };

  const goAddMaterial = ()=>{
    navigation.navigate('Work Order Add Material',{route,"from":'MATERIAL_LIST'});
  }

    return (
        <View style={styles.container}>
            <ScrollView style={{ backgroundColor: '#FFFFFF' }} showsVerticalScrollIndicator={false}>
                <CustomProgressBar visible={loading} />
                {materialList !== null ? (materialList.map((item, index) => (
                    <View
                        key={index}
                        style={styles.cardContainer}>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('SequenceNumber')}:</Text>
                            <Text style={styles.textValue}>{item.OPERATION_SEQ_NUM}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Operation Description')}:</Text>
                            <Text style={styles.textValue}>{item.OPERATION_DESC}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Required Quantity')}:</Text>
                            <Text style={styles.textValue}>{item.REQUIRED_QUANTITY}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Quantity')}:</Text>
                            <Text style={styles.textValue}>{item.QUANTITY_PER_ASSEMBLY}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Subinventory')}:</Text>
                            <Text style={styles.textValue}>{item.SUPPLY_SUBINVENTORY}</Text>
                        </View>
                        
                  
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('On hand')}:</Text>
                            <Text style={styles.textValue}>{item.ON_HAND}</Text>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.textTitle}>{t('Required Date')}:</Text>
                            <Text style={styles.textValue}>{formatDate(item.DATE_REQUIRED)}</Text>
                        </View>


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
    },
    cardContainer: {
        marginTop: 10,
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
    }
});

export default MaterialList;