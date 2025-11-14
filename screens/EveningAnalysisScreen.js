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
import {
  getTodayEntry,
  saveEveningEntry,
} from '../services/storageService';

export default function EveningAnalysisScreen() {
  const [morningEntry, setMorningEntry] = useState(null);
  const [reflection, setReflection] = useState('');
  const [achievements, setAchievements] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [todayDate, setTodayDate] = useState('');

  useEffect(() => {
    loadTodayData();
    setTodayDate(format(new Date(), 'dd MMMM yyyy', { locale: tr }));
  }, []);

  const loadTodayData = async () => {
    const entry = await getTodayEntry();
    if (entry.morning) {
      setMorningEntry(entry.morning);
    }
    if (entry.evening) {
      setReflection(entry.evening.reflection || '');
      setAchievements(entry.evening.achievements || '');
      setGratitude(entry.evening.gratitude || '');
      setIsSaved(true);
    }
  };

  const handleSave = async () => {
    if (!reflection.trim()) {
      Alert.alert('Eksik Bilgi', 'Lütfen günün yansımasını yazın.');
      return;
    }

    const entry = {
      reflection: reflection.trim(),
      achievements: achievements.trim(),
      gratitude: gratitude.trim(),
    };

    const success = await saveEveningEntry(entry);
    
    if (success) {
      setIsSaved(true);
      Alert.alert('Başarılı', 'Akşam analiziniz kaydedildi!');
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
        colors={['#1e293b', '#334155', '#475569']}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.dateText}>{todayDate}</Text>
            <Text style={styles.title}>İyi Akşamlar! 🌙</Text>
            <Text style={styles.subtitle}>
              Günün nasıl geçti? Hadi değerlendirelim.
            </Text>
          </View>

          {morningEntry && (
            <View style={styles.morningReviewContainer}>
              <Text style={styles.morningReviewTitle}>Sabah Notların:</Text>
              <View style={styles.morningReviewCard}>
                <Text style={styles.morningReviewLabel}>Hissettiğin:</Text>
                <Text style={styles.morningReviewText}>
                  {morningEntry.feeling}
                </Text>
              </View>
              <View style={styles.morningReviewCard}>
                <Text style={styles.morningReviewLabel}>Önemli Görevin:</Text>
                <Text style={styles.morningReviewText}>
                  {morningEntry.importantTask}
                </Text>
              </View>
              {morningEntry.note && (
                <View style={styles.morningReviewCard}>
                  <Text style={styles.morningReviewLabel}>Notun:</Text>
                  <Text style={styles.morningReviewText}>
                    {morningEntry.note}
                  </Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.formContainer}>
            <View style={styles.questionContainer}>
              <Text style={styles.questionLabel}>
                1. Günün yansıması
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Bugün nasıl bir gündü? Ne öğrendin?"
                placeholderTextColor="#9ca3af"
                value={reflection}
                onChangeText={setReflection}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.questionContainer}>
              <Text style={styles.questionLabel}>
                2. Başardıkların (Opsiyonel)
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Bugün neleri başardın?"
                placeholderTextColor="#9ca3af"
                value={achievements}
                onChangeText={setAchievements}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.questionContainer}>
              <Text style={styles.questionLabel}>
                3. Şükürlerin (Opsiyonel)
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Bugün için şükrettiğin şeyler..."
                placeholderTextColor="#9ca3af"
                value={gratitude}
                onChangeText={setGratitude}
                multiline
                numberOfLines={3}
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
    color: '#cbd5e1',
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
    color: '#cbd5e1',
    textAlign: 'center',
  },
  morningReviewContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  morningReviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 15,
  },
  morningReviewCard: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  morningReviewLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
    marginBottom: 5,
  },
  morningReviewText: {
    fontSize: 15,
    color: '#4b5563',
  },
  formContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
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

