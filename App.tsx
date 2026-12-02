import { StatusBar } from 'expo-status-bar';
import {
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from './App.styles';
import { TodoRow } from './components/TodoRow';
import { useTodos } from './hooks/useTodos';

export default function App() {
  const { todos, newTodo, setNewTodo, addTodo, toggleTodo, removeTodo } =
    useTodos();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.heading}>My tasks</Text>

      <View style={styles.addRow}>
        <TextInput
          accessibilityLabel="New task"
          onChangeText={setNewTodo}
          onSubmitEditing={addTodo}
          placeholder="Add a task"
          returnKeyType="done"
          style={styles.input}
          value={newTodo}
        />
        <Pressable
          accessibilityRole="button"
          disabled={!newTodo.trim()}
          onPress={addTodo}
          style={styles.addButton}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(todo) => todo.id}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>No tasks yet. Add one above.</Text>
        }
        renderItem={({ item }) => (
          <TodoRow
            todo={item}
            onPress={() => toggleTodo(item.id)}
            onRemove={() => removeTodo(item.id)}
          />
        )}
      />
    </View>
  );
}
