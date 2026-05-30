import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function AddHabitScreen({ navigation }) {
  const [habitName, setHabitName] = useState('');

  const saveHabit = () => {
    if (habitName.trim() === '') {
      Alert.alert('Предупреждение', 'Название привычки не может быть пустым');
      return;
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Название новой привычки:</Text>
      <TextInput
        style={styles.input}
        value={habitName}
        onChangeText={setHabitName}
        placeholder="Например: Сделать зарядку"
      />
      <Button title="Сохранить" onPress={saveHabit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', justifyContent: 'center' },
  label: { fontSize: 18, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    fontSize: 16,
  },
});