import { View, Text } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useTranslation} from 'react-i18next';
const SeparateEditIcon = () => {
    const {t, i18n} = useTranslation();

  return (
    <View>
    <Icon name='edit' size={15} color="#008AA9" style ={{marginLeft:i18n.language === 'en'?5:0}} />
    </View>
  )
}

export default SeparateEditIcon;