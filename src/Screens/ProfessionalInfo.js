import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import CustomHeader from '../../Components/CustomHeaderComponent';
import {Picker} from '@react-native-picker/picker';

const ProfessionalInfo = ({navigation}) => {
  const [education, setEducation] = useState('');
  const [yearOfPassing, setYearOfPassing] = useState('');
  const [grade, setGrade] = useState('');
  const [experience, setExperience] = useState('');
  const [designation, setDesignation] = useState('');
  const [domain, setDomain] = useState('');

  const handleNext = () => {
    // Check if any required field is empty
    if (
      !education ||
      !yearOfPassing ||
      !experience ||
      !designation ||
      !domain ||
      !grade
    ) {
      Alert.alert('Validation Error', 'Please fill out all required fields.');
      return;
    }

    // Validate experience (only numbers allowed)
    if (!experience.match(/^[0-9]+$/)) {
      Alert.alert('Validation Error', 'Experience must be a valid number.');
      return;
    }

    // Validate grade (only letters and spaces allowed)
    if (!grade.match(/^[a-zA-Z ]+$/)) {
      Alert.alert('Validation Error', 'Grade must contain only letters.');
      return;
    }

    // Validate designation (only letters and spaces allowed)
    if (!designation.match(/^[a-zA-Z ]+$/)) {
      Alert.alert('Validation Error', 'Designation must contain only letters.');
      return;
    }

    // Validate domain (only letters and spaces allowed)
    if (!domain.match(/^[a-zA-Z ]+$/)) {
      Alert.alert('Validation Error', 'Domain must contain only letters.');
      return;
    }

    // If all validations pass, navigate to the next screen
    navigation.navigate('Address');
  };

  const handleBackPress = () => {
    console.log('Back button pressed');
    navigation.goBack();
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headercontainer}>
        <CustomHeader title="Your Info" onBackPress={handleBackPress} />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Educational Info</Text>

        <Text style={styles.label}>
          Education<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.input}>
          {education === '' && (
            <Text style={styles.placeholderText}>
              Select Your Qualification
            </Text>
          )}
          <Picker
            selectedValue={education}
            onValueChange={itemValue => setEducation(itemValue)}
            style={[
              styles.picker,
              education === ''
                ? styles.placeholderPicker
                : styles.selectedPicker,
            ]}>
            <Picker.Item label="Select Qualification" value="" />
            <Picker.Item label="Post Graduate" value="Post Graduate" />
            <Picker.Item label="Graduate" value="Graduate" />
            <Picker.Item label="HSC/Diploma" value="HSC/Diploma" />
            <Picker.Item label="SSC" value="SSC" />
          </Picker>
        </View>

        <Text style={styles.label}>
          Year Of Passing<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.input}>
          {yearOfPassing === '' && (
            <Text style={styles.placeholderText}>Enter Year Of Passing</Text>
          )}
          <Picker
            selectedValue={yearOfPassing}
            onValueChange={itemValue => setYearOfPassing(itemValue)}
            style={[
              styles.picker,
              yearOfPassing === ''
                ? styles.placeholderPicker
                : styles.selectedPicker,
            ]}>
            <Picker.Item label="Select Year of Passing" value="" />
            {[...Array(30)].map((_, index) => {
              const year = 2025 - index;
              return (
                <Picker.Item
                  key={year}
                  label={year.toString()}
                  value={year.toString()}
                />
              );
            })}
          </Picker>
        </View>

        <Text style={styles.label}>
          Grade<Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Grade"
          value={grade}
          onChangeText={value => setGrade(value)}
        />
        <View style={styles.separator} />

        <Text style={styles.sectionTitle}>Professional Info</Text>

        <Text style={styles.label}>
          Experience<Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Years of Experience"
          keyboardType="number-pad"
          value={experience}
          onChangeText={value => setExperience(value)}
        />

        <Text style={styles.label}>
          Designation<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.input}>
          {designation === '' && (
            <Text style={styles.placeholderText}>Select Designation</Text>
          )}
          <Picker
            selectedValue={designation}
            onValueChange={itemValue => setDesignation(itemValue)}
            style={[
              styles.picker,
              designation === ''
                ? styles.placeholderPicker
                : styles.selectedPicker,
            ]}>
            <Picker.Item label="Select Designation" value="" />
            <Picker.Item
              label="Software Developer"
              value="Software Developer"
            />
            <Picker.Item
              label="Senior Software Developer"
              value="Senior Software Developer"
            />
            <Picker.Item label="Team Lead" value="Team Lead" />
            <Picker.Item label="Project Manager" value="Project Manager" />
            <Picker.Item label="Intern" value="Intern" />
          </Picker>
        </View>

        <Text style={styles.label}>
          Domain<Text style={styles.required}>*</Text>
        </Text>
        <View style={styles.input}>
          {domain === '' && (
            <Text style={styles.placeholderText}>Select Domain</Text>
          )}
          <Picker
            selectedValue={domain}
            onValueChange={itemValue => setDomain(itemValue)}
            style={[
              styles.picker,
              domain === '' ? styles.placeholderPicker : styles.selectedPicker,
            ]}>
            <Picker.Item label="Select Domain" value="" />
            <Picker.Item
              label="Information Technology"
              value="Information Technology"
            />
            <Picker.Item label="Healthcare" value="Healthcare" />
            <Picker.Item label=" Finance" value="Finance" />
            <Picker.Item label="Education" value="Education" />
            <Picker.Item label="Retail" value="Retail" />
            <Picker.Item label="E-Commerce" value="E-Commerce" />
            <Picker.Item
              label="Telecommunications"
              value="Telecommunications"
            />
            <Picker.Item label="Automotive" value="Automotive" />
          </Picker>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.goBack()}>
            <Text style={styles.buttonText}>Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfessionalInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#fff',
  },
  formContainer: {
    flex: 1,
    padding: 20,
    width: '90%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 15,
    height: 50,
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: 10,
    backgroundColor: '#fff',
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
  placeholderText: {
    position: 'absolute',
    left: 15,
    top: '30%',
    color: '#888',
    fontSize: 16,
    zIndex: 1,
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
  button: {
    backgroundColor: '#3B5998',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
    width: '49%',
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
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    width: '100%',
    alignSelf: 'center',
    marginVertical: 10,
  },

  headercontainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginBottom: 30,
  },
  content: {
    padding: 16,
    fontSize: 16,
  },
});
