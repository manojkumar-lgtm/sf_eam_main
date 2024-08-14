import React, {useRef, useState} from 'react';
import {View, Text, Button, StyleSheet, TouchableOpacity} from 'react-native';
import SignatureScreen from 'react-native-signature-canvas';


const DigitalSignature = ({text, onOK, toggleModalVisibility}) => {
  const ref = useRef(null);
  const [signatureData, setSignatureData] = useState(null);

  const handleOK = signature => {
    onOK(signature);
  };

  const handleClear = () => {
    setSignatureData(null);
    ref.current.clearSignature();
  };
  const handleCancle = () => {
    toggleModalVisibility();
  };
  const handleUndo = () => {
    // when needed then we can use this code
    ref.current.undo();
  };

  const handleConfirm = () => {
    console.log('called');
    ref.current.readSignature();
  };
  const handleEndDrawing = encoded => {
    setSignatureData(encoded);
  };

  const style = `.m-signature-pad--footer {display: none; margin: 0px;}`;
  return (
    <View >
      <SignatureScreen
        ref={ref}
        onOK={handleOK}
        webStyle={style}
        onEnd={handleEndDrawing}
      />
      <View style={styless.row}>
        <TouchableOpacity activeOpacity={0.6} onPress={handleClear}>
          <View >
            <Text >Clear</Text>
          </View>
        </TouchableOpacity>
        {/* 
        <TouchableOpacity activeOpacity={0.6} onPress={handleUndo}>
          <View style={stylesC.cancelButtonContainer}>
            <Text style={stylesC.getCancelButtonText}>Undo</Text>
          </View>
        </TouchableOpacity>
*/}
        <TouchableOpacity activeOpacity={0.6} onPress={handleCancle}>
          <View >
            <Text >Cancel</Text>
          </View>
        </TouchableOpacity>

        {signatureData !== null ? (
          <TouchableOpacity activeOpacity={0.6} onPress={handleConfirm}>
            <View >
              <Text >Confirm</Text>
            </View>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default DigitalSignature;
const styless = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 250,
    padding: 10,
  },
  signaturePag: {
    margin: 10,
  },
  row: {
    flex: 0.2,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: 'gray',
  },
});
/*  <SignatureScreen
            ref={ref}
            onEnd={handleEnd}
            onOK={handleOK}
            onEmpty={handleEmpty}
            onClear={handleClear}
            onGetData={handleData}
            autoClear={false}
            descriptionText={text}
        /> */
