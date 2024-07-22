import {View, Text, ActivityIndicator, Modal, Platform, StyleSheet} from 'react-native';
import Colors from '../constants/Colors';

const CustomProgressBar = ({visible = false,transparent=true}) => {

  return (
    <Modal
      visible={visible}
      animationType={'fade'}
      transparent={transparent}
      // presentationStyle={Platform.OS !== 'ios' ? undefined : 'fullScreen'}
      >
      <View
        style={{
          flex: 1,
          position:'absolute',
          backgroundColor: 'rgba(0, 0, 0, 0.25)',
          justifyContent: 'center',
          alignItems: 'center',
          ...StyleSheet.absoluteFill
          
        }}>
        <ActivityIndicator size="large" color={Colors.BlueLagoon} />
      </View>
    </Modal>
  );
};

export default CustomProgressBar;
