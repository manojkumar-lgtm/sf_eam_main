import { View, Text, StyleSheet, Image, StatusBar } from 'react-native'
import React, { useEffect } from 'react'
import images from '../../assets/images/index'

const Spash = ({navigation}) => {

    useEffect(()=>{
        setTimeout(() => {
            navigation.reset({
                index:0,
                routes:[{name:'LoginPage'}]
              })
        }, 2000);
    },[])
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