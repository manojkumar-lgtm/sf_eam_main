import { View, Text, StyleSheet } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials, getUserId, getOrgId,getApiAuthCredentials } from '../../StoreData/Storage';
import { ToastError } from '../../utils/Utils';
import CustomProgressBar from '../../components/CustomProgressBar';
import { hp, fontScale } from '../../constants/Styles';

const parseResponse = (response) => {
  const rows = response.data.OutputParameters.GET_SEARCH_RESULTS.Row;
  return rows.map(row => {
    const parsedRow = {};
    row.Column.forEach(column => {
      parsedRow[column['@name']] = column['$'];
    });
    return parsedRow;
  });
};

const ViewAssets = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [loading, setIsloading] = useState(false);
  const [assetNumber, setAssetNumber] = useState('');
  const [category, setCategory] = useState('');
  const [assetRoute, setAssetRoute] = useState('');
  const [assetStatus, setAssetStatus] = useState('');
  const [orgId, setOrgId] = useState('');
  const[isDropdownOpen, setIsDropdownOpen] = useState(false);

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
  const GoToViewAssetResultPage = () => {
    navigation.navigate('ViewAssetBottomSheet');
  };
  const handleAssetNumber = (value) => {
    setAssetNumber(value);
  };
  const handleCategory = (option) => {
    setIsDropdownOpen(false);
    setCategory(option.CATEGORY_NAME);
  };
  const handleAssetRoute = (option) => {
    setAssetRoute(option)
  };
  const handleAssetStatus = (option) => {
    setIsDropdownOpen(false);
    setAssetStatus(option.INSTANCESTATUS);
  };

  const handleSearch = async () => {
    if(assetNumber !== "")
    {
    setIsloading(true);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
  
    
    try {
      const response = await axios.get(`${baseURL}/viewAssets/get_search_results/?P_ORGANIZATION_ID=${orgId}&P_ASSET_NUMBER=${assetNumber}&P_CATEGORY_NAME=${category}&P_STATUS=${assetStatus}`,
        {
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/json'
          }
        }
      )
      setIsloading(false);
      const Data = response.data;
      console.log('asset data',Data)
      const { GET_SEARCH_RESULTS } = response.data.OutputParameters;
      if (response.status === 200) {
        if (GET_SEARCH_RESULTS === null) {
          ToastError(t('Error'),t('No data found'));
        }
        else {
          navigation.navigate('ViewAssetBottomSheet', { Data });
        }
      }
    }
    catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
      console.log('assets error',error)
    }
  }
    else
    {
      ToastError(t('Error'),t('Please Enter Asset Number'));
    }

  };
  const handleCancel = () => {
    navigation.goBack()
  };
  const handleDropdownToggle = (isOpen) => {
    setIsDropdownOpen(isOpen);
  };
  return (
    <View style={styles.container}>
      <CustomProgressBar visible={loading} />
      <View scrollEnabled={!isDropdownOpen} >
        <TextInputField
          label={t("Asset Number")}
          value={assetNumber}
          onChangeText={handleAssetNumber}
        />
        <SelectBox
          label={t('Category')}
          value={category}
          onSelect={handleCategory}
          endPoint={'/viewAssets/get_asset_category/'}
          responseKey={'GET_ASSET_CATEGORY'}
          OrgId={'?P_CATEGORY='}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)} 
          // isOpen={handleDropdownToggle} // Pass the toggle handler
          // onToggle={isDropdownOpen}
        />
        {/* <SelectBox
        label={t('Asset Route')}
        value={assetRoute}
        onSelect={handleAssetRoute}
        endPoint={''}
        responseKey={''}
        OrgId={''}
      /> */}
        <SelectBox
          label={t('Asset Status')}
          value={assetStatus}
          onSelect={handleAssetStatus}
          endPoint={'/viewAssets/get_asset_status/'}
          responseKey={'GET_ASSET_STATUS'}
          OrgId={'?P_STATUS='}
          onDropdownToggle={(isOpen) => setIsDropdownOpen(isOpen)}
        //  isOpen={handleDropdownToggle} // Pass the toggle handler
        //   onToggle={isDropdownOpen}
        />
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginTop: hp(2)
        }}>
          <CommonButton label={t('Search')} btnField="isNotCancelBtn" onPress={handleSearch} />
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancel} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  bottomView: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,

  },
  bottomText: { color: 'black', fontSize: fontScale(14), fontFamily: 'Mulish-Medium' }
});

export default ViewAssets;