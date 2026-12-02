import { Pressable, Text, View } from 'react-native';
import { styles } from './TodoRow.styles';
import type { Todo } from '../hooks/useTodos';

type TodoRowProps = {
  todo: Todo;
  onPress: () => void;
  onRemove: () => void;
};

export function TodoRow({ todo, onPress, onRemove }: TodoRowProps) {
  return (
    <View style={styles.todoRow}>
      <Pressable
        accessibilityLabel={`${todo.completed ? 'Mark incomplete' : 'Complete'} ${todo.title}`}
        accessibilityRole="button"
        onPress={onPress}
        style={styles.todoContent}
      >
        <Text style={styles.checkbox}>{todo.completed ? '✓' : '○'}</Text>
        <Text style={[styles.todoText, todo.completed && styles.completedText]}>
          {todo.title}
        </Text>
      </Pressable>
      <Pressable
        accessibilityLabel={`Remove ${todo.title}`}
        accessibilityRole="button"
        onPress={onRemove}
        style={styles.removeButton}
      >
        <Text style={styles.removeButtonText}>×</Text>
      </Pressable>
    </View>
  );
}
