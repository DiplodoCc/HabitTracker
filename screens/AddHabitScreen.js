import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddHabitScreen({ navigation }) {
  const [habitName, setHabitName] = useState('');

  const saveHabit = async () => {
    if (habitName.trim() === '') {
      Alert.alert('Предупреждение', 'Название привычки не может быть пустым');
      return;
    }

    try {
      const storedHabits = await AsyncStorage.getItem('habits');
      const habits = storedHabits ? JSON.parse(storedHabits) : [];

      const newHabit = {
        id: Date.now().toString(),
        name: habitName,
        completed: false,
      };

      const updatedHabits = [...habits, newHabit];
      await AsyncStorage.setItem('habits', JSON.stringify(updatedHabits));

      navigation.goBack();
    } catch (e) {
      console.error("Ошибка при сохранении", e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Название новой привычки:</Text>
      <TextInput
        style={styles.input}
        value={habitName}
        onChangeText={setHabitName}
        placeholder="Читать 10 страниц"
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