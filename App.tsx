import 'react-native-reanimated';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TempScreen from './src/Screens/TempScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <TempScreen />
    </SafeAreaProvider>
  );
};

export default App;