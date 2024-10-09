// storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const setLocalVariable = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
  }
};

export const getLocalVariable = async (key) => {
  try {
    const url = await AsyncStorage.getItem(key);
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

export const removeUserVariable = async (keyArray) => {
  try {
    return await AsyncStorage.multiRemove(key);
  }
  catch (error) {
    return null;
  }
}


export const storeUserCredentials = async (username, password) => {
  try {
    await AsyncStorage.setItem('username', username);
    await AsyncStorage.setItem('password', password);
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
  } catch (error) {
    console.error('Error removing user credentials', error);
  }
};

//
export const storeApiAuthCredentials = async (authUsername, authPassword) => {
  try {
    await AsyncStorage.setItem('authUsername', authUsername);
    await AsyncStorage.setItem('authPassword', authPassword);
  } catch (error) {
    console.error('Error storing API Auth user credentials', error);
  }
};
export const getApiAuthCredentials = async () => {
  try {
    const authUsername = await AsyncStorage.getItem('authUsername');
    const authPassword = await AsyncStorage.getItem('authPassword');
    return { authUsername, authPassword };
  } catch (error) {
    console.error('Error retrieving user credentials', error);
  }
};

export const storeUserId = async (userId) => {
  try {
    await AsyncStorage.setItem('userId', userId);
  } catch (error) {
    console.error('Error saving user ID:', error);
  }
};
export const getUserId = async () => {
  try {
    const userID = await AsyncStorage.getItem('userId');
    return { userID };
  } catch (error) {
    console.error('Error retrieving userId', error);
  }
};
export const storeResponsibilityData = async (data) => {
  try {
    await AsyncStorage.setItem('responsibilityData', data);
  } catch (error) {
    console.error('Error saving Responsiblity Data:', error);
  }
};
export const getResponsibilityData = async () => {
  try {
    const data = await AsyncStorage.getItem('responsibilityData');
    return { data };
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
  } catch (error) {
    console.error('Error saving user ID:', error);
  }
};
export const getOrgId = async () => {
  try {
    const orgID = await AsyncStorage.getItem('orgId');
    return { orgID };
  } catch (error) {
    console.error('Error retrieving userId', error);
  }
};

export const storePersonId = async (value) => {
  try {
    await AsyncStorage.setItem('personId', value);
  } catch (error) {
    console.error('Error saving user ID:', error);
  }
};
export const getPersonId = async () => {
  try {
    const personID = await AsyncStorage.getItem('personId');
    return { personID };
  } catch (error) {
    console.error('Error retrieving personId', error);
  }
};

export const storeNotificationCount = async (count) => {
  try {
    await AsyncStorage.setItem('notificationCount', count.toString()); // Store as a string
  } catch (error) {
    console.error('Error saving notification count:', error);
  }
};
export const getNotificationCount = async () => {
  try {
    const count = await AsyncStorage.getItem('notificationCount');
    return count; // Return as integer, default to 0
  } catch (error) {
    console.error('Error retrieving notification count', error);
  }
};





// export const storeLoginTime = async (value) => {
//   try {
//     await AsyncStorage.setItem('loginTime', value);
//   } catch (error) {
//     console.error('Error saving login time:', error);
//   }
// };
// export const getLoginTime = async () => {
//   try {
//     const loginTime = await AsyncStorage.getItem('loginTime');
//     return { loginTime };
//   } catch (error) {
//     console.error('Error retrieving login time:', error);
//   }
// };

// export const storeLogoutTime = async (value) => {
//   try {
//     await AsyncStorage.setItem('logoutTime', value);
//   } catch (error) {
//     console.error('Error saving logout time:', error);
//   }
// };

// export const getLogoutTime = async () => {
//   try {
//     const logoutTime = await AsyncStorage.getItem('logoutTime');
//     return { logoutTime };
//   } catch (error) {
//     console.error('Error retrieving logout time:', error);
//   }
// };