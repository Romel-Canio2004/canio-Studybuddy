import { useEffect, useState } from 'react';
import { loadData, saveData } from '@/services/storage';
import { StudyFile } from '@/types/File';

const FILES_STORAGE_KEY = 'LazyTask_Files';

export function useFiles() {
  const [files, setFiles] = useState<StudyFile[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function load() {
      const stored = await loadData<StudyFile[]>(FILES_STORAGE_KEY);
      setFiles(stored ?? []);
      setReady(true);
    }
    load();
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }
    saveData<StudyFile[]>(FILES_STORAGE_KEY, files);
  }, [ready, files]);

  const addFile = (name: string) => {
    const newFile: StudyFile = {
      id: `${Date.now()}`,
      name,
      addedAt: new Date().toISOString(),
    };
    setFiles((current) => [newFile, ...current]);
  };

  const deleteFile = (id: string) => {
    setFiles((current) => current.filter((file) => file.id !== id));
  };

  const clearFiles = () => {
    setFiles([]);
  };

  const openFile = (file: StudyFile) => {
    // In a production app, this would open a document viewer.
    console.log('Open file:', file.name);
  };

  return {
    files,
    addFile,
    deleteFile,
    clearFiles,
    openFile,
  };
}
