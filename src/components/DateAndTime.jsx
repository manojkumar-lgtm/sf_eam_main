import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { TextInput } from "react-native-paper";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import moment from "moment";
import { hp,wp } from "../constants/Styles";
import Colors from "../constants/Colors";

const DateAndTime = ({ label, Required = false, onSelect, defaultValue }) => {
  const [isModalDatePickerVisible, setModalDatePickerVisibility] = useState(false);
  const [isModalTimePickerVisible, setModalTimePickerVisibility] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [finalDateTime, setFinalDateTime] = useState(null);

  // Hide modal date picker
  const hideModalDatePicker = () => {
    setModalDatePickerVisibility(false);
  };

  // Handle date selection from modal picker
  const handleModalDateConfirm = (date) => {
    setSelectedDate(date);
    hideModalDatePicker();
    setTimeout(() => {
      showModalTimePicker(); // Show time picker only after date is selected
    }, 100); // Add small delay to ensure the time modal doesn't overlap
  };

  // Show modal time picker
  const showModalTimePicker = () => {
    setModalTimePickerVisibility(true);
  };

  // Hide modal time picker
  const hideModalTimePicker = () => {
    setModalTimePickerVisibility(false);
  };

  // Handle time selection from modal picker
  const handleModalTimeConfirm = (time) => {
    const finalDate = new Date(selectedDate);
    finalDate.setHours(time.getHours());
    finalDate.setMinutes(time.getMinutes());
    setFinalDateTime(finalDate);
    hideModalTimePicker();
    const formattedDateTime = moment(finalDate).format("YYYY-MM-DD HH:mm:ss");
    onSelect(formattedDateTime);
    console.log("Selected DateTime:", formattedDateTime);
  };

  return (
    <View>
      <DateTimePickerModal
        isVisible={isModalDatePickerVisible}
        mode="date"
        onConfirm={handleModalDateConfirm}
        onCancel={hideModalDatePicker}
      />
      <DateTimePickerModal
        isVisible={isModalTimePickerVisible}
        mode="time"
        onConfirm={handleModalTimeConfirm}
        onCancel={hideModalTimePicker}
      />

      <TextInput
        label={Required === "Required" ? `${label} *` : label}
        value={
          finalDateTime
            ? moment(finalDateTime).format("YYYY-MM-DD HH:mm:ss")
            : defaultValue || ""
        }
        mode="outlined"
        editable={false}
        style={styles.textInputStyle}
        outlineStyle={styles.outlineStyle}
        activeOutlineColor={Colors.BlueLagoon}
        right={
          <TextInput.Icon
            icon="calendar"
            size={30}
            onPress={() => setModalDatePickerVisibility(true)}
            iconColor={Colors.BlueLagoon}
            style ={{top:hp(0.5)}}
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

// import { View, StyleSheet } from 'react-native';
// import React, { useState } from 'react';
// import { TextInput } from 'react-native-paper';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import moment from 'moment';
// import Colors from '../constants/Colors';
// import { hp } from '../constants/Styles';

// const DateAndTime = ({ label, Required = false, onSelect, defaultValue }) => {
//   const [show, setShow] = useState(false);
//   const [mode, setMode] = useState('date'); // Start with 'date' mode
//   const [selectedDate, setSelectedDate] = useState(null);

//   // Function to show the date picker first
//   const showDatepicker = () => {
//     setMode('date');
//     setShow(true); // Show date picker
//   };

//   // Date or time change handler
//   const onChange = (event, date) => {
//     if (event.type === 'set' && date) {
//       if (mode === 'date') {
//         // If a date is picked, set the selected date and switch to time picker
//         setSelectedDate(date);
//         setMode('time'); // Switch mode to 'time'
//       } else if (mode === 'time') {
//         // If time is picked, finalize the date-time selection
//         const finalDate = new Date(selectedDate);
//         finalDate.setHours(date.getHours());
//         finalDate.setMinutes(date.getMinutes());

//         setSelectedDate(finalDate);
//         setShow(false); // Close picker

//         // Format and send the selected date and time back via onSelect
//         const formattedDateTime = moment(finalDate).format('YYYY-MM-DD HH:mm:ss');
//         onSelect(formattedDateTime);
        
//         console.log('Selected DateTime:', formattedDateTime);
//       }
//       setShow(true); // Show the picker again if mode changed
//     } else {
//       setShow(false); // If dismissed, close the picker
//     }
//   };

//   return (
//     <View>
//       {show && (
//         <DateTimePicker
//           testID="dateTimePicker"
//           value={selectedDate || new Date()}
//           mode={mode} // Date first, then time
//           is24Hour={false}
//           display="default"
//           onChange={onChange}
//         />
//       )}

//       <TextInput
//         label={Required === 'Required' ? `${label} *` : label}
//         value={
//           selectedDate
//             ? moment(selectedDate).format('YYYY-MM-DD HH:mm:ss')
//             : defaultValue || ''
//         }
//         mode="outlined"
//         editable={false}
//         style={styles.textInputStyle}
//         outlineStyle={styles.outlineStyle}
//         activeOutlineColor={Colors.BlueLagoon}
//         right={
//           <TextInput.Icon
//             icon="calendar"
//             size={30}
//             style={{
//               alignSelf: 'center',
//               justifyContent: 'center',
//               marginTop: 15,
//             }}
//             onPress={showDatepicker} // Trigger date picker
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





// import { View, StyleSheet } from 'react-native';
// import React, { useState } from 'react';
// import { TextInput } from 'react-native-paper';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import moment from 'moment';
// import Colors from '../constants/Colors';
// import { hp } from '../constants/Styles';

// const DateAndTime = ({ label, Required = false, onSelect, defaultValue }) => {
//   const [show, setShow] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(null);

//   const showDatepicker = () => {
//     setShow(true);
//   };

//   const onChange = (event, date) => {
//     if (event.type === 'set') {
//       const selected = date || selectedDate;
//       setSelectedDate(selected);
//       setShow(false);
      
//       // Format and pass selected date to onSelect callback
//       const formattedDate = moment(selected).format('YYYY-MM-DD HH:mm:ss');
//       onSelect(formattedDate);
//       console.log('Selected Date:', formattedDate);
//     } else {
//       setShow(false);
//     }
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
//           onChange={onChange}
//         />
//       )}
//       <TextInput
//         label={Required === 'Required' ? label + ' *' : label}
//         value={
//           selectedDate
//             ? moment(selectedDate).format('YYYY-MM-DD HH:mm:ss')
//             : (defaultValue || '')
//         }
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


// // import { View, Text, ScrollView, StyleSheet } from 'react-native';
// // import React, { useState, useEffect } from 'react';
// // import { TextInput } from 'react-native-paper';
// // import DateTimePicker from '@react-native-community/datetimepicker';
// // import moment from 'moment';
// // import Colors from '../constants/Colors';
// // import { hp } from '../constants/Styles';

// // const DateAndTime = ({ label, Required = false, onSelect, defaultValue }) => {
// //   const [text, setText] = useState('');
// //   const [show, setShow] = useState(false);
// //   const [selectedDate, setSelectedDate] = useState('')
// //   const [date, setDate] = useState('');

// //   const handleDateChange = (text) => {
// //     setDate(text);
// //     console.log('changed date', date)
// //   };

// //   const showDatepicker = () => {
// //     setShow(true);
// //   };

// //   const formatDateTime = date => {
// //     const dateObject = new Date(date);
// //     const formattedDate = dateObject.toLocaleDateString('en-GB').split('/').join('-');
// //     const formattedTime = dateObject.toLocaleTimeString('en-US', { hour12: false })
// //     return `${formattedDate} ${formattedTime}`;
// //   };

// //   const onChange = (event, date) => {

// //     if (event.type === 'set') {
// //       // setDate(getSelectionDate);
// //       setSelectedDate(date || selectedDate);
// //       setShow(false);
// //       //  onSelect(getSelectionDate);
// //       onSelect(moment(selectedDate).format('YYYY-MM-DD HH:mm:ss'))
// //       console.log('selected Date', selectedDate)
// //     }
// //     setShow(false);
// //   };

// //   return (
// //     <View>
// //       {show && (
// //         <DateTimePicker
// //           testID={'dateTimePicker'}
// //           value={selectedDate ? selectedDate : new Date()}
// //           mode={'date'}
// //           is24Hour={false}
// //           display={'default'}
// //           maximumDate={new Date()}
// //           onChange={onChange}
// //         />
// //       )}
// //       <TextInput
// //         label={Required === 'Required' ? label + ' *' : label}
// //         //  value={ selectedDate?moment(selectedDate).format('DD-MM-YYYY')?defaultValue:null}
// //         value={
// //           selectedDate
// //             ? moment(selectedDate).format('YYYY-MM-DD HH:mm:ss')
// //             : (defaultValue || null)
// //         }       // value={defaultValue ? defaultValue : selectedDate.format('DD-MM-YYYY')}
// //         onChangeText={handleDateChange}
// //         mode="outlined"
// //         editable={false}
// //         style={styles.textInputStyle}
// //         outlineStyle={styles.outlineStyle}
// //         activeOutlineColor={Colors.BlueLagoon}
// //         right={
// //           <TextInput.Icon
// //             icon={'calendar'}
// //             size={30}
// //             style={{
// //               alignSelf: 'center',
// //               justifyContent: 'center',
// //               marginTop: 15,
// //             }}
// //             onPress={showDatepicker}
// //             iconColor={Colors.BlueLagoon}
// //           />
// //         }
// //       />
// //     </View>
// //   );
// // };
// // const styles = StyleSheet.create({
// //   textInputStyle: {
// //     marginTop: hp(1.7),
// //     backgroundColor: Colors.white,
// //     height: hp(5),
// //   },
// //   outlineStyle: {
// //     borderWidth: 1,
// //     borderColor: Colors.BlueLagoon,
// //     borderRadius: 5,
// //   },
// // });

// // export default DateAndTime;
