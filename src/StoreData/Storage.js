// storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const setLocalVariable = async (key,value) => {
  try {
    await AsyncStorage.setItem(key, value);
   console.log("DataStored",key, value)
  } catch (error) {
    console.error(`Error in setting ${key} : ${error}`);
  }
};

export const getLocalVariable = async (key) => {
  try {
    const url = await AsyncStorage.getItem(key);
 //   console.log('GetItem',key,value,pair)
    return url;
  } catch (error) {
    console.error(`Error in getting ${key} : ${error}`);
    return null;
  }
};

export const removeLocalVariable = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error in removing ${key} : ${error}`);
  }
};
  
export const removeUserVariable = async(keyArray)=>{
   try{
    return await AsyncStorage.multiRemove(key);
   }
   catch(error)
   {
    return null;
   }
}


export const storeUserCredentials = async (username, password) => {
  try {
    await AsyncStorage.setItem('username', username);
    await AsyncStorage.setItem('password', password);
    console.log('User credentials stored successfully');
  } catch (error) {
    console.error('Error storing user credentials', error);
  }
};
export const getUserCredentials = async () => {
  try {
    const username = await AsyncStorage.getItem('username');
    const password = await AsyncStorage.getItem('password');
    return { username, password };
  } catch (error) {
    console.error('Error retrieving user credentials', error);
  }
};
export const removeUserCredentials = async () => {
  try {
    await AsyncStorage.removeItem('username');
    await AsyncStorage.removeItem('password');
    console.log('User credentials removed successfully');
  } catch (error) {
    console.error('Error removing user credentials', error);
  }
};