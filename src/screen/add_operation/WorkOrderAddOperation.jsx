import React, {useState,useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import CommonButton from '../../components/CommonButton';
import SelectBox from '../../components/SelectBox';
import TextInputField from '../../components/TextInputField';
import Colors from '../../constants/Colors';
import {fontScale, hp, wp} from '../../constants/Styles';


const WorkOrderAddOperation = ({navigation}) => {
  const [docName, setDocName] = useState('');
  const {t, i18n} = useTranslation();
  // const [workOrder, setWorkOrder] = useState(null);
  const [operation , setOperation  ] = useState('');
  const [description, setDescription] = useState(''); 
   const [department, setDepartment] = useState('');
  const [resourceSequence, setResourceSequence] = useState('');
  const [resource, setResource] = useState('');
  const [resourceCode, setResourceCode] = useState('');
  const [numberOfHours, setNumberOfHours] = useState('');
  const [numberOfEmployee, setNumberOfEmployee] = useState('');
  const [personOrEquipment, setPersonOrEquipment] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [duration, setDuration] = useState('');
  const [longDescription, setLongDescription ] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
            navigation.setOptions({
              headerTitle: t('Operation'),
            });
          });

  const handleOperation =(value)=>{
    setOperation(value);
  };
  const handleDescription =(value)=>{
    setDescription(value);
  };
  const handleDepartment =(option)=>{
    setDepartment(option);
  };
  const handleResourceSequence =(value)=>{
    setResourceSequence(value);
  };
  const handleResource =(option)=>{
    setResource(option);
    setResourceCode(option.RESOURCE_CODE);
  };
  const handleNumberOfHours =(value)=>{
    setNumberOfHours(value);
  };
  const handleNumberOfEmployee =(value)=>{
    setNumberOfEmployee(value);
  };
  const handlePersonOrEquipment =(option)=>{
    setPersonOrEquipment(option);
  };
  const handleStartTime =(time)=>{
    setStartTime(time);
  };
  const handleEndTime =(time)=>{
    setEndTime(time);
  };
  const handleDuration =(value)=>{
    setDuration(value);
  };
  const handleLongDescription =(value)=>{
    setLongDescription(value);
  };
 
  const handleAdd = () => {
    // Add Button function 
  }
  const handleCancelButton = () => {
   // cancel button 
  }

  const RenderPageContent = page => {
    switch (page) {
      case 1:
        return (
          <ScrollView style={{
            marginBottom:hp(6),
          }}
          showsVerticalScrollIndicator={false}
          > 
           <TextInputField
              value={operation}
              label={t('Operation')}
              onChangeText={handleOperation}
            />
            
            <TextInputField
              value={description}
              label={t('Description')}
              onChangeText={handleDescription}
            />
             <TextInputField
              value={description}
              label={t('Description')}
              onChangeText={handleDescription}
            />
           
           
           <SelectBox
              value={department}
              label={t('Department')}
              onSelect={handleDepartment}
              endPoint={'/workReq/assigned_dep/'}
              responseKey={'ASSIGNED_DEP'}
              OrgId = {"?P_ORGANIZATION_ID=3201&P_DEPARTMENT="}
              // isRequired="Required"
            />
           <TextInputField
              value={resourceSequence}
              label={t('Resource Sequence')}
              onChangeText={handleResourceSequence}
            />
           <SelectBox  //check again 
              value={resource}
              label={t('Resource')}
              onSelect={handleResource}
              endPoint={'/woOpraction/list_of_resource/'}
              responseKey={'LIST_OF_RESOURCE'}
              //OrgId = {"?P_ORGANIZATION_ID=3201&P_RESOURCE="}
              // isRequired="Required"
            />
             <TextInputField
              value={numberOfHours}
              label={t('Number of Hours')}
              onChangeText={handleNumberOfHours}
            />
              <TextInputField
              value={numberOfEmployee}
              label={t('Number of Employee')}
              onChangeText={handleNumberOfEmployee}
            />
          
          <SelectBox
              value={personOrEquipment}
              label={t('Person Or Equipment')}
              onSelect={handlePersonOrEquipment}
              endPoint={'/woOpraction/list_of_equipment/'}
              responseKey={'LIST_OF_EQUIPMENT'}
           //   OrgId = {"?P_ORGANIZATION_ID=366&P_EQUIPMENT_NAME="}
             
            />
           
          
            
          </ScrollView>
        );
      case 2:
        return (
          <ScrollView style={{
            marginBottom:hp(6),
          }}
          showsVerticalScrollIndicator={false}
          >  
           <TextInputField
              value={startTime}
              label={t('Start Time')}
              onChangeText={handleStartTime}
            />
          <TextInputField
              value={endTime}
              label={t('End Time')}
              onChangeText={handleEndTime}
            />  
            <TextInputField
              value={endTime}
              label={t('End Time')}
              onChangeText={handleEndTime}
            /> 
             <TextInputField
              value={duration}
              label={t('Duration')}
              onChangeText={handleDuration}
            />
             <TextInputField
              value={longDescription}
              label={t('Long Description')}
              onChangeText={handleLongDescription}
            />
           
            <View style={{flexDirection: 'row', marginBottom: 20,justifyContent:'space-between'}}>
                <CommonButton label={t('Add')} btnField="isNotCancelBtn" onPress={handleAdd} />
              <CommonButton label={t('Cancel')} btnField="isCancelBtn" onPress={handleCancelButton} />
              </View>
          
          </ScrollView>
        );
      default:
        return null;
    }
  };
  const GoToPage = page => {
    setCurrentPage(page);
  };

  return (
    <View style={styles.container}>
      {RenderPageContent(currentPage)}
      <View style={styles.bottomView}>
      {currentPage > 1 && (
         <TouchableOpacity
         onPress={() => GoToPage(currentPage - 1)}
           style={[styles.arrowContainer,{ alignSelf: 'flex-start',}]}>
           <MaterialIcons name={i18n.language === 'en'?"keyboard-arrow-left":"keyboard-arrow-right"} size={30} color="white" />
         </TouchableOpacity>
        
      )}

      {currentPage < 2 && (
       <TouchableOpacity
       onPress={() => GoToPage(currentPage + 1)}
         style={[styles.arrowContainer,{ alignSelf: 'flex-end',}]}>
         <MaterialIcons name={i18n.language === 'en'?"keyboard-arrow-right":'keyboard-arrow-left'} size={30} color="white" />
       </TouchableOpacity>
      )}
      </View>
     
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  bottomView:{
    backgroundColor:'white',
    position:'absolute',
    bottom:0,
    left:0,
    right:0,
    height:hp(8),
    shadowColor: 'black',
    alignItems:'center',
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 10,
    paddingVertical:10,
    paddingHorizontal:20,
    shadowOffset: {
      width: -5,
      height: -5,
    },
    
  },
  arrowContainer:{
    backgroundColor: Colors.BlueLagoon,
    height: hp(6),
    width: hp(6),
    borderRadius: hp(6 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  attachmentContainer:{
    flexDirection: 'row',
    gap: wp(3),
    borderWidth: 1,
    width: wp(37),
    height: hp(6.5),
    borderColor: '#008AA9',
    alignSelf: 'flex-start',
    marginTop: 33,
    borderRadius: 5,
  }
});

export default WorkOrderAddOperation;
