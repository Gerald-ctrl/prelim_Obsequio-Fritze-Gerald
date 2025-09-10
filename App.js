import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FormScreen from './FormScreen';
import ConfirmationScreen from './ConfirmationScreen';

// Create a stack navigator
const Stack = createNativeStackNavigator();

const App = () => {
  return (
    // Wrap the entire app in NavigationContainer
    <NavigationContainer>
      {/* Create the stack navigator with the screens */}
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen
          name="Form"
          component={FormScreen}
          options={{ title: 'Student Form' }}
        />
        <Stack.Screen
          name="Confirmation"
          component={ConfirmationScreen}
          options={{ title: 'Confirmation' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
 