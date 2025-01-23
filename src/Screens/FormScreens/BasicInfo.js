import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {launchImageLibrary} from 'react-native-image-picker';

const BasicInfo = ({navigation}) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    gender: 'Male',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const handleImagePicker = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        maxWidth: 300,
        maxHeight: 300,
        quality: 0.7,
      },
      response => {
        if (response.assets && response.assets.length > 0) {
          setProfileImage(response.assets[0].uri);
        } else if (response.didCancel) {
          Alert.alert('Cancelled', 'Image selection was cancelled.');
        } else {
          Alert.alert('Error', 'An error occurred while selecting an image.');
        }
      },
    );
  };

  const handleValidation = () => {
    const {firstName, lastName, email, phoneNumber, password, confirmPassword} =
      form;
    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword ||
      !phoneNumber
    ) {
      Alert.alert(
        'Validation Error',
        'Please fill out all required fields correctly.',
      );
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[a-zA-Z])[a-zA-Z0-9!@#$%^&*]{6,}$/;

    if (!firstName || firstName.length < 3) {
      Alert.alert(
        'Validation Error',
        'First Name must be at least 3 characters long.',
      );
      return false;
    }
    if (!lastName || lastName.length < 3) {
      Alert.alert(
        'Validation Error',
        'Last Name must be at least 3 characters long.',
      );
      return false;
    }
    if (!emailRegex.test(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email.');
      return false;
    }
    if (!/^\d{10}$/.test(phoneNumber)) {
      Alert.alert('Validation Error', 'Phone Number must be 10 digits.');
      return false;
    }
    if (!passwordRegex.test(password)) {
      Alert.alert(
        'Validation Error',
        'Password must include at least one number, one special character, and be at least 6 characters long.',
      );
      return false;
    }
    if (!confirmPassword || password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (handleValidation()) {
      navigation.navigate('ProfessionalInfo');
    }
    // navigation.navigate('ProfessionalInfo');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TouchableOpacity style={styles.imagePicker} onPress={handleImagePicker}>
        {profileImage ? (
          <Image source={{uri: profileImage}} style={styles.profileImage} />
        ) : (
          <Icon name="user" size={60} color="#ccc" />
        )}
        <Icon name="pencil" size={20} color="black" style={styles.pencilIcon} />
      </TouchableOpacity>

      <View style={styles.formContainer}>
        <Text style={styles.label}>
          First Name<Text style={styles.required}>*</Text>
        </Text>
        <View style={[styles.inputContainer, styles.nameInputContainer]}>
          <Icon name="user" size={20} color="black" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your first name"
            value={form.firstName}
            onChangeText={value => setForm({...form, firstName: value})}
          />
        </View>

        <Text style={styles.label}>
          Last Name<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.inputContainer}>
          <Icon name="user" size={20} color="#4F4F4F" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your last name"
            value={form.lastName}
            onChangeText={value => setForm({...form, lastName: value})}
          />
        </View>

        <Text style={styles.label}>
          Email<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.inputContainer}>
          <Icon name="envelope" size={20} color="#4F4F4F" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            value={form.email}
            onChangeText={value => setForm({...form, email: value})}
          />
        </View>

        <Text style={styles.label}>
          Phone Number<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.inputContainer}>
          <Icon name="phone" size={20} color="#4F4F4F" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            keyboardType="number-pad"
            value={form.phoneNumber}
            onChangeText={value => setForm({...form, phoneNumber: value})}
          />
        </View>

        <View style={styles.maxgendercontainer}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderContainer}>
            <TouchableOpacity
              style={styles.genderButton}
              onPress={() => setForm({...form, gender: 'Male'})}>
              <View style={styles.radioCircle}>
                {form.gender === 'Male' && (
                  <View style={styles.radioSelected} />
                )}
              </View>
              <Text style={styles.genderText}>Male</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.genderButton, styles.femgenderbtn]}
              onPress={() => setForm({...form, gender: 'Female'})}>
              <View style={styles.radioCircle}>
                {form.gender === 'Female' && (
                  <View style={styles.radioSelected} />
                )}
              </View>
              <Text style={styles.genderText}>Female</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.label}>
          Password<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="#4F4F4F" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry={!showPassword}
            value={form.password}
            onChangeText={value => setForm({...form, password: value})}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.showHideButton}>
            <Icon
              name={showPassword ? 'eye' : 'eye-slash'}
              size={30}
              color="#4F4F4F"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="#4F4F4F" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={value => setForm({...form, confirmPassword: value})}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BasicInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  formContainer: {
    marginBottom: 10,
    flex: 1,
    padding: 20,
    width: '90%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    alignSelf: 'center',
  },
  button: {
    backgroundColor: '#3B5998',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 6,

    paddingHorizontal: 8,
    height: 55,
    position: 'relative',
  },
  icon: {
    marginRight: 8,
    marginLeft: 8,
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 16,
    color: '#333',
    paddingHorizontal: 10,
  },
  showHideButton: {
    position: 'absolute',
    right: 10,
    padding: 5,
  },
  imagePicker: {
    alignSelf: 'center',
    marginBottom: 0,
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  pencilIcon: {
    position: 'absolute',
    left: 80,
    bottom: 30,
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  maxgendercontainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingTop: 5,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  genderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  femgenderbtn: {
    marginLeft: 35,
  },
  radioCircle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4F4F4F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  radioSelected: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#007AFF',
  },
  genderText: {
    fontSize: 16,
    color: '#4F4F4F',
  },
});
