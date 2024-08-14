import { View, Button, Alert } from 'react-native';
import SignatureScreen from 'react-native-signature-canvas';
import CommonButton from '../../components/CommonButton';
import React,{useState,useEffect,useRef} from 'react';
import { ToastError } from '../../utils/Utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials,  getUserId, getOrgId } from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import { useTranslation } from 'react-i18next';
import { fontScale, hp, wp } from '../../constants/Styles';
import Colors from '../../constants/Colors';

const SignatureModal = ({route,onOK}) => {
    console.log('route***',route,)
//    const operationDetail = route.route.params.operationDetails;
    // const entityId = operationDetail.WIP_ENTITY_ID;
    // const sequenceNumber = operationDetail.RESOURCE_SEQ_NUM;
    // const departmentId = operationDetail.DEPARTMENT_ID;
    // const startDate = operationDetail.SCHEDULED_START_DATE;
    // const endDate = operationDetail.SCHEDULED_COMPLETION_DATE;
    // const duration = operationDetail.DURATION_HOURS;
  
    const [loading, setIsloading] = useState(false);
    const [orgId, setOrgId] = useState('');
    const [userId, setUserId] = useState('');
    const { t, i18n } = useTranslation();
    const [isSigned, setIsSigned] = useState(false);
    useEffect(() => {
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
    
        getOrgID();
        getUserID();
      }, []);
  const ref = useRef(null);

  const handleSignature = (signature) => {
  //  console.log('sign',signature);
   //  setIsSigned(true); 
 //   onOK(signature);
   
    Alert.alert("Signature Saved", "Your signature has been captured successfully.");
   
  };

  const handleClear = () => {
    console.log('signed',isSigned)
      Alert.alert(
        "Clear Signature",
        "Are you sure you want to clear the signature?",
        [
          {
            text: "No",
            style: "cancel",
          },
          {
            text: "Yes",
            onPress: () => {
              ref.current.clearSignature();
              setIsSigned(false); 
            },
          },
        ]
      );
  };

//   const handleConfirm = () => {
//     ref.current.readSignature();
//   };
  const handleEnd = () => {
    ref.current.readSignature();
  };
  const handleData = (data) => {
    console.log('data',data);
  };
  const handleComplete = async()=>{
  //  handleConfirm();
    handleSignature();
   
//     setIsloading(true);
// const baseURL = await AsyncStorage.getItem('instance_url');
// const credentials = await getUserCredentials();
// const authHeader = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
// const payload = {
//   "XX_COMPLET_OPRACTION_Input": {
//     "InputParameters": {
//       "p_user_id": userId,
//       "P_wip_entity_id": entityId,
//       "p_organization_id": orgId,
//       "P_SEQ_NUM": sequenceNumber,
//       "P_DEPARTMENT_ID": departmentId,
//       "p_actual_start_date": startDate,
//       "p_actual_end_date": endDate,
//       "p_actual_duration": duration
//     }
//   }
// }
// console.log('object',payload,`${baseURL}/woOpraction/xx_complet_opraction/`)
// try {
//   const response = await axios.post(`${baseURL}/woOpraction/xx_complet_opraction/`,
//     payload, {
//     headers: {
//       'Authorization': authHeader,
//       'Content-Type': 'application/json'
//     },

//   });
//   setIsloading(false);
//   const {X_RETURN_STATUS}  = response.data.OutputParameters;
//   if(response.status === 200 &&  "S" === X_RETURN_STATUS)
//   {ToastSuccess("Operation Completed");}
//   else{
//       ToastError("Error");
//   }
//   console.log('response Completion', response, `${baseURL}/woOpraction/xx_complet_opraction/`)

// } catch (error) {
//   setIsloading(false);
//   ToastError("Error", error);
// }
}

  return (
    <View style={{ flex:1, backgroundColor:Colors.white}}>
          <CustomProgressBar visible={loading}/>
          <View style={{  borderColor:Colors.white,width:'100%', borderWidth: 1,flex:1, }}>
     <SignatureScreen
        ref={ref}
        onOK={handleSignature}
        onEmpty={() => Alert.alert("No signature", "Please provide a signature.")}
        onEnd={handleEnd}
      //  descriptionText="Sign here"
       // clearText="Clear"
      //  confirmText="Save"
         webStyle={`.m-signature-pad--footer { display: none; marginTop: 0px; }`}
        autoClear={false} 
          style={{flex:1}}
        onGetData={handleData}
        // ref={ref}
        // onEnd={handleEnd}
        // onOK={handleSignature}
        // onEmpty={() => Alert.alert("No signature", "Please provide a signature.")}
        // onClear={handleClear}
        // onGetData={handleData}
        // autoClear={false}
        // descriptionText="text"
     />
     </View>
  
     <View style={{ flexDirection: 'row', marginVertical: hp(10), justifyContent: 'space-around' }}>
          <CommonButton label='Complete' btnField="isNotCancelBtn" onPress={handleComplete} />
          <CommonButton label='Clear' btnField="isCancelBtn" onPress={handleClear} />
        </View>
    </View>
  );
};

export default SignatureModal;
