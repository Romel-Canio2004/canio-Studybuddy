import { useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Header } from '@/components/Header';
import { Button } from '@/components/Button';
import { FileCard } from '@/components/FileCard';
import { useFiles } from '@/hooks/useFiles';

export default function UploadsScreen() {
  const { files, addFile, deleteFile, openFile } = useFiles();
  const [fileName, setFileName] = useState('');

  const handleUpload = () => {
    if (!fileName.trim()) {
      Alert.alert('Missing name', 'Please enter a file name so you can find it later.');
      return;
    }
    addFile(fileName.trim());
    setFileName('');
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Header title="Uploads" subtitle="Keep your study files simple and ready." />

        <View style={styles.card}>
          <Text style={styles.tag}>Mock upload</Text>
          <TextInput
            placeholder="File name"
            style={styles.input}
            value={fileName}
            onChangeText={setFileName}
          />
          <Button title="Add File" onPress={handleUpload} />
        </View>

        <Text style={styles.sectionTitle}>My files</Text>
        {files.length === 0 ? (
          <Text style={styles.empty}>No files added yet. Upload a study note or worksheet.</Text>
        ) : (
          files.map((file) => (
            <FileCard key={file.id} file={file} onOpen={openFile} onDelete={deleteFile} />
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  tag: {
    color: '#0A7EA4',
    fontWeight: '700',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    color: '#111',
    fontSize: 15,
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
  },
});
