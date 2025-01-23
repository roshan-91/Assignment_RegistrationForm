import React from 'react';


import { NavigationContainer } from '@react-navigation/native';
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import BasicInfo from './src/Screens/FormScreens/BasicInfo';
import ProfessionalInfo from './src/Screens/FormScreens/ProfessionalInfo';
import Address from './src/Screens/FormScreens/Address';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BasicInfo" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="BasicInfo" component={BasicInfo} />
        <Stack.Screen name="ProfessionalInfo" component={ProfessionalInfo} />
        <Stack.Screen name="Address" component={Address}  />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;



