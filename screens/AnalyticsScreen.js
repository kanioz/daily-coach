import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { format, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { getAllEntries } from '../services/storageService';

export default function AnalyticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('daily');
  const [entries, setEntries] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    const allEntries = await getAllEntries();
    setEntries(allEntries);
    calculateStats(allEntries);
  };

  const calculateStats = (allEntries) => {
    if (allEntries.length === 0) {
      setStats(null);
      return;
    }

    const now = new Date();
    let filteredEntries = [];

    switch (selectedPeriod) {
      case 'daily':
        const today = format(now, 'yyyy-MM-dd');
        filteredEntries = allEntries.filter((e) => e.date === today);
        break;
      case 'monthly':
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);
        filteredEntries = allEntries.filter((e) => {
          const entryDate = new Date(e.date);
          return entryDate >= monthStart && entryDate <= monthEnd;
        });
        break;
      case 'yearly':
        const yearStart = startOfYear(now);
        const yearEnd = endOfYear(now);
        filteredEntries = allEntries.filter((e) => {
          const entryDate = new Date(e.date);
          return entryDate >= yearStart && entryDate <= yearEnd;
        });
        break;
      case 'all':
        filteredEntries = allEntries;
        break;
      default:
        filteredEntries = allEntries;
    }

    const totalEntries = filteredEntries.length;
    const morningEntries = filteredEntries.filter((e) => e.morning).length;
    const eveningEntries = filteredEntries.filter((e) => e.evening).length;
    const completeEntries = filteredEntries.filter(
      (e) => e.morning && e.evening
    ).length;

    const completionRate =
      totalEntries > 0 ? (completeEntries / totalEntries) * 100 : 0;

    setStats({
      totalEntries,
      morningEntries,
      eveningEntries,
      completeEntries,
      completionRate: completionRate.toFixed(1),
    });
  };

  const getPeriodLabel = () => {
    switch (selectedPeriod) {
      case 'daily':
        return 'Günlük';
      case 'monthly':
        return 'Aylık';
      case 'yearly':
        return 'Yıllık';
      case 'all':
        return 'Tüm Zamanlar';
      default:
        return 'Günlük';
    }
  };

  return (
    <LinearGradient
      colors={['#0f172a', '#1e293b', '#334155']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Analizler 📊</Text>
          <Text style={styles.subtitle}>
            Gelişimini takip et ve istatistiklerini gör
          </Text>
        </View>

        <View style={styles.periodSelector}>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'daily' && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod('daily')}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === 'daily' && styles.periodButtonTextActive,
              ]}
            >
              Günlük
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'monthly' && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod('monthly')}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === 'monthly' && styles.periodButtonTextActive,
              ]}
            >
              Aylık
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'yearly' && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod('yearly')}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === 'yearly' && styles.periodButtonTextActive,
              ]}
            >
              Yıllık
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'all' && styles.periodButtonActive,
            ]}
            onPress={() => setSelectedPeriod('all')}
          >
            <Text
              style={[
                styles.periodButtonText,
                selectedPeriod === 'all' && styles.periodButtonTextActive,
              ]}
            >
              Tümü
            </Text>
          </TouchableOpacity>
        </View>

        {stats ? (
          <View style={styles.statsContainer}>
            <Text style={styles.periodLabel}>{getPeriodLabel()} Analiz</Text>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalEntries}</Text>
              <Text style={styles.statLabel}>Toplam Kayıt</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={[styles.statCard, styles.statCardHalf]}>
                <Text style={styles.statValue}>{stats.morningEntries}</Text>
                <Text style={styles.statLabel}>Sabah Kaydı</Text>
              </View>
              <View style={[styles.statCard, styles.statCardHalf]}>
                <Text style={styles.statValue}>{stats.eveningEntries}</Text>
                <Text style={styles.statLabel}>Akşam Kaydı</Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={[styles.statCard, styles.statCardHalf]}>
                <Text style={styles.statValue}>{stats.completeEntries}</Text>
                <Text style={styles.statLabel}>Tamamlanan</Text>
              </View>
              <View style={[styles.statCard, styles.statCardHalf]}>
                <Text style={styles.statValue}>{stats.completionRate}%</Text>
                <Text style={styles.statLabel}>Tamamlanma Oranı</Text>
              </View>
            </View>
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
  periodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: '#6366f1',
  },
  periodButtonText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
  },
  periodButtonTextActive: {
    color: '#ffffff',
  },
  statsContainer: {
    marginTop: 10,
  },
  periodLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statCard: {
    backgroundColor: '#1e293b',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statCardHalf: {
    flex: 0.48,
    marginBottom: 0,
  },
  statValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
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
    color: '#94a3b8',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

