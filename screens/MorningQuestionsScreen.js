import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { saveMorningEntry, getTodayEntry } from '../services/storageService';

export default function MorningQuestionsScreen() {
  const [feeling, setFeeling] = useState('');
  const [importantTask, setImportantTask] = useState('');
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [todayDate, setTodayDate] = useState('');

  useEffect(() => {
    loadTodayEntry();
    setTodayDate(format(new Date(), 'dd MMMM yyyy', { locale: tr }));
  }, []);

  const loadTodayEntry = async () => {
    const entry = await getTodayEntry();
    if (entry.morning) {
      setFeeling(entry.morning.feeling || '');
      setImportantTask(entry.morning.importantTask || '');
      setNote(entry.morning.note || '');
      setIsSaved(true);
    }
  };

  const handleSave = async () => {
    if (!feeling.trim() || !importantTask.trim()) {
      Alert.alert('Eksik Bilgi', 'Lütfen en azından duygu durumunuzu ve önemli görevinizi belirtin.');
      return;
    }

    const entry = {
      feeling: feeling.trim(),
      importantTask: importantTask.trim(),
      note: note.trim(),
    };

    const success = await saveMorningEntry(entry);
    
    if (success) {
      setIsSaved(true);
      Alert.alert('Başarılı', 'Sabah kaydınız kaydedildi!');
    } else {
      Alert.alert('Hata', 'Kayıt sırasında bir hata oluştu.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#a78bfa']}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.dateText}>{todayDate}</Text>
            <Text style={styles.title}>Günaydın! 🌅</Text>
            <Text style={styles.subtitle}>
              Bugün nasıl hissediyorsun? Hadi başlayalım!
            </Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.questionContainer}>
              <Text style={styles.questionLabel}>
                1. Bugün ne hissediyorsun?
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Örn: Enerjik, yorgun, mutlu, endişeli..."
                placeholderTextColor="#9ca3af"
                value={feeling}
                onChangeText={setFeeling}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.questionContainer}>
              <Text style={styles.questionLabel}>
                2. En önemli görevin nedir?
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Bugün mutlaka yapman gereken şey..."
                placeholderTextColor="#9ca3af"
                value={importantTask}
                onChangeText={setImportantTask}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.questionContainer}>
              <Text style={styles.questionLabel}>
                3. Kendine notun (Opsiyonel)
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Bugün için kendine bir not..."
                placeholderTextColor="#9ca3af"
                value={note}
                onChangeText={setNote}
                multiline
                numberOfLines={4}
              />
            </View>

            <TouchableOpacity
              style={[styles.saveButton, isSaved && styles.savedButton]}
              onPress={handleSave}
            >
              <Text style={styles.saveButtonText}>
                {isSaved ? '✓ Kaydedildi' : 'Kaydet'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 30,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
  },
  questionContainer: {
    marginBottom: 20,
  },
  questionLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#1f2937',
    backgroundColor: '#f9fafb',
    textAlignVertical: 'top',
    minHeight: 80,
  },
  saveButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 10,
  },
  savedButton: {
    backgroundColor: '#10b981',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

