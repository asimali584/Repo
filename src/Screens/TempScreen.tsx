import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const TempScreen = () => {
  const [temperature, setTemperature] = useState(22);
  const [unit, setUnit] = useState('°C');

  const toggleUnit = () => {
    if (unit === '°C') {
      setUnit('°F');
      setTemperature(Math.round((temperature * 9/5) + 32));
    } else {
      setUnit('°F');
      setTemperature(Math.round((temperature - 32) * 5/9));
    }
  };

  const increaseTemp = () => {
    if (unit === '°C') {
      setTemperature(prev => Math.min(prev + 1, 50));
    } else {
      setTemperature(prev => Math.min(prev + 1, 122));
    }
  };

  const decreaseTemp = () => {
    if (unit === '°C') {
      setTemperature(prev => Math.max(prev - 1, -20));
    } else {
      setTemperature(prev => Math.max(prev - 1, -4));
    }
  };
  const insets = useSafeAreaInsets();

  return (
    
    <SafeAreaView style={styles.container}>
      <ScrollView>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      <View style={styles.content}>
        <Text style={styles.title}>Temperature</Text>
        <Text style={styles.title}>{insets.top}</Text>
        <Text style={styles.title}>{insets.bottom}</Text>     
        <Text style={styles.title}>{insets.left}</Text>
        <Text style={styles.title}>{insets.right}</Text>
        
        
        <View style={styles.tempContainer}>
          <TouchableOpacity onPress={decreaseTemp} style={styles.tempButton}>
            <Text style={styles.tempButtonText}>-</Text>
          </TouchableOpacity>
          
          <View style={styles.tempDisplay}>
            <Text style={styles.tempValue}>{temperature}</Text>
            <Text style={styles.tempUnit}>{unit}</Text>
          </View>
          
          <TouchableOpacity onPress={increaseTemp} style={styles.tempButton}>
            <Text style={styles.tempButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity onPress={toggleUnit} style={styles.unitToggle}>
          <Text style={styles.unitToggleText}>Toggle Unit</Text>
        </TouchableOpacity>
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            {unit === '°C' 
              ? temperature < 0 ? 'Cold' 
                : temperature < 20 ? 'Cool'
                : temperature < 30 ? 'Warm'
                : 'Hot'
              : temperature < 32 ? 'Cold'
                : temperature < 68 ? 'Cool'
                : temperature < 86 ? 'Warm'
                : 'Hot'
            }
          </Text>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 50,
    textAlign: 'center',
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: width * 0.8,
    marginBottom: 40,
  },
  tempButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#16213e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0f3460',
  },
  tempButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e94560',
  },
  tempDisplay: {
    alignItems: 'center',
    minWidth: 120,
  },
  tempValue: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  tempUnit: {
    fontSize: 24,
    color: '#e94560',
    fontWeight: '600',
  },
  unitToggle: {
    backgroundColor: '#0f3460',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 30,
  },
  unitToggleText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  infoContainer: {
    backgroundColor: '#16213e',
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  infoText: {
    color: '#e94560',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default TempScreen;
