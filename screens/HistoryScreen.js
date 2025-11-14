import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { getAllEntries, deleteEntry } from '../services/storageService';
import { Ionicons } from '@expo/vector-icons';

export default function HistoryScreen() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    const allEntries = await getAllEntries();
    setEntries(allEntries);
  };

  const handleDelete = (date) => {
    Alert.alert(
      'Kayıt Sil',
      'Bu kaydı silmek istediğinize emin misiniz?',
      [
        {
          text: 'İptal',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            const success = await deleteEntry(date);
            if (success) {
              loadEntries();
              Alert.alert('Başarılı', 'Kayıt silindi.');
            } else {
              Alert.alert('Hata', 'Kayıt silinirken bir hata oluştu.');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString) => {
    try {
      return format(parseISO(dateString), 'dd MMMM yyyy', { locale: tr });
    } catch {
      return dateString;
    }
  };

  return (
    <LinearGradient
      colors={['#1e1b4b', '#312e81', '#4338ca']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Geçmiş Kayıtlar 📅</Text>
          <Text style={styles.subtitle}>
            Tüm kayıtlarını görüntüle ve yönet
          </Text>
        </View>

        {entries.length > 0 ? (
          <View style={styles.entriesContainer}>
            {entries.map((entry) => (
              <View key={entry.date} style={styles.entryCard}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryDate}>
                    {formatDate(entry.date)}
                  </Text>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(entry.date)}
                  >
                    <Ionicons name="trash-outline" size={20} color="#ef4444" />
                  </TouchableOpacity>
                </View>

                {entry.morning && (
                  <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                      <Ionicons name="sunny" size={20} color="#f59e0b" />
                      <Text style={styles.sectionTitle}>Sabah</Text>
                    </View>
                    <View style={styles.sectionContent}>
                      <Text style={styles.sectionLabel}>Hissettiğin:</Text>
                      <Text style={styles.sectionText}>
                        {entry.morning.feeling}
                      </Text>
                    </View>
                    <View style={styles.sectionContent}>
                      <Text style={styles.sectionLabel}>Önemli Görevin:</Text>
                      <Text style={styles.sectionText}>
                        {entry.morning.importantTask}
                      </Text>
                    </View>
                    {entry.morning.note && (
                      <View style={styles.sectionContent}>
                        <Text style={styles.sectionLabel}>Notun:</Text>
                        <Text style={styles.sectionText}>
                          {entry.morning.note}
                        </Text>
                      </View>
                    )}
                  </View>
                )}

                {entry.evening && (
                  <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                      <Ionicons name="moon" size={20} color="#6366f1" />
                      <Text style={styles.sectionTitle}>Akşam</Text>
                    </View>
                    {entry.evening.reflection && (
                      <View style={styles.sectionContent}>
                        <Text style={styles.sectionLabel}>Yansıma:</Text>
                        <Text style={styles.sectionText}>
                          {entry.evening.reflection}
                        </Text>
                      </View>
                    )}
                    {entry.evening.achievements && (
                      <View style={styles.sectionContent}>
                        <Text style={styles.sectionLabel}>Başardıkların:</Text>
                        <Text style={styles.sectionText}>
                          {entry.evening.achievements}
                        </Text>
                      </View>
                    )}
                    {entry.evening.gratitude && (
                      <View style={styles.sectionContent}>
                        <Text style={styles.sectionLabel}>Şükürlerin:</Text>
                        <Text style={styles.sectionText}>
                          {entry.evening.gratitude}
                        </Text>
                      </View>
                    )}
                  </View>
                )}

                {!entry.morning && !entry.evening && (
                  <Text style={styles.emptyEntryText}>
                    Bu tarih için kayıt bulunamadı.
                  </Text>
                )}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>📝</Text>
            <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
            <Text style={styles.emptySubtitle}>
              Sabah ve akşam kayıtlarınızı oluşturdukça burada görünecek.
            </Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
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
  entriesContainer: {
    marginTop: 10,
  },
  entryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#e5e7eb',
  },
  entryDate: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  deleteButton: {
    padding: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  sectionContent: {
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
    marginBottom: 5,
  },
  sectionText: {
    fontSize: 15,
    color: '#4b5563',
    lineHeight: 22,
  },
  emptyEntryText: {
    fontSize: 14,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#cbd5e1',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

