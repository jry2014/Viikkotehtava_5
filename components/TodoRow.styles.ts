import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  todoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 28,
    color: '#3157A4',
    fontSize: 20,
  },
  todoText: {
    flex: 1,
    color: '#1E293B',
    fontSize: 16,
  },
  completedText: {
    color: '#8892A3',
    textDecorationLine: 'line-through',
  },
  removeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  removeButtonText: {
    color: '#B42318',
    fontSize: 22,
  },
});
