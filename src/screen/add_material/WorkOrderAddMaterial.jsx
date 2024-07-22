import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import Colors from '../../constants/Colors';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import DateAndTime from '../../components/DateAndTime';
import CommonButton from '../../components/CommonButton';
import {useTranslation} from 'react-i18next';
import {hp} from '../../constants/Styles';

const WorkOrderAddMaterial = ({navigation}) => {
  const {t, i18n} = useTranslation();

  const [currentPage, setCurrentPage] = useState(1);

  const GoToPage = page => {
    setCurrentPage(page);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TextInputField label={t('Operation')} />
        <SelectBox label={t('Item Type')} />
        <TextInputField label={t('Line Type')} />
        <SelectBox label={t('Item')} />
        <TextInputField label={t('Item Description')} />
        <TextInputField label={t('Quantity/Amount')} />
        <TextInputField label={t('UOM')} />

        <DateAndTime label={t('Required Date')} />
        <TextInputField label={t('Operation Description')} />
        <SelectBox label={t('Sub inventory')} />
        <SelectBox label={t('Locator')} />
        <TextInputField label={t('On hand')} />
        <TextInputField label={t('Available')} />
        <TextInputField label={t('Issued Quantity')} />
        <TextInputField label={t('Allocated Quantity')} />

        <TextInputField label={t('Currency')} />
        <TextInputField label={t('Item Cost')} />
        <SelectBox label={t('Auto Request Material')} />
        <TextInputField label={t('Comment')} />

        <View
          style={{
            flexDirection: 'row',
            marginVertical: hp(3),
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity>
            <CommonButton label={t('Add')} btnField="isNotCancelBtn" />
          </TouchableOpacity>
          <CommonButton label={t('Cancel')} btnField="isCancelBtn" />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    // padding: 20,
  },
});

export default WorkOrderAddMaterial;
