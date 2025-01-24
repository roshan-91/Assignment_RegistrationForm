# User Registration and Information App

## Description

This project is a React Native application designed to simplify the user registration process. It includes three essential screens:

1. **Register Screen**: Collects basic personal details such as name, email, and password.
2. **Educational Info Screen**: Allows users to enter their educational qualifications.
3. **Address Screen**: Collects address information, including city, state, and postal code.

The app ensures smooth navigation and validation for a seamless user experience.

---

## Features

- Intuitive multi-step registration process.
- Form validation for accurate and complete user inputs.
- Easy-to-use UI with responsive layouts.
- Built with modular architecture, allowing scalability.
- Image picker for uploading profile pictures.
- Vector icons for enhanced UI aesthetics.

---

## Technologies Used

- **React Native**
- **JavaScript (ES6)**
- **React Navigation** for managing screen transitions.
- **StyleSheet** for component styling.
- **React Native Vector Icons** for scalable and customizable icons.
- **React Native Image Picker** for uploading and selecting images.

---

## Installation

1. Clone the repository:
   ```bash
   git clone <repository_url>
   cd <project_directory>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Link the required native modules:
   ```bash
   npx react-native link react-native-vector-icons
   npx react-native link react-native-image-picker
   ```
4. Start the application:
   ```bash
   npx react-native run-android  # For Android
   npx react-native run-ios      # For iOS
   ```

---

## Screenshots

Below are the screenshots to give you a visual understanding of the app:

1. **Register Screen:**
   ![Register Screen](./src/Screenshots/BasicInfo.png)

2. **Educational Info Screen:**
   ![Educational Info Screen](./src/Screenshots/ProfessionalInfo.png)

3. **Address Screen:**
   ![Address Screen](./src/Screenshots/Addres.png)

## Usage

1. Launch the app to access the **Register Screen**.
2. Fill in the required fields and proceed to the next screen.
3. Upload a profile picture using the image picker on the **Register Screen**.
4. Complete all three screens to successfully register.

---

## Code Structure

The project is organized as follows:

```
project_directory/
|-- src/
|   |-- screens/
|   |       |--FormScreens/
|   |       |       |-- RegisterScreen.js
|   |       |       |-- EducationalInfoScreen.js
|   |       |       |-- AddressScreen.js
|   |-- components/
|   |   |-- CustomInput.js
|   |-- navigation/
|       |-- AppNavigator.js
|-- assets/
|   |-- screenshots/
|-- App.js
|-- package.json
```

- **screens/**: Contains the primary screens of the app.
- **components/**: Reusable UI components, including the image picker.
- **navigation/**: Handles navigation between screens.

---

## Start the application:

npx react-native run-android # For Android
npx react-native run-ios # For iOS
