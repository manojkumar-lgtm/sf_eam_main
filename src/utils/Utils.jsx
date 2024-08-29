import Toast from 'react-native-toast-message'


// export const ToastError = (text1, text2) => {
//     Toast.show({
//       type: 'error',
//       text1: text1 || 'Oops!',
//       text2: text2 || 'Something went wrong',
//       position: 'top'
//     })
//   }

  export const ToastError = (message) => {
    Toast.show({
      type: 'error',
      text1: "Error",
      text2: message,
      position: 'top',
      visibilityTime:10000,
      autoHide:true,
      swipeable: true
    })
  }


  export const ToastSuccess = (message) => {
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: message,
      position: 'top',
      visibilityTime:10000,
      autoHide:true,
      swipeable: true 
    })
  }