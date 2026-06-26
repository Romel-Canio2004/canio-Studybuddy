import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { Header } from '@/components/Header';
import { TaskCard } from '@/components/TaskCard';
import { Button } from '@/components/Button';
import { useTasks } from '@/hooks/useTasks';
import { Task } from '@/types/Task';

export default function TasksScreen() {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskComplete } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [editing, setEditing] = useState<Task | null>(null);

  const submitTask = () => {
    if (!title.trim() || !subject.trim() || !dueDate.trim()) {
      return;
    }

    if (editing) {
      updateTask({ ...editing, title, description, subject, dueDate });
      setEditing(null);
    } else {
      addTask({ title, description, subject, dueDate });
    }

    setTitle('');
    setDescription('');
    setSubject('');
    setDueDate('');
  };

  const startEditTask = (task: Task) => {
    setEditing(task);
    setTitle(task.title);
    setDescription(task.description);
    setSubject(task.subject);
    setDueDate(task.dueDate);
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Header title="Tasks" subtitle="Add, track, and complete your school work." />

        <View style={styles.formCard}>
          <Text style={styles.formLabel}>{editing ? 'Edit task' : 'New task'}</Text>
          <TextInput
            placeholder="Title"
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            placeholder="Subject"
            style={styles.input}
            value={subject}
            onChangeText={setSubject}
          />
          <TextInput
            placeholder="Due date (e.g. Mon, 16 Jul)"
            style={styles.input}
            value={dueDate}
            onChangeText={setDueDate}
          />
          <TextInput
            placeholder="Description"
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            multiline
          />
          <Button title={editing ? 'Save Task' : 'Add Task'} onPress={submitTask} />
          {editing ? (
            <Pressable onPress={() => setEditing(null)} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel edit</Text>
            </Pressable>
          ) : null}
        </View>

        <Text style={styles.sectionTitle}>My tasks</Text>
        {tasks.length === 0 ? (
          <Text style={styles.empty}>No tasks yet. Add one to start your day.</Text>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={startEditTask}
              onDelete={deleteTask}
              onToggleComplete={toggleTaskComplete}
            />
          ))
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F8FB',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111',
  },
  input: {
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    color: '#111',
    fontSize: 15,
  },
  multiline: {
    minHeight: 80,
  },
  cancelButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  cancelText: {
    color: '#D23030',
    fontWeight: '700',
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
    marginTop: 10,
  },
});
