import React, { useState, useCallback } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {
  const [habits, setHabits] = useState([]);

  const loadHabits = async () => {
    try {
      const storedHabits = await AsyncStorage.getItem('habits');
      if (storedHabits !== null) {
        setHabits(JSON.parse(storedHabits));
      } else {
        setHabits([]);
      }
    } catch (e) {
      console.error("Ошибка загрузки привычек", e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHabits();
    }, [])
  );

  // Функция изменения статуса привычки
  const toggleHabit = async (id) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        return { ...habit, completed: !habit.completed };
      }
      return habit;
    });
    setHabits(updatedHabits);
    try {
      await AsyncStorage.setItem('habits', JSON.stringify(updatedHabits));
    } catch (e) {
      console.error("Ошибка при обновлении привычки", e);
    }
  };

  // Функция удаления привычки
  const deleteHabit = async (id) => {
    const updatedHabits = habits.filter(habit => habit.id !== id);
    setHabits(updatedHabits);
    try {
      await AsyncStorage.setItem('habits', JSON.stringify(updatedHabits));
    } catch (e) {
      console.error("Ошибка при удалении привычки", e);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.habitItem}>
            <Text style={[styles.habitText, item.completed && styles.completedText]}>
              {item.name}
            </Text>
            <View style={styles.buttonsContainer}>
              <Button
                title={item.completed ? "Сбросить" : "Выполнить"}
                onPress={() => toggleHabit(item.id)}
              />
              <Button
                title="Удалить"
                color="red"
                onPress={() => deleteHabit(item.id)}
              />
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Список привычек пуст</Text>}
      />
      <Button
        title="Добавить привычку"
        onPress={() => navigation.navigate('AddHabit')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  habitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  habitText: { fontSize: 18, flex: 1 },
  completedText: { textDecorationLine: 'line-through', color: 'gray' },
  buttonsContainer: { flexDirection: 'row', gap: 10 },
  emptyText: { textAlign: 'center', marginTop: 20, fontSize: 16, color: 'gray' }
});