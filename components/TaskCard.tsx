import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Task } from '@/types/Task';

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
};

export function TaskCard({ task, onEdit, onDelete, onToggleComplete }: TaskCardProps) {
  return (
    <View style={[styles.card, task.status === 'completed' && styles.completedCard]}>
      <View style={styles.row}>
        <Text style={[styles.title, task.status === 'completed' && styles.completedText]}>{task.title}</Text>
        <Text style={[styles.status, task.status === 'completed' ? styles.statusCompleted : styles.statusPending]}>
          {task.status}
        </Text>
      </View>
      <Text style={styles.subject}>{task.subject}</Text>
      <Text style={styles.description}>{task.description}</Text>
      <View style={styles.row}> 
        <Text style={styles.date}>Due {task.dueDate}</Text>
        <View style={styles.actions}>
          <Pressable onPress={() => onToggleComplete(task.id)} style={styles.actionButton}>
            <Text style={styles.actionLabel}>{task.status === 'completed' ? 'Undo' : 'Done'}</Text>
          </Pressable>
          <Pressable onPress={() => onEdit(task)} style={styles.actionButton}>
            <Text style={styles.actionLabel}>Edit</Text>
          </Pressable>
          <Pressable onPress={() => onDelete(task.id)} style={styles.deleteButton}>
            <Text style={styles.deleteLabel}>Delete</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  completedCard: {
    opacity: 0.8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    flex: 1,
    marginRight: 10,
  },
  subject: {
    color: '#4b4b4b',
    marginBottom: 10,
    fontSize: 14,
  },
  description: {
    color: '#555',
    fontSize: 14,
    marginBottom: 12,
  },
  date: {
    color: '#777',
    fontSize: 13,
  },
  status: {
    fontSize: 12,
    textTransform: 'uppercase',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  statusPending: {
    backgroundColor: '#E9F5FF',
    color: '#0A7EA4',
  },
  statusCompleted: {
    backgroundColor: '#E9F7ED',
    color: '#188038',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  actionButton: {
    marginRight: 10,
  },
  actionLabel: {
    color: '#0A7EA4',
    fontWeight: '700',
  },
  deleteButton: {},
  deleteLabel: {
    color: '#D23030',
    fontWeight: '700',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
});
