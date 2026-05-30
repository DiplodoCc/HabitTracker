import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [habits, setHabits] = useState([
    { id: '1', name: 'Сделать зарядку', completed: false },
    { id: '2', name: 'Выпить стакан воды', completed: true },
  ]);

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
                onPress={() => {}} 
              />
              <Button
                title="Удалить"
                color="red"
                onPress={() => {}} 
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