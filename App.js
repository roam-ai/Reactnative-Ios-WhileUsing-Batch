import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  PermissionsAndroid,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Roam from 'roam-reactnative';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

const App = () => {


const requestLocationPermission = async () => {
  try {
    let permission;

      permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
    

    const result = await request(permission);

    if (result === RESULTS.GRANTED) {
      Alert.alert('✅ Permission Granted', 'Location access is enabled.');
    } else {
      Alert.alert('⚠️ Permission Denied', 'Please allow location access to use this feature.');
    }
  } catch (error) {
    console.warn('Permission error:', error);
  }
};


  const startTracking = async () => {
    Roam.batchProcess(true, 0);
    Roam.startTracking();
    console.log('Tracking started');
  };

  const stopTracking = () => {
    Roam.stopTracking();
    console.log('Tracking stopped');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={requestLocationPermission}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Request Permission</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={startTracking} style={styles.button}>
          <Text style={styles.buttonText}>Start Tracking</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={stopTracking} style={[styles.button, styles.stop]}>
          <Text style={styles.buttonText}>Stop Tracking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    margin: 10,
  },
  stop: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 20,
  },
});
