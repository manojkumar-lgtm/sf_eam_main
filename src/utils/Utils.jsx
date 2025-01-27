import Toast from 'react-native-toast-message'

import { showMessage, hideMessage } from "react-native-flash-message";
import { Image } from "react-native";

// export const ToastError = (text1, text2) => {
//     Toast.show({
//       type: 'error',
//       text1: text1 || 'Oops!',
//       text2: text2 || 'Something went wrong',
//       position: 'top'
//     })
//   }

  export const ToastError = (type,message) => {
    showMessage({
      message: type,
      description: message,
      type: "danger",
    });
    // Toast.show({
    //   type: 'error',
    //   text1: type,
    //   text2: message,
    //   position: 'top',
    //   visibilityTime:10000,
    //   autoHide:true,
    //   swipeable: true,
      
    // })
  }


  export const ToastSuccess = (type,message) => {
    showMessage({
      message: type,
      description: message,
      type: "success",
      // icon: props => <Image source={require("../assets/images/success.png")} {...props} />,
    });
    // Toast.show({
    //   type: 'success',
    //   text1: type,
    //   text2: message,
    //   position: 'top',
    //   visibilityTime:10000,
    // //  style: { height: 60 }, 
    //   autoHide:true,
    //   swipeable: true 
    // })
  }