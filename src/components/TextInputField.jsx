import React, { useState,useRef} from 'react';
import {I18nManager,  StyleSheet, View, } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import Colors from '../constants/Colors';
import { hp } from '../constants/Styles';

const TextInputField = ({ label, Required = false, onChangeText, right, left, value, onContentSizeChange, secureTextEntry = false, textInputStyle, numberOfLines, multiline = false, editable, keyboardType,labelStyle,style }) => {
  // const [text, setText] = useState(value);
 // const nextInputRef = useRef(null);
  //console.log('value',value)
  const onTextChange = (value) => {
    // setText(value)
    onChangeText(value)
  }

  return (
    <View>
      <TextInput
        label={Required === "Required" ? label + ' *' : label}
        value={value}
        onChangeText={onTextChange}
        mode="outlined"
        numberOfLines={numberOfLines}
        multiline={multiline}
        editable={editable}
        style={[styles.textInputStyle, { ...textInputStyle }]}
        outlineStyle={styles.outlineStylet}
        activeOutlineColor={Colors.BlueLagoon}
        right={right}
        left={left}
        secureTextEntry={secureTextEntry}
        onContentSizeChange={onContentSizeChange}
        keyboardType={keyboardType}
        labelStyle={labelStyle}  // Dynamic label style
        // ref ={nextInputRef}
        // onSubmitEditing={() => {
        //   if (nextInputRef.current) {
        //     nextInputRef.current.focus();
        //   }}}
      />
    </View>
  )

}

const styles = StyleSheet.create({
  outlineStylet: {
    borderWidth: 1,
    borderColor: Colors.BlueLagoon,
    borderRadius: 5,
    fontFamily: 'Mulish-Bold',
    textAlignVertical: 'top',
  

  },
  textInputStyle: { marginTop: hp(1.5), backgroundColor: Colors.white, height: hp(5), maxHeight: hp(14), textAlignVertical: 'top', }
})

export default TextInputField;