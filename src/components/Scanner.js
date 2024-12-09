import { useNavigation } from "@react-navigation/native"
import { StyleSheet } from "react-native"
import { Camera, useCameraDevice, useCameraPermission, useCodeScanner } from "react-native-vision-camera"

export const Scanner=({route})=>{
    const device = useCameraDevice('back')
    const navigation= useNavigation()
    const { hasPermission } = useCameraPermission()
    const codeScanner = useCodeScanner({
        codeTypes: ['qr', 'code-128', 'data-matrix'],
        onCodeScanned: (codes) => {

          for (const code of codes) {
                route.params.onGoBack(code?.value)
                navigation.goBack();
            }
        }
      })
  
    if (!hasPermission) return 
    if (device == null) return 
    return (
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        codeScanner={codeScanner}
      />
    )}

