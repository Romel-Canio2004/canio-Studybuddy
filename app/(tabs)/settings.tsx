import { useState } from 'react';
import { View, Text, StyleSheet, Switch, Alert } from 'react-native';
import { Header } from '@/components/Header';
import { Button } from '@/components/Button';
import { useTasks } from '@/hooks/useTasks';
import { useFiles } from '@/hooks/useFiles';
import { useChat } from '@/hooks/useChat';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const { clearTasks } = useTasks();
  const { clearFiles } = useFiles();
  const { clearChat } = useChat();

  const resetData = () => {
    Alert.alert('Reset all data', 'This will clear tasks, files, and chat history.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => {
          clearTasks();
          clearFiles();
          clearChat();
        },
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      <Header title="Settings" subtitle="Control your LazyTask experience." />
      <View style={styles.section}>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Dark mode</Text>
            <Text style={styles.help}>Try a darker look for late-night study sessions.</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App info</Text>
        <Text style={styles.infoText}>LazyTask is designed for students who want a focused, distraction-free study experience.</Text>
      </View>

      <View style={styles.section}>
        <Button title="Reset all data" onPress={resetData} variant="secondary" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F8FB',
    padding: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },
  help: {
    color: '#555',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111',
  },
  infoText: {
    color: '#555',
    lineHeight: 21,
  },
});
