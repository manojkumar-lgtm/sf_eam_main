import { View, Text, StyleSheet, Image, StatusBar } from 'react-native'
import React, { useEffect } from 'react'
import images from '../../assets/images/index'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Spash = ({navigation}) => {

   useEffect(()=>{
    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'LoginPage', }],
      });
    }, 500);
  
   },[])


  // useEffect(() => {
  //   const checkUserLoggedIn = async () => {
  //     try {
  //       const userLoggedIn = await AsyncStorage.getItem('userLoggedIn');
  //       if (userLoggedIn === 'true') {
  //         // Navigate to Menu if the user is logged in
  //         setTimeout(() => {
  //           navigation.reset({
  //             index: 0,
  //             routes: [{ name: 'Menu' }],
  //           });
  //         }, 2000);
  //       } else {
  //         // Navigate to LoginPage if the user is not logged in
  //         setTimeout(() => {
  //           navigation.reset({
  //             index: 0,
  //             routes: [{ name: 'LoginPage' }],
  //           });
  //         }, 2000);
  //       }
  //     } catch (error) {
  //       console.error("Error checking login status:", error);
  //       // If there's an error, navigate to LoginPage as a fallback
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'LoginPage' }],
  //       });
  //     }
  //   };

  //   checkUserLoggedIn(); // Call the login status check function
  // }, [navigation]);
  return (
    <View style={styles.container}>
        <StatusBar hidden={true}/>
      <Image source={images.Splash}
      style={styles.image}
      />
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
    },
    image:{
        // flex:1,
        resizeMode:'stretch',
        height:'100%',
        width:'100%'

    }
})

export default Spash;