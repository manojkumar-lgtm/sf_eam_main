import {View, Text, ScrollView, StyleSheet} from 'react-native';
import React, {useState, useCallback} from 'react';
import {TextInput} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import Colors from '../constants/Colors';
import {hp} from '../constants/Styles';

const DateAndTime = ({label, Required = false, onSelect,value}) => {
 // console.log('date and time',value)
   
  const [text, setText] = useState('');

  const [show, setShow] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [description, setDescription] = useState('');
  const handleDescriptionChange = (text) => {
    setDescription(text);
  };

  const showDatepicker = () => {
    setShow(true);
  };

  const onChange = (event, date) => {
    if (event.type === 'set') {
      setSelectedDate(date || selectedDate);
      setShow(false);
      onSelect(moment(date || selectedDate).format('DD-MMM-YYYY'));
    }
    setShow(false);
  };

  return (
    <View>
      {show && (
        <DateTimePicker
          testID={'dateTimePicker'}
          value={selectedDate ? selectedDate : new Date()}
          mode={'date'}
          is24Hour={false}
          display={'default'}
          maximumDate={new Date()}
          onChange={onChange}
        />
      )}
      <TextInput
        label={Required === 'Required' ? label + ' *' : label}
        value={selectedDate ? moment(selectedDate).format('DD-MMM-YYYY') : null}
        onChangeText={handleDescriptionChange}
        mode="outlined"
        editable={false}
        style={styles.textInputStyle}
        outlineStyle={styles.outlineStyle}
        activeOutlineColor={Colors.BlueLagoon}
        right={
          <TextInput.Icon
            icon={'calendar'}
            size={30}
            style={{
              alignSelf: 'center',
              justifyContent: 'center',
              marginTop: 15,
            }}
            onPress={showDatepicker}
            iconColor={Colors.BlueLagoon}
          />
        }
      />
    </View>
  );
};
const styles = StyleSheet.create({
  textInputStyle: {
    marginTop: hp(1.7),
    backgroundColor: Colors.white,
    height: hp(5),
  },
  outlineStyle: {
    borderWidth: 1,
    borderColor: Colors.BlueLagoon,
    borderRadius: 5,
  },
});

export default DateAndTime;
