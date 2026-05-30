import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function AddHabitScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Экран добавления привычки (Заглушка)</Text>
      <Button
        title="Назад"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  text: { fontSize: 18, marginBottom: 20 },
});