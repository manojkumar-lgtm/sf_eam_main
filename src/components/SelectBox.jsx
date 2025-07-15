
import {
  View,
  Text,
  Alert,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Image
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {TextInput} from 'react-native-paper';
import Colors from '../constants/Colors';
import {hp, wp} from '../constants/Styles';
import CustomProgressBar from './CustomProgressBar';
import { ToastError } from '../utils/Utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUserCredentials,getApiAuthCredentials } from '../StoreData/Storage';
import {useTranslation} from 'react-i18next';
import { useNavigation } from '@react-navigation/native';

const SelectBox = ({
  label,
  value,
  Required = false,
  onSelect,
  OrgId = null,
  endPoint,
  responseKey,
  showScanner=false,
  onScan,
  isInputValidationRequired=false
  
}) => {
  // const [textValue, setTextValue] = useState(value ? value : '');
  const [clicked, setClicked] = useState(false);
  const [listData, setListData] = useState([]);
  const [textValue, setTextValue] = useState(value);
  const [loading,setIsloading] = useState(false);
  const {t, i18n} = useTranslation();

  const navigation= useNavigation()
  const [dataFromCameraScreen, setDataFromCameraScreen] = useState(null);
  const onScanData= async()=>{
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);``
    if(dataFromCameraScreen?.length>0){
      setDataFromCameraScreen(null)
      setTextValue(dataFromCameraScreen)
      let webserviceURL = "";
      if(responseKey === "GET_ASSIGNEE_LOV"){
        webserviceURL = `${baseURL}${endPoint}${dataFromCameraScreen}`;
      } else { 
        webserviceURL = (OrgId) ? `${baseURL}${endPoint}${OrgId}${dataFromCameraScreen}` : `${baseURL}${endPoint}`;
      }
      
      const response = await axios.get(
        webserviceURL,
        {
            headers: {
                Authorization: authHeader,
                'Content-Type': 'application/json',
            },
        }
    );
    setIsloading(false);
    console.log("Asset Type Data =====", response.data.OutputParameters);
    if(response.data.OutputParameters[responseKey]) {
      const options = response.data.OutputParameters[responseKey].Row.map(row => ({
        label: Array.isArray(row.Column) ? row.Column[0].$ : row.Column.$
      }));
      const parsedData = parseResponse(response.data.OutputParameters[responseKey].Row);
      console.log(parsedData,"parsedData")
      setListData(parsedData);
      onSelect(parsedData[0])
    }}
  }
useEffect(()=>{
  onScanData()
},[dataFromCameraScreen])

  useEffect(() => {
    setTextValue(value);
  }, [value]);

  const toggleDropdown = () => {
    const shouldFetchOptions = !OrgId || textValue || isInputValidationRequired;
    console.log("=======================>   ",shouldFetchOptions);

    if (shouldFetchOptions) {
        setClicked(prevState => !prevState);   
        if (!clicked) {
            fetchLOVOptions(responseKey, OrgId, textValue);
        }
    } else {
      ToastError(t('Error'),t('Blind search is not allowed, Please type something to search'));
    }
  };

  const renderItem = ({item, index}) => {
   
    switch (responseKey) {
      case "ASSET_NUMBER":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.INSTANCE_NUMBER} ({item.DESCRIPTIVE_TEXT})</Text>
          </TouchableOpacity>
        );
      case "ASSIGNED_DEP":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.DEPARTMENT_CODE}</Text>
          </TouchableOpacity>
        );
      case "LIST_OF_STATUS_WO":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.WORK_ORDER_STATUS}</Text>
          </TouchableOpacity>
        );
      case "ASSET_TYPE":
        return (
          <TouchableOpacity
            onPress={() => {
              console.log("ASSET TYPE ON PRESS");
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.MEANING}</Text>
          </TouchableOpacity>
        );
      case "GET_ASSET_GROUP":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.SEGMENT1}</Text>
          </TouchableOpacity>
        );
      case "WIP_ACCOUNTING":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.CLASS_CODE}</Text>
          </TouchableOpacity>
        );
      case "GET_REQUEST_NUMBER":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.WORK_REQUEST_NUMBER}</Text>
          </TouchableOpacity>
        );
      case "GET_ASSET_ACTIVITY":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.SEGMENT1}</Text>
          </TouchableOpacity>
        );
      case "LIST_OF_FIRM":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.MEANING}</Text>
          </TouchableOpacity>
        );
      case "WORK_ORDER_TYPE":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.MEANING}</Text>
          </TouchableOpacity>
        );
      case "SHUTDOWN_TYPE":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.MEANING}</Text>
          </TouchableOpacity>
        );
      case "LIST_OF_PRIORITY":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.MEANING}</Text>
          </TouchableOpacity>
        );
      case "LIST_OF_RESOURCE":
          return (
            <TouchableOpacity
              onPress={() => {
                onSelect(item);
                setClicked(false);
              }}>
              <Text style={styles.item}>{item.RESOURCE_CODE}</Text>
            </TouchableOpacity>
          );
          case "LIST_OF_ITEM_TYPE":
          return (
            <TouchableOpacity
              onPress={() => {
                onSelect(item);
                setClicked(false);
              }}>
              <Text style={styles.item}>{item.MEANING}</Text>
            </TouchableOpacity>
          );
          case "LIST_OF_ITEM":
          return (
            <TouchableOpacity
              onPress={() => {
                onSelect(item);
                setClicked(false);
              }}>
              <Text style={styles.item}>{`${item.SEGMENT1} (${item.DESCRIPTION})`}</Text>
            </TouchableOpacity>
          );
          case "LIST_OF_SUBINVENTORY":
            return (
              <TouchableOpacity
                onPress={() => {
                  onSelect(item);
                  setClicked(false);
                }}>
                <Text style={styles.item}>{item.SECONDARY_INVENTORY_NAME}</Text>
              </TouchableOpacity>
            );
            case "LIST_OF_CONTEXT_VALUE":
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    setClicked(false);
                  }}>
                  <Text style={styles.item}>{item.PRC_CONTEXT_CODE}</Text>
                </TouchableOpacity>
              );
            case "GET_ASSET_CATEGORY":
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    setClicked(false);
                  }}>
                  <Text style={styles.item}>{item.CATEGORY_NAME}</Text>
                </TouchableOpacity>
              );
            case "GET_ASSET_STATUS":
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    setClicked(false);
                  }}>
                  <Text style={styles.item}>{item.INSTANCESTATUS}</Text>
                </TouchableOpacity>
              );
            case "GET_ASSIGNEE_LOV":
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    setClicked(false);
                  }}>
                  <Text style={styles.item}>{item.DISPLAY_NAME}</Text>
                </TouchableOpacity>
              );
            case "LIST_OF_EQUIPMENT":
                return (
                  <TouchableOpacity
                    onPress={() => {
                      onSelect(item);
                      setClicked(false);
                    }}>
                    <Text style={styles.item}>{item.FULL_NAME}</Text>
                  </TouchableOpacity>
                );
                 case "LIST_OF_LOCATOR":
                return (
                  <TouchableOpacity
                    onPress={() => {
                      onSelect(item);
                      setClicked(false);
                    }}>
                    <Text style={styles.item}>{item.CONCATENATED_SEGMENTS}</Text>
                  </TouchableOpacity>
                );
                case "LIST_OF_STATUS":
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    setClicked(false);
                  }}>
                  <Text style={styles.item}>{item.STATUS}</Text>
                </TouchableOpacity>
              );
              case "LIST_OF_EMP":
            return (
              <TouchableOpacity
                onPress={() => {
                  onSelect(item);
                  setClicked(false);
                }}>
                <Text style={styles.item}>{item.FULL_NAME}</Text>
              </TouchableOpacity>
            );
            case "WORK_REQUESTA_TYPE":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.MEANING}</Text>
          </TouchableOpacity>
        );
          case "PATIENT_OCCUPANCY_TYPE":
        return (
          <TouchableOpacity
            onPress={() => {
              onSelect(item);
              setClicked(false);
            }}>
            <Text style={styles.item}>{item.FLEX_VALUE_MEANING}</Text>
          </TouchableOpacity>
        );
              //GET_ASSET_STATUS
           
      default:
        return null; // Return null or a default case if needed
    }
  };

  const parseResponse = (response) => {
    console.log('response',response)
    if(responseKey === "LIST_OF_FIRM" || responseKey === "SHUTDOWN_TYPE") {
      return response.map(item => {
        const column = item.Column;
        return { [column['@name']]: column['$'] };
      });
    } else {
      return response.map(row => {
        const parsedRow = {};
        row.Column.forEach(column => {
          parsedRow[column['@name']] = column['$'];
        });
        return parsedRow;
      });
    }
  };

  const fetchLOVOptions = async (responseKey, OrgId, textValue = null) => {
    setIsloading(true);
    setListData([]);
    // console.log("Asset Type Function ", responseKey, OrgId);
    const baseURL = await AsyncStorage.getItem('instance_url');
    const authCredentials = await getApiAuthCredentials();
    const authHeader = 'Basic ' + btoa(authCredentials.authUsername + ':' + authCredentials.authPassword);
    // const authHeader = 'Basic ' + btoa('NIKHILESH:123456');
    let webserviceURL = "";
    if(responseKey === "GET_ASSIGNEE_LOV"){
      webserviceURL = `${baseURL}${endPoint}${textValue}`;
    } else { 
      webserviceURL = (OrgId) ? `${baseURL}${endPoint}${OrgId}${textValue}` : `${baseURL}${endPoint}`;
    }

    try {
        // console.log("Asset Type Function Try Block ", baseURL, endPoint);
        console.log(`LOV Webservice URL - ${responseKey} =====> ${webserviceURL}`);
        const response = await axios.get(
            webserviceURL,
            {
                headers: {
                    Authorization: authHeader,
                    'Content-Type': 'application/json',
                },
            }
        );
        setIsloading(false);
        // console.log("Asset Type Data =====", response.data.OutputParameters);
        if(response.data.OutputParameters[responseKey]) {
          const options = response.data.OutputParameters[responseKey].Row.map(row => ({
            label: Array.isArray(row.Column) ? row.Column[0].$ : row.Column.$
          }));
          const parsedData = parseResponse(response.data.OutputParameters[responseKey].Row);
          setListData(parsedData);
        } else {
          ToastError("Error", t("No Data Found"))
        }
        // console.log("Asset Type Data =====>", parsedData);
    } catch (error) {
      setIsloading(false);
      ToastError(t('Error'),error.toString());
    }
    // } else {
    //   setAssetType([]);
    // }
  }

  return (
    // <ScrollView keyboardShouldPersistTaps='handled'>
    <View>
      <CustomProgressBar visible={loading}/>
      <TextInput
        label={Required ? label + '*' : label}
        value={textValue}
        onChangeText={setTextValue}
        mode="outlined"
        style={styles.textInputStyle}
        outlineStyle={styles.outlineStyle}
        // onBlur={() => {
        //   // console.log('onBluere');
        //   setClicked(false);
        // }}
        activeOutlineColor={Colors.BlueLagoon}
        left={showScanner&&(<TextInput.Icon
          icon={'barcode'}
          size={30}
          style={{marginTop: hp(1.5)}}
          onPress={()=>{
            console.log("tyrtonavigate")
            navigation.navigate("Scanner",{ 
              onGoBack: (data) => {
                console.log(data)
              setDataFromCameraScreen(data);
            },})}}
          iconColor={Colors.BlueLagoon}
        />)}
        right={
          clicked && listData ? (
            <TextInput.Icon
              icon={'chevron-up'}
              size={30}
              style={{marginTop: hp(1.5)}}
              onPress={toggleDropdown}
              iconColor={Colors.BlueLagoon}
            />
          ) : (
            <TextInput.Icon
              icon={'chevron-down'}
              size={30}
              style={{marginTop: hp(1.5)}}
              onPress={toggleDropdown}
              iconColor={Colors.BlueLagoon}
            />
          )
        }
      />
      {clicked && (
        <View style={styles.dropdown}>         
          <FlatList
            keyExtractor={(item, index) => 'key' + index}
            data={listData}
            renderItem={renderItem}
            nestedScrollEnabled={true}
          />
        </View>
      )}
    </View>
    // </ScrollView>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    backgroundColor: '#fff',
    marginTop: 5,
    maxHeight: hp(22),
  }, 
  item: {
    padding: wp(3),
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontWeight: 'bold',
    color: '#6D6D6D',
    fontFamily: 'Mulish-SemiBold',
  },
  outlineStyle: {
    borderWidth: 1,
    borderColor: Colors.BlueLagoon,
    borderRadius: 5,
  },
  textInputStyle: {
    marginTop: hp(1.7),
    backgroundColor: '#FFFFFF',
    height: hp(5),
  }
  
});

export default SelectBox;
