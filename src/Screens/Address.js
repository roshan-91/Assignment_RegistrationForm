import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import CustomHeader from '../../Components/CustomHeaderComponent';
import {Picker} from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/FontAwesome';

const Address = ({navigation}) => {
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const handleSubmit = () => {
    // Check if any field is empty
    if (!address || !landmark || !city || !state || !zipCode) {
      Alert.alert(
        'Validation Error',
        'Please fill out all required fields correctly.',
      );
      return;
    }

    // Validate Address
    if (address.trim().length < 3) {
      Alert.alert(
        'Validation Error',
        'Address must be at least 3 characters long.',
      );
      return;
    }

    // Validate Locality/Landmark
    if (landmark.trim().length < 3) {
      Alert.alert(
        'Validation Error',
        'Locality/Landmark must be at least 3 characters long.',
      );
      return;
    }

    // Validate City (only characters)
    if (!/^[a-zA-Z\s]+$/.test(city.trim())) {
      Alert.alert('Validation Error', 'City must only contain alphabets.');
      return;
    }

    // Validate State
    if (!state) {
      Alert.alert('Validation Error', 'Please select a state.');
      return;
    }

    // Validate Zip Code (6 digits only)
    if (!/^\d{6}$/.test(zipCode.trim())) {
      Alert.alert('Validation Error', 'Zip Code must be a 6-digit number.');
      return;
    }

    // Success Message
    Alert.alert('Success', 'Registration Completed!');
    setAddress('');
    setLandmark('');
    setCity('');
    setState('');
    setZipCode('');
  };

  const handleBackPress = () => {
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      <View style={styles.headercontainer}>
        <CustomHeader title="Your Address" onBackPress={handleBackPress} />
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Icon name="building" size={20} color="black" style={styles.icon} />

          <TextInput
            style={styles.input}
            placeholder="Address"
            value={address}
            onChangeText={value => setAddress(value)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="building" size={20} color="black" style={styles.icon} />

          <TextInput
            style={styles.input}
            placeholder="Landmark"
            value={landmark}
            onChangeText={value => setLandmark(value)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="building" size={20} color="black" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="City"
            value={city}
            onChangeText={value => setCity(value)}
          />
        </View>

        <View style={styles.inputState}>
          {state === '' && (
            <Text style={styles.placeholderText}>Select Your State</Text>
          )}
          <Picker
            selectedValue={state}
            onValueChange={itemValue => setState(itemValue)}
            style={[
              styles.picker,
              state === '' ? styles.placeholderPicker : styles.selectedPicker,
            ]}>
            <Picker.Item label="Select Your State" value="" />
            <Picker.Item label="Maharashtra" value="Maharashtra" />
            <Picker.Item label="Gujarat" value="Gujarat" />
            <Picker.Item label="Karnataka" value="Karnataka" />
            <Picker.Item label="Madhya Pradesh" value="Madhya Pradesh" />
            <Picker.Item label="Delhi" value="Delhi" />
            <Picker.Item label="Others" value="Others" />
          </Picker>
        </View>

        <View style={styles.inputContainer}>
          <Icon name="building" size={20} color="black" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Pin Code"
            keyboardType="number-pad"
            value={zipCode}
            onChangeText={value => setZipCode(value)}
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Address;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#fff',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },

  button: {
    backgroundColor: '#3B5998',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
    marginTop: 30,
    width: '80%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  inputState: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 15,
    height: 50,
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    width: '80%',
  },

  input: {
    flex: 1,
    padding: 10,
    fontSize: 16,
    color: '#333',
    paddingHorizontal: 10,
  },

  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  placeholderText: {
    position: 'absolute',
    left: 15,
    top: '30%',
    color: '#888',
    fontSize: 16,
    zIndex: 1,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  placeholderPicker: {
    color: 'transparent',
  },
  selectedPicker: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 8,
    height: 58,
    width: '80%',
    position: 'relative',
  },
  icon: {
    marginRight: 8,
  },
});
