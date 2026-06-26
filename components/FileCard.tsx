import { StyleSheet, Text, View, Pressable } from 'react-native';
import { StudyFile } from '@/types/File';

type FileCardProps = {
  file: StudyFile;
  onOpen: (file: StudyFile) => void;
  onDelete: (id: string) => void;
};

export function FileCard({ file, onOpen, onDelete }: FileCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.name}>{file.name}</Text>
        <Text style={styles.date}>{new Date(file.addedAt).toLocaleDateString()}</Text>
      </View>
      <View style={styles.buttons}>
        <Pressable style={styles.openButton} onPress={() => onOpen(file)}>
          <Text style={styles.openLabel}>Open</Text>
        </Pressable>
        <Pressable style={styles.deleteButton} onPress={() => onDelete(file.id)}>
          <Text style={styles.deleteLabel}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  content: {
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },
  date: {
    color: '#666',
    marginTop: 4,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  openButton: {},
  openLabel: {
    color: '#0A7EA4',
    fontWeight: '700',
  },
  deleteButton: {},
  deleteLabel: {
    color: '#D23030',
    fontWeight: '700',
  },
});
