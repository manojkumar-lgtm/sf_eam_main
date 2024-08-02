import { View, Text } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTranslation} from 'react-i18next';
const SeparateAttachmentIcon = () => {
    const {t, i18n} = useTranslation();
  return (
    <View
    style={{
      flexDirection: 'row',
      gap:i18n.language === 'en'?10:20,
      borderWidth: 1,
      width: 130,
      height: 50,
      borderColor: '#008AA9',
      alignSelf: 'flex-start',
      marginTop: 33,
      borderRadius: 5,
    }}>
    <Icon
      name="cloud-upload"
      size={20}
      color="#008AA9"
      style={{marginLeft: 12, marginTop: 15}}
    />
    <Text
      style={{
        fontSize: i18n.language === 'en' ? 14 : 15,
        color: '#008AA9',
        marginTop: 15,
      }}>
      {t('Attachment')}
    </Text>
  </View>
  )
}

export default SeparateAttachmentIcon;