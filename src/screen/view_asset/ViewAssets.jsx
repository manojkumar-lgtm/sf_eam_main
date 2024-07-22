import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useTranslation } from 'react-i18next';
import Colors from '../../constants/Colors';
import TextInputField from '../../components/TextInputField';
import SelectBox from '../../components/SelectBox';
import CommonButton from '../../components/CommonButton';

const ViewAssets = ({navigation}) => {
    const {t, i18n} = useTranslation();
    const GoToViewAssetResultPage = () => {
        navigation.navigate('ViewAssetBottomSheet');
      };
  return (
    <View style={styles.container}>
      <TextInputField label={t('Asset Number')} />
        <SelectBox label={t('Category')} />
        <SelectBox label={t('Asset Route')} />
        <SelectBox label={t('Asset Status')} />


        <View style={{flexDirection: 'row',justifyContent:'space-between',marginTop:30}}>
              <CommonButton label={t('Search')} btnField="isNotCancelBtn" onPress={GoToViewAssetResultPage}/>
            <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
          </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:Colors.white,
        padding:20
    }
})

export default ViewAssets