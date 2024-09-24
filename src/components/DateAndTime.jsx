import { View, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { TextInput } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import Colors from '../constants/Colors';
import { hp } from '../constants/Styles';

const DateAndTime = ({ label, Required = false, onSelect, defaultValue }) => {
  const [show, setShow] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const showDatepicker = () => {
    setShow(true);
  };

  const onChange = (event, date) => {
    if (event.type === 'set') {
      const selected = date || selectedDate;
      setSelectedDate(selected);
      setShow(false);
      
      // Format and pass selected date to onSelect callback
      const formattedDate = moment(selected).format('YYYY-MM-DD HH:mm:ss');
      onSelect(formattedDate);
      console.log('Selected Date:', formattedDate);
    } else {
      setShow(false);
    }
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
          onChange={onChange}
        />
      )}
      <TextInput
        label={Required === 'Required' ? label + ' *' : label}
        value={
          selectedDate
            ? moment(selectedDate).format('YYYY-MM-DD HH:mm:ss')
            : (defaultValue || '')
        }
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


// import { View, Text, ScrollView, StyleSheet } from 'react-native';
// import React, { useState, useEffect } from 'react';
// import { TextInput } from 'react-native-paper';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import moment from 'moment';
// import Colors from '../constants/Colors';
// import { hp } from '../constants/Styles';

// const DateAndTime = ({ label, Required = false, onSelect, defaultValue }) => {
//   const [text, setText] = useState('');
//   const [show, setShow] = useState(false);
//   const [selectedDate, setSelectedDate] = useState('')
//   const [date, setDate] = useState('');

//   const handleDateChange = (text) => {
//     setDate(text);
//     console.log('changed date', date)
//   };

//   const showDatepicker = () => {
//     setShow(true);
//   };

//   const formatDateTime = date => {
//     const dateObject = new Date(date);
//     const formattedDate = dateObject.toLocaleDateString('en-GB').split('/').join('-');
//     const formattedTime = dateObject.toLocaleTimeString('en-US', { hour12: false })
//     return `${formattedDate} ${formattedTime}`;
//   };

//   const onChange = (event, date) => {

//     if (event.type === 'set') {
//       // setDate(getSelectionDate);
//       setSelectedDate(date || selectedDate);
//       setShow(false);
//       //  onSelect(getSelectionDate);
//       onSelect(moment(selectedDate).format('YYYY-MM-DD HH:mm:ss'))
//       console.log('selected Date', selectedDate)
//     }
//     setShow(false);
//   };

//   return (
//     <View>
//       {show && (
//         <DateTimePicker
//           testID={'dateTimePicker'}
//           value={selectedDate ? selectedDate : new Date()}
//           mode={'date'}
//           is24Hour={false}
//           display={'default'}
//           maximumDate={new Date()}
//           onChange={onChange}
//         />
//       )}
//       <TextInput
//         label={Required === 'Required' ? label + ' *' : label}
//         //  value={ selectedDate?moment(selectedDate).format('DD-MM-YYYY')?defaultValue:null}
//         value={
//           selectedDate
//             ? moment(selectedDate).format('YYYY-MM-DD HH:mm:ss')
//             : (defaultValue || null)
//         }       // value={defaultValue ? defaultValue : selectedDate.format('DD-MM-YYYY')}
//         onChangeText={handleDateChange}
//         mode="outlined"
//         editable={false}
//         style={styles.textInputStyle}
//         outlineStyle={styles.outlineStyle}
//         activeOutlineColor={Colors.BlueLagoon}
//         right={
//           <TextInput.Icon
//             icon={'calendar'}
//             size={30}
//             style={{
//               alignSelf: 'center',
//               justifyContent: 'center',
//               marginTop: 15,
//             }}
//             onPress={showDatepicker}
//             iconColor={Colors.BlueLagoon}
//           />
//         }
//       />
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   textInputStyle: {
//     marginTop: hp(1.7),
//     backgroundColor: Colors.white,
//     height: hp(5),
//   },
//   outlineStyle: {
//     borderWidth: 1,
//     borderColor: Colors.BlueLagoon,
//     borderRadius: 5,
//   },
// });

// export default DateAndTime;
