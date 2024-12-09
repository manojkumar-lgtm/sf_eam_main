import React, { useState,useRef, useEffect} from 'react';
import {I18nManager,  StyleSheet, TouchableOpacity, View, } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import Colors from '../constants/Colors';
import { hp } from '../constants/Styles';
import { useNavigation } from '@react-navigation/native';


const TextInputField = ({ label, Required = false, onChangeText, right, left, value, onContentSizeChange, secureTextEntry = false, textInputStyle, numberOfLines, multiline = false, editable, keyboardType,labelStyle,style,showScanner=false }) => {
  // const [text, setText] = useState(value);
 // const nextInputRef = useRef(null);
  //console.log('value',value)
  const onTextChange = (value) => {
    // setText(value)
    onChangeText(value)
  }
  const navigation= useNavigation()
  const [dataFromCameraScreen, setDataFromCameraScreen] = useState(null);
useEffect(()=>{
  if(dataFromCameraScreen?.length>0){
    setDataFromCameraScreen(null)
    onTextChange(dataFromCameraScreen)
  }
},[dataFromCameraScreen])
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
        right={right?right:showScanner? <TextInput.Icon
          icon={'arrow-right'}
          size={30}
          style={{
            marginTop: hp(1.8),
          }}
          onPress={()=>{
            console.log("tyrtonavigate")
            navigation.navigate("Scanner",{ 
              onGoBack: (data) => {
                console.log(data)
              setDataFromCameraScreen(data);
            },})}}
          iconColor={Colors.BlueLagoon}
        />:null}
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