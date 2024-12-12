import { View, Text, StyleSheet, ScrollView, Modal, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import CommonButton from '../../components/CommonButton';
import { fontScale, hp, wp } from '../../constants/Styles';
import TextInputField from '../../components/TextInputField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getPersonId, getUserId, getOrgId,getApiAuthCredentials} from '../../StoreData/Storage';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import SeparateEditIcon from '../../components/SeparateEditIcon';
import { useNavigation } from '@react-navigation/native';

const LongDescriptionModal = (props) => {
       console.log('props long description',props,)

    const [loading, setIsloading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [longDescription, setLongDescription] = useState('');
    const [personId, setPersonId] = useState('');
    const { t, i18n } = useTranslation();
    const [orgId, setOrgId] = useState('');
    const [userId, setUserId] = useState('');
    useEffect(() => {
        const getPersonID = async () => {
            const personIDData = await getPersonId();
            if (personIDData) {
                setPersonId(personIDData.personID);
            }
        };
        const getOrgID = async () => {
            const orgIDData = await getOrgId();
            if (orgIDData) {
                const orgIDString = JSON.parse(orgIDData.orgID);
                const orgID = orgIDString.map(org => org.ORG_ID);
                setOrgId(orgID[0]);
            }
            else { setOrgId(''); }
        };
        const getUserID = async () => {
            const userIdData = await getUserId();
            if (userIdData) {
                const getUserID = userIdData.userID;
                setUserId(getUserID);
            } else {
                setUserId('');
            }
        };
        setLongDescription('');
        getPersonID();
        getOrgID();
        getUserID();
    }, []);

    const handleUpdateDescription = async () => {
        //   console.log('description',description)

        if (longDescription !== "") {
            setIsloading(true);
            const baseURL = await AsyncStorage.getItem('instance_url');
            const authCredentials = await getApiAuthCredentials();
            const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
            const entityId = props.Data.WIP_ENTITY_ID;
            const departmentId = props.Data.DEPARTMENT_ID;
            const sequenceNumber = props.Data.OPERATION_NUMBER;
            const operationDescription = props.Data.OP_DESC;
           
            const payload = {
                "UPDATE_OP_DESCRIPTION_Input": {
                    "InputParameters": {
                        "P_WIP_ENTITY_ID": entityId,
                        "P_ORG_ID": orgId,
                        "P_DESCRIPTION": operationDescription,
                        "P_LONG_DESC":longDescription,
                        "P_USER_ID": userId,
                        "P_DEPARTMENT_ID": departmentId,
                        "P_SEQ_NUMBER": sequenceNumber
                    }
                }
            }

            console.log('payload modal operation**', payload)

                try {
                    const response = await axios.post(`${baseURL}/woOpraction/update_op_description/`,
                        payload, {
                        headers: {
                            'Authorization': authHeader,
                            'Content-Type': 'application/json'
                        },

                    });
                    setIsloading(false);
                    const { X_RETURN_STATUS } = response.data.OutputParameters;
                    if (response.status === 200 && "S" === X_RETURN_STATUS) {
                        ToastSuccess(t('Success'), t('Description is Updated'));
                        props.handleInputChange(longDescription)
                        setModalVisible(!modalVisible);
                    }
                    else {
                        ToastError(t('Error'));
                    }

                    console.log('response Description', response.data, `${baseURL}/woOpraction/update_op_description/`)
                } catch (error) {
                    setIsloading(false);
                    ToastError(t('Error'),error.toString());
                }
            
            
        }
        else { ToastError(t('Error'),t('Please Add Description')); }
    };
    const handleEdit = () => {
        setIsloading(true);
        setModalVisible(!modalVisible);
        setIsloading(false);
    };
    const handleLongDescription = (value) => {
        console.log('value')
        setLongDescription(value)

    };
    const handleCancel = () => {
        setModalVisible(!modalVisible)
    }
    return (
        <View>
            <CustomProgressBar visible={loading} />
            <Modal
                animationType="fade"
                visible={modalVisible}
                backdropColor={'white'}
                transparent={true}
                onRequestClose={() => {
                    setModalVisible(!modalVisible);
                }}>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0, 0, 0, 0.25)',
                    }}>
                    <View style={styles.modalView}>
                        <View style={{ marginLeft: wp(1)}}>
                            <TextInputField
                                value={longDescription}
                                label={t('Description')}
                                numberOfLines={5}
                                multiline={true}
                                textInputStyle={{
                                    maxHeight: hp(14),
                                    height: hp(14),
                                }}
                                onChangeText={handleLongDescription}
                            />
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                marginTop: hp(2),
                                justifyContent: 'space-around',
                            }}>
                            <CommonButton label={t('Update')} btnField="isNotCancelBtn" onPress={handleUpdateDescription} />

                            <CommonButton
                                label={t('Cancel')}
                                btnField="isCancelBtn"
                                onPress={handleCancel}
                            />
                        </View>
                    </View>
                </View>
            </Modal>

            {modalVisible ? null : (
                <TouchableOpacity onPress={handleEdit}>
                    <SeparateEditIcon />
                </TouchableOpacity>
            )}
        </View>
    )

};
const styles = StyleSheet.create({
 
    modalView: {
        marginTop: hp(5),
        width: '100%',
        height: '70%',
        backgroundColor: Colors.white,
        borderRadius: 15,
        padding: 25,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    }
    
});
export default LongDescriptionModal;