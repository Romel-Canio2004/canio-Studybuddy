import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Header } from '@/components/Header';
import { ChatBubble } from '@/components/ChatBubble';
import { useChat } from '@/hooks/useChat';

export default function ChatScreen() {
  const { messages, sendMessage, clearChat } = useChat();
  const [message, setMessage] = useState('');
  const scrollRef = useRef<ScrollView | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const onSend = () => {
    if (!message.trim()) {
      return;
    }
    sendMessage(message);
    setMessage('');
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header title="StudyBuddy" subtitle="Ask questions and get friendly study help." />
      <View style={styles.chatArea}>
        <ScrollView ref={scrollRef} contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
          {messages.map((item) => (
            <ChatBubble key={item.id} role={item.role} text={item.text} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Ask StudyBuddy anything..."
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <Pressable style={styles.sendButton} onPress={onSend}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
      <Pressable style={styles.clearLink} onPress={clearChat}>
        <Text style={styles.clearText}>Clear conversation</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F8FB',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  chatArea: {
    flex: 1,
  },
  messages: {
    paddingBottom: 18,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    fontSize: 15,
    minHeight: 48,
    maxHeight: 120,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  sendButton: {
    backgroundColor: '#0A7EA4',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  sendText: {
    color: '#fff',
    fontWeight: '700',
  },
  clearLink: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  clearText: {
    color: '#0A7EA4',
    fontWeight: '700',
  },
});
