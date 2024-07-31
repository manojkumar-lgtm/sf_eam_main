// import React, { useState } from 'react';
// import { View, Image, StyleSheet, Button, Text } from 'react-native';
// import DocumentPicker from 'react-native-document-picker';
// //import RNFetchBlob from 'rn-fetch-blob';
// const DocsPicker = () => {
//   const [imageUri, setImageUri] = useState(null);
//   const [blobData, setBlobData] = useState(null);
//   const [error, setError] = useState(null);

//   const selectImage = async () => {
//     try {
//       const res = await DocumentPicker.pick({
//         type: [DocumentPicker.types.images, DocumentPicker.types.allFiles], // Specifies that only images should be picked
//       });

//       const uri = res[0].uri;
//       setImageUri(uri);
//       convertToBlob(uri);
//     console.log('res',res,res[0].uri)
//     } catch (err) {
//       if (DocumentPicker.isCancel(err)) {
//         console.log('User cancelled document picker');
//       } else {
//         setError('Failed to pick document');
//         console.error(err);
//       }
//     }
//   };

//   const convertToBlob = async (uri) => {
//     try {
//        const response = await fetch(uri);
//        const blob = await response.blob();
//  //   const filePath = await RNFetchBlob.fs.stat(uri);
//     //   const base64Data = await RNFetchBlob.fs.readFile(filePath.path, 'base64');
//     //   const blob = RNFetchBlob.polyfill.Blob.build(base64Data, { type: 'image/jpeg;BASE64' });
//       setBlobData(blob);
//       console.log('Blob data:',blob);
//     } catch (err) {
//       setError('Failed to convert image to Blob');
//       console.error(err);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Button title="Select Image" onPress={selectImage} />
//       {imageUri && (
//         <Image
//           source={{ uri: imageUri }}
//           style={styles.image}
//         />
//       )}
//       {blobData && (
//         <Text>Blob Data: {blobData.size} bytes</Text>
//       )}
//       {error && (
//         <Text style={styles.errorText}>{error}</Text>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   image: {
//     width: 300,
//     height: 300,
//     marginVertical: 20,
//   },
//   errorText: {
//     color: 'red',
//     marginTop: 20,
//   },
// });

// export default DocsPicker;
