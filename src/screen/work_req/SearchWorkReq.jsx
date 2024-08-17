import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { useTranslation } from 'react-i18next';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import Icon from 'react-native-vector-icons/AntDesign';
import CommonButton from '../../components/CommonButton';
import { fontScale, hp,wp } from '../../constants/Styles';
import { getOrgId } from '../../StoreData/Storage';
const SearchWorkReq = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [status, setStatus] = useState('');
  const [reqNum, setRequestNum] = useState('');
  const [assetType, setAssetType] = useState('');
  const [assetNumber, setAssetNumber] = useState('');
  const [assignedDepartment, setAssignedDepartment] = useState('');
  const [orgId, setOrgId] = useState('');

  useEffect(() => {
    const getOrgID = async () => {
      const orgIDData = await getOrgId();
      if (orgIDData) {
        const orgIDString = JSON.parse(orgIDData.orgID);
        const orgID = orgIDString.map(org => org.ORG_ID);
        setOrgId(orgID);
      }
      else { setOrgId(''); }
    };
    getOrgID();
  }, []);

  const GoToAddWorkReqPage = () => {
    navigation.navigate('Add Work Request');
  };
  const GoToWorkReqResultPage = () => {
    navigation.navigate('Work Request Result');
  };
  const handleStatus = value => {
    setStatus(value);
  };
  const handleReqNum = value => {
    setRequestNum(value);
  };
  const handleAssetType = value => {
    setAssetType(value);
  };
  const handleAssetNumber = value => {
    setAssetNumber(value);
  };
  const handleAssignedDepartment = value => {
    setAssignedDepartment(value);
  };

  return (
    <View style={styles.container}>
      <View>
      <TextInputField label={t('Request Number')} onChangeText={() => handleReqNum()} value={reqNum} />
      <SelectBox
        value={status}
        label={t('Status')}
        onSelect={handleStatus}
        endPoint={'/workReq/list_of_status/'}
        responseKey={'LIST_OF_STATUS'}
        OrgId={'?P_MEANING='}
      />
      <SelectBox
        value={assetType}
        label={t('Asset Type')}
        onSelect={handleAssetType}
        endPoint={'/workReq/asset_type/'}
        responseKey={'ASSET_TYPE'}
      />
      <SelectBox
        value={assetNumber}
        label={t('Asset Number')}
        onSelect={handleAssetNumber}
        endPoint={'/workReq/asset_number/'}
        responseKey={'ASSET_NUMBER'}
        OrgId={`?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=`}
      />
      <SelectBox
        value={assignedDepartment}
        label={t('Assigned Department')}
        onSelect={handleAssignedDepartment}
        endPoint={'/workReq/assigned_dep/'}
        responseKey={'ASSIGNED_DEP'}
        OrgId={`?P_ORGANIZATION_ID=${orgId}&P_DEPARTMENT=`}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: hp(2) }}>
        <CommonButton
          label={t('Search')}
          btnField="isNotCancelBtn"
          onPress={GoToWorkReqResultPage}
        />
        <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
      </View>

      <TouchableOpacity onPress={GoToAddWorkReqPage} >
        <Icon name="pluscircle" size={50} style={{ alignSelf: "flex-end", marginRight: wp(4), marginTop: hp(5) }} color={'#008AA9'} />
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
    padding: 20
  },
});

export default SearchWorkReq;
