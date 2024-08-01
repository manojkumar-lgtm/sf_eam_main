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

export const storeUserId = async (userId) => {
  try {
    await AsyncStorage.setItem('userId', userId);
    console.log('User ID saved successfully');
  } catch (error) {
    console.error('Error saving user ID:', error);
  }
};
export const getUserId = async () => {
  try {
    const userID = await AsyncStorage.getItem('userId');
    return { userID};
  } catch (error) {
    console.error('Error retrieving userId', error);
  }
};
export const storeResponsibilityData = async (data)=>{
  try {
    await AsyncStorage.setItem('responsibilityData', data);
    console.log('Responsiblity Data saved successfully');
  } catch (error) {
    console.error('Error saving Responsiblity Data:', error);
  }
};
export const getResponsibilityData = async () => {
  try {
    const data = await AsyncStorage.getItem('responsibilityData');
    return { data};
  } catch (error) {
    console.error('Error retrieving userId', error);
  }
};
export const storeIsResetResponsibility = async (value) => {
  try {
    await AsyncStorage.setItem('IS_RESET_RESP', value);
  } catch (error) {
    console.error('Error saving switch state to AsyncStorage', error);
  }
};

export const getIsResetResponsibility = async () => {
  try {
    const value = await AsyncStorage.getItem('IS_RESET_RESP');
    return value !== null ? value === 'true' : null;
  } catch (error) {
    console.error('Error loading switch state from AsyncStorage', error);
    return null;
  }
};
export const storeOrgId = async (data) => {
  try {
    await AsyncStorage.setItem('orgId', data);
    console.log('Org ID saved successfully');
  } catch (error) {
    console.error('Error saving user ID:', error);
  }
};
export const getOrgId = async () => {
  try {
    const orgID = await AsyncStorage.getItem('orgId');
    return { orgID};
  } catch (error) {
    console.error('Error retrieving userId', error);
  }
};