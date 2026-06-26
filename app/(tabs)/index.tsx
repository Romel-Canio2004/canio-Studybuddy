import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { useTasks } from '@/hooks/useTasks';

export default function HomeScreen() {
  const router = useRouter();
  const { tasks } = useTasks();
  const recent = tasks.slice(0, 3);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Header title="Welcome to LazyTask" subtitle="A simple place for tasks, files, and fast study help." />

      <View style={styles.quickActions}>
        <Button title="Add Task" onPress={() => router.push('/tasks')} />
        <Button title="Upload File" onPress={() => router.push('/uploads')} variant="secondary" />
        <Button title="Open StudyBuddy" onPress={() => router.push('/chat')} variant="ghost" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent tasks</Text>
        {recent.length === 0 ? (
          <Text style={styles.empty}>No tasks yet. Add a task to stay on top of your schoolwork.</Text>
        ) : (
          recent.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <Text style={styles.taskMeta}>{task.subject} · Due {task.dueDate}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#F5F8FB',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  quickActions: {
    gap: 14,
    marginBottom: 26,
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
    color: '#111',
  },
  empty: {
    color: '#555',
    fontSize: 15,
    lineHeight: 22,
  },
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  taskMeta: {
    color: '#666',
    fontSize: 13,
  },
});