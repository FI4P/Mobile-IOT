import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
    const [number, onChangeNumber] = React.useState('AI FODE VAI');

  return (
    <View style={styles.container}>
       <View style={styles.green}> 
        <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={number}
          placeholder="Digite sua idade"
          keyboardType="numeric"
        />
      </View>

      <View style={styles.white}>
        <Text style={styles.text}>{number}</Text>
      </View>

      <View style={styles.red}>
        <TouchableOpacity
          onPress={() => window.alert("OPAAAAA")}
          style={styles.button}
          accessibilityLabel="Learn more about this purple button">
            <Text>Testando</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  green: {
    flex: 1,
    backgroundColor: 'green',
    alignItems: 'center',
    justifyContent:'center',
  },

  red: {
   flex: 1,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent:'center',
    
  },

  white: {
   flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent:'center',
    
  },

  text:{
    color:'black',
    fontWeight: 'bold',
    fontSize: 15,
  },

  button: {
    padding: 8,
    backgroundColor: "green",
    borderRadius: 8
  },

  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
