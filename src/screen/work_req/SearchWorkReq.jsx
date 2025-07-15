import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import Colors from '../../constants/Colors';
import {useTranslation} from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import Icon from 'react-native-vector-icons/AntDesign';
import CommonButton from '../../components/CommonButton';
import {fontScale, hp, wp} from '../../constants/Styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {
  getUserCredentials,
  getOrgId,
  getApiAuthCredentials,
} from '../../StoreData/Storage';
import CustomProgressBar from '../../components/CustomProgressBar';
import {ToastError, ToastSuccess} from '../../utils/Utils';

const SearchWorkReq = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const [status, setStatus] = useState('');
  const [reqNum, setRequestNum] = useState('');
  const [assetType, setAssetType] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [assignedDepartment, setAssignedDepartment] = useState('');
  const [orgId, setOrgId] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setIsloading] = useState(false);

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID);
      } else {
        setOrgId('');
      }
    };
    getOrgID();
  }, []);

  const GoToAddWorkReqPage = () => {
    navigation.navigate('Add Work Request');
  };
  const GoToWorkReqResultPage = async () => {
    if (
      reqNum !== '' ||
      status !== '' ||
      assetType !== '' ||
      assetNumber !== '' ||
      assignedDepartment !== ''
    ) {
      setIsloading(true);
      const baseURL = await AsyncStorage.getItem('instance_url');
      const authCredentials = await getApiAuthCredentials();
      const authHeader =
        'Basic ' +
        btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
      console.log(
        'url',
        `${baseURL}/workReq/work_request_search/?P_ORGANIZATION_ID=${orgId}&P_REQUEST_STATUS=${status}&P_REQ_DEPT=${assignedDepartment}&P_ASSET_NUMBER=${assetNumber}&P_ASSET_TYPE=${assetType}&P_REQUEST_NUMBER=${reqNum}`,
      );
      try {
        const response = await axios.get(
          `${baseURL}/workReq/work_request_search/?P_ORGANIZATION_ID=${orgId}&P_REQUEST_STATUS=${status}&P_REQ_DEPT=${assignedDepartment}&P_ASSET_NUMBER=${assetNumber}&P_ASSET_TYPE=${assetType}&P_REQUEST_NUMBER=${reqNum}`,
          {
            headers: {
              Authorization: authHeader,
              'Content-Type': 'application/json',
            },
          },
        );
        setIsloading(false);
        console.log('response Search work request', response.data);
        const Data = response.data;
        const {WORK_REQUEST_SEARCH} = response.data.OutputParameters;
        if (response.status === 200) {
          if (WORK_REQUEST_SEARCH === null) {
            ToastError('No data found');
          } else {
            navigation.navigate('Work Request Result', {
              data: Data,
              OutPutKey: 'WORK_REQUEST_SEARCH',
            });
          }
        } else {
          ToastError(t('Error'));
        }
        //http://ebsreh.dsfh.com:8000/webservices/rest/workReq/work_request_search/?P_ORGANIZATION_ID=366&P_REQUEST_STATUS=Pending Routing Load&P_REQ_DEPT=&P_ASSET_NUMBER=DSFH-14716&P_ASSET_TYPE=Rebuildable Inventory&P_REQUEST_NUMBER=4765512
        // if(response.status === 200)
        // {
        //   navigation.navigate('Work Request Result');
        // // If Above url getting Api then code will added
        // }
        // else{
        //   ToastError(t('Error'));

        // }
      } catch (error) {
        setIsloading(false);
        ToastError(t('Error'), error.toString());
      }
    } else {
      ToastError(t('Error'), t('Please fill atleast one search parameter'));
    }
  };
  const handleStatus = option => {
    setIsDropdownOpen(false);
    setStatus(option.STATUS);
  };
  const handleReqNum = value => {
    console.log('value', value);
    setRequestNum(value);
  };
  const handleAssetType = option => {
    setIsDropdownOpen(false);
    setAssetType(option.MEANING);
  };
  const handleAssetNumber = option => {
    setIsDropdownOpen(false);
    setAssetNumber(option.INSTANCE_NUMBER);
  };
  const handleAssignedDepartment = option => {
    setIsDropdownOpen(false);
    setAssignedDepartment(option.DEPARTMENT_CODE);
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View scrollEnabled={!isDropdownOpen}>
        <TextInputField
          label={t('Request Number')}
          value={reqNum}
          onChangeText={handleReqNum}
        />
        <SelectBox
          value={status}
          label={t('Status')}
          onSelect={handleStatus}
          endPoint={'/workReq/list_of_status/'}
          responseKey={'LIST_OF_STATUS'}
          // OrgId={'?P_MEANING='}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={assetType}
          label={t('Asset Type')}
          onSelect={handleAssetType}
          endPoint={'/workReq/asset_type/'}
          responseKey={'ASSET_TYPE'}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={assetNumber}
          label={t('Asset Number')}
          onSelect={handleAssetNumber}
          endPoint={'/workReq/asset_number/'}
          responseKey={'ASSET_NUMBER'}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />
        <SelectBox
          value={assignedDepartment}
          label={t('Assigned Department')}
          onSelect={handleAssignedDepartment}
          endPoint={'/workReq/assigned_dep/'}
          responseKey={'ASSIGNED_DEP'}
          isInputValidationRequired={true}
          OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
          onDropdownToggle={isOpen => setIsDropdownOpen(isOpen)}
        />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: hp(2),
          }}>
          <CommonButton
            label={t('Search')}
            btnField="isNotCancelBtn"
            onPress={GoToWorkReqResultPage}
          />
          <CommonButton
            label={t('Cancel')}
            onPress={handleCancel}
            btnField="isCancelBtn"
          />
        </View>

        <TouchableOpacity onPress={GoToAddWorkReqPage}>
          <Icon
            name="pluscircle"
            size={50}
            style={{
              alignSelf: 'flex-end',
              marginRight: wp(4),
              marginTop: hp(5),
            }}
            color={'#008AA9'}
          />
          {/* <Icon name="pluscircle" size={50} style={{ alignSelf: "flex-end", marginRight: 20, marginTop: 25, marginBottom: 30 }} color={'#008AA9'} /> */}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
});

export default SearchWorkReq;
