import React from 'react';
import { StyleSheet } from 'react-native';   // ⬅️ thêm dòng này
import Task2Screen from './screens/Task2Screen';

export default function App() {
  return <Task2Screen />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
