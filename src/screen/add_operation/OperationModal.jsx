import { View, Text, StyleSheet, ScrollView, Modal, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import CommonButton from '../../components/CommonButton';
import { fontScale, hp, wp } from '../../constants/Styles';
import TextInputField from '../../components/TextInputField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getPersonId, getUserId, getOrgId } from '../../StoreData/Storage';
import { ToastError,ToastSuccess } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import SeparateEditIcon from '../../components/SeparateEditIcon';
import { useNavigation } from '@react-navigation/native';

const OperationModal = (props) => {
 //   console.log('props',props,description)
 console.log('going modal')
    const navigation = useNavigation();
    const [loading, setIsloading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [description, setDescription] = useState('');
    const [personId, setPersonId] = useState('');
    const { t, i18n } = useTranslation();
    const [orgId, setOrgId] = useState('');
    const [userId, setUserId] = useState('');
    const [returnStatus, setReturnStatus] = useState('')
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
        setDescription('');
        getPersonID();
        getOrgID();
        getUserID();
    }, []);

    const handleUpdateDescription = async () => {
        console.log('description',description)
        if(description !== "")
        {       
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem('instance_url');
        const credentials = await getUserCredentials();
        const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
        const entityId = props.Data.WIP_ENTITY_ID;
        const departmentId = props.Data.DEPARTMENT_ID;
        const sequenceNumber = props.Data.OPERATION_NUMBER;
        const payload = {
            "UPDATE_OP_DESCRIPTION_Input": {
                "InputParameters": {
                    "P_WIP_ENTITY_ID": entityId,
                    "P_ORG_ID": orgId,
                    "P_DESCRIPTION": description,
                    "P_USER_ID": userId,
                    "P_DEPARTMENT_ID": departmentId,
                    "P_SEQ_NUMBER": sequenceNumber
                }
            }
        }
        console.log('payload modal operation**',payload)
        try {
            const response = await axios.post(`${baseURL}/woOpraction/update_op_description/`,
                payload, {
                headers: {
                    'Authorization': authHeader,
                    'Content-Type': 'application/json'
                },

            });
            setIsloading(false);
            const {X_RETURN_STATUS}  = response.data.OutputParameters;
            if(response.status === 200 &&  "S" === X_RETURN_STATUS)
            {ToastSuccess("Description is Updated");
               setModalVisible(!modalVisible);
            }
            else{
                ToastError("Error");
            }

            console.log('response Description', response.data, `${baseURL}/woOpraction/update_op_description/`)
        } catch (error) {
            setIsloading(false);
            ToastError(error.toString());
        }
        }
        else
        { ToastError('Please Add Description')}
    };
    const handleEdit = () => {
        setModalVisible(!modalVisible);
    };
    const handleDescription = (value) => {
         console.log('value')
        setDescription(value)

    };
    const handleCancel = ()=>{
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
                        <View style={{ marginLeft: 8 }}>
                            <TextInputField
                              value={description}
                                label={t('Description')}
                                numberOfLines={5}
                                multiline={true}
                                textInputStyle={{
                                    maxHeight: hp(14),
                                    height: hp(14),
                                }}
                                onChangeText={handleDescription}
                            />
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                marginTop: 30,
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
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    cardContainer: {
        marginTop: 10,
        backgroundColor: Colors.CardBackground2,
        margin: 15,
        borderRadius: 10,
        padding: 15,
        borderWidth: 1,
        borderColor: Colors.BlueLagoon
        // shadowColor: 'black',
        // shadowRadius: 10,
        // shadowOpacity: 0.3,
        // elevation: 5,
        // shadowOffset: {
        //   width: 0,
        //   height: 5,
        // },
    },
    textContainer: { flexDirection: 'row', justifyContent: 'space-between' },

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
    centeredView: {
        alignSelf: 'center',
        justifyContent: 'center',
        marginBottom: hp(10),
    },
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
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
});
export default OperationModal;