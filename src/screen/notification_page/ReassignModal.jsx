import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Modal,
    TouchableOpacity,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../constants/Colors';
import { Card, RadioButton } from 'react-native-paper';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import { fontScale, hp, wp } from '../../constants/Styles';
import TextInputField from '../../components/TextInputField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getPersonId, getApiAuthCredentials } from '../../StoreData/Storage';
import { ToastError, ToastSuccess } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';



const ReassignModal = (props) => {
    const navigate = useNavigation();
    const NotificationDetails = props.Data;
    const NoteData = props.Note;
    const NotificationId = props.NotificationID;
    const notify=props.notify
    const notificationType=props.type
    const [loading, setIsloading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [assign, setAssign] = useState('');
    const [value, setValue] = useState("D");
    const [comment, setComments] = useState('');
    const [personId, setPersonId] = useState('');
    const { t, i18n } = useTranslation();
    const [notes, setNotes] = useState('');
    const [action, setAction] = useState('');
    const [assignUserName, setAssignUserName] = useState('');

    useEffect(() => {
        const getPersonID = async () => {
            const personIDData = await getPersonId();
            if (personIDData) {
                setPersonId(personIDData.personID);
            }
        };
        getPersonID();
    }, []);


    const handleAssign = (option) => {
        setAssign(option.DISPLAY_NAME);
        setAssignUserName(option.USER_NAME);
    };
    const handleSecondAssign = (option) => {
        setAssignSecond(option);
    }
    const handleOkNotify=async()=>{
        // console.log("Type ===>", notificationType);
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem('instance_url');
        const credentials = await getUserCredentials();
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        let payload = '';
        const notifyPayload={
            "CLOSE_NOTIFICATION_Input": {
                "InputParameters": {
                    "P_NID": NotificationId
                }
            }
        }

        const acknowledgePayload={
            "CLOSE_NOTIFICATION_Input": {
                "InputParameters": {
                    "P_NID": NotificationId,
                    "P_NOTIFY_TYPE": "TASK_ASSIGN",
                    "P_USER_NAME": credentials.username,
                    "P_FUNCMODE": "RESPOND"
                }
            }
        }

        if(notificationType === "TASK_ASSIGN") {
            payload = acknowledgePayload;
        } else {
            payload = notifyPayload;
        }

        // console.log("PAYLOAD ======> ",payload);

    

    try {
        const response = await axios.post(`${baseURL}/woNotifications/close_notification/`,
            payload, {
            headers: {//
                'Authorization': authHeader,
                'Content-Type': 'application/json'
            },
        });
        setIsloading(false);
        console.log('Okay Response', response, response.data)
        const { P_SUCCESS_FLAG } = response.data.OutputParameters;
        const { P_ERROR_MSG } = response.data.OutputParameters;
        console.log('P_Error_Message', P_ERROR_MSG)
        if (response.status === 200) {
            if ("S" === P_SUCCESS_FLAG) {
                ToastSuccess(t('Success'), P_ERROR_MSG);
                navigate.navigate('Notifications', {Data: {}, "from": "REASSIGN_MODEL"});
            } else {
                navigate.navigate('Notifications', {Data: {}, "from": "REASSIGN_MODEL"});
                ToastError(t('Error'),P_ERROR_MSG);
            }

        } else {
            ToastError(t('Error'));
            navigate.goBack();
        }
    } catch (error) {
        setIsloading(false);
        ToastError(t('Error'),error.toString());
    }
}
    
    const handleApprove = async () => {
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem('instance_url');
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const payload = {
            "APPROVE_REJECT_NOTIF_Input": {
                "InputParameters": {
                    "P_PERSON_ID": personId,
                    "P_ACTION": "APPROVED",
                    "P_NOTIFICATION_ID": NotificationId,
                    "P_NOTES": NoteData
                }
            }
        }

        try {
            const response = await axios.post(`${baseURL}/woNotifications/approve_reject_notif/`,
                payload, {
                headers: {//
                    'Authorization': authHeader,
                    'Content-Type': 'application/json'
                },
            });
            setIsloading(false);
            console.log('Approved Response', response, response.data)
            const { P_SUCCESS_FLAG } = response.data.OutputParameters;
            const { P_ERROR_MSG } = response.data.OutputParameters;
            console.log('P_Error_Message', P_ERROR_MSG)
            if (response.status === 200) {
                if ("S" === P_SUCCESS_FLAG) {
                    ToastSuccess(t('Success'), t('Approved Successfully'));
                    navigate.navigate('Notifications', {Data: {}, "from": "REASSIGN_MODEL"});
                }
                else
                    ToastError(t('Error'),P_ERROR_MSG);

            } else {
                ToastError(t('Error'));
            }
        } catch (error) {
            setIsloading(false);
            ToastError(t('Error'),error.toString());
        };

    };
    
    const handleReject = async () => {
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem('instance_url');
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const payload = {
            "APPROVE_REJECT_NOTIF_Input": {
                "InputParameters": {
                    "P_PERSON_ID": personId,
                    "P_ACTION": "REJECTED",
                    "P_NOTIFICATION_ID": NotificationId,
                    "P_NOTES": NoteData
                }
            }
        }

        try {
            const response = await axios.post(`${baseURL}/woNotifications/approve_reject_notif/`,
                payload, {
                headers: {//
                    'Authorization': authHeader,
                    'Content-Type': 'application/json'
                },

            });
            setIsloading(false);
            console.log('Reject Response', response, response.data, payload)
            const { P_SUCCESS_FLAG } = response.data.OutputParameters;
            const { P_ERROR_MSG } = response.data.OutputParameters;
            console.log('P_Error_Message', P_ERROR_MSG)
            if (response.status === 200) {
                if ("S" === P_SUCCESS_FLAG) {
                    ToastSuccess(t('Success'), t('Rejected Successfully'));
                    navigate.navigate('Notifications', {Data: {}, "from": "REASSIGN_MODEL"});
                }
                else
                    ToastError(t('Error'),P_ERROR_MSG);
            } else {
                ToastError(t('Error'));
            }
        } catch (error) {
            setIsloading(false);
            ToastError(t('Error'),error.toString());
        };

    };
    const handleModalSubmit = async () => {
        if(assign !== '')
        {
        setIsloading(true);
        const baseURL = await AsyncStorage.getItem('instance_url');
        const authCredentials = await getApiAuthCredentials();
        const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
        const NotificationId = NotificationDetails.NOTIFICATION_ID
        const payload = {
            "REASSIGN_NOTIF_Output": {
                "InputParameters": {
                    "P_NOTIFICATION_ID": NotificationId,
                    "P_MODE": value,
                    "P_NEW_ROLE": assignUserName,
                    "P_COMMENTS": comment,
                    "P_PERSON_ID": personId
                }

            }
        }
        console.log('payload submit*** ', payload, `${baseURL}/woNotifications/reassign_notif/`)
        try {
            const response = await axios.post(`${baseURL}/woNotifications/reassign_notif/`,
                payload, {
                headers: {
                    'Authorization': authHeader,
                    'Content-Type': 'application/json'
                },

            });
            setIsloading(false);
            console.log('response modal assign', response.data.OutputParameters)
            const { P_SUCCESS_FLAG } = response.data.OutputParameters;
            const { P_ERROR_MSG } = response.data.OutputParameters;
            console.log('P Error _Msg', P_ERROR_MSG)
            if (response.status = 200) {
                if (P_SUCCESS_FLAG === "S") {
                    if(P_ERROR_MSG === null)
                    {
                        ToastSuccess(t('Success'), t('Reassigned Successfully'));
                        navigate.navigate('Notifications', {Data: {}, "from": "REASSIGN_MODEL"});
                    }
                    else{
                        ToastError(t('Error'),P_ERROR_MSG);
                    }
                    
                }
                else {
                    ToastError(t('Error'),P_ERROR_MSG)
                }

            }
            else { ToastError(t('Error')); }
        } catch (error) {
            setIsloading(false);
            ToastError(t('Error'),error.toString());
        } 
    }
        else{
            ToastError(t('Error'),t('Assign value is mandatory'))
        }
    };
    const handleComments = (value) => {
        setComments(value);
    };
    const handleCancel = () => {
        navigate.goBack();
    };
    const handleReassignModal = () => {
        setIsloading(true);
        setModalVisible(!modalVisible);
        setIsloading(false);
    };
    const handleModalActionMode = (value) => {
        setValue(value)
        console.log("valueee", value)
    }

if(notify){
    return(<View
                    style={{
                        position: 'absolute',
                        bottom: hp(5),
                        left: 15,
                        right: 15,
                    }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                        <CommonButton label={t('Acknowledge')} btnField="isNotCancelBtn" onPress={(item) => handleOkNotify(item)} />
                    </View>
            </View>
    )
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
                        {/* <View style={{marginLeft: 10, flexDirection: 'column'}}> */}
                        <SelectBox
                            value={assign}
                            label={t('Assignee')}
                            onSelect={handleAssign}
                            endPoint={'/woNotifications/get_assignee_lov/?P_DISPLAY_NAME='}
                            responseKey={'GET_ASSIGNEE_LOV'}
                        />


                        <View style={{ marginLeft: -wp(2), marginBottom: hp(1), flexDirection: "column", }}>
                            <RadioButton.Group
                                onValueChange={newValue => handleModalActionMode(newValue)}
                                value={value}
                            >
                                <View style={{ flexDirection: 'row', gap: 5 }}>
                                    <RadioButton value="D" color="#008AA9" />
                                    <Text style={{ color: '#000000', fontSize: 16, marginTop: hp(0.5) }}>
                                        {t('Delegate your response')}
                                    </Text>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 5 }}>
                                    <RadioButton value="T" color="#008AA9" />
                                    <Text style={{ color: '#000000', fontSize: 16, marginTop: hp(0.5) }}>
                                        {t('Transfer notification ownership')}
                                    </Text>
                                </View>
                            </RadioButton.Group>
                        </View>
                        <View style={{ marginLeft: 8 }}>
                            <TextInputField label={t('Comments')} value={comment} onChangeText={handleComments} />
                        </View>

                        <View
                            style={{
                                flexDirection: 'row',
                                marginTop: 30,
                                justifyContent: 'space-around',
                            }}>
                            <CommonButton label={t('Submit')} btnField="isNotCancelBtn" onPress={handleModalSubmit} />

                            <CommonButton
                                label={t('Cancel')}
                                btnField="isCancelBtn"
                                onPress={() => setModalVisible(!modalVisible)}
                            />
                        </View>
                    </View>
                </View>
            </Modal>

            {modalVisible ? null : (
                <View
                    style={{
                        position: 'absolute',
                        bottom: hp(5),
                        left: 15,
                        right: 15,
                    }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <CommonButton label={t('Approve')} btnField="isNotCancelBtn" onPress={(item) => handleApprove(item)} />
                        <CommonButton label={t('Reject')} btnField="isNotCancelBtn" onPress={() => handleReject()} />
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <CommonButton
                            label={t('Reassign')}
                            btnField="isNotCancelBtn"
                            onPress={() => handleReassignModal()}
                        />
                        <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancel} />
                    </View>
                </View>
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
        // marginTop: hp(5),
        width: '100%',
        height: '50%',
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
export default ReassignModal