import AsyncStorage from '@react-native-async-storage/async-storage';
import { format } from 'date-fns';

const STORAGE_KEYS = {
  MORNING_ENTRIES: '@gunluk_koc:morning_entries',
  EVENING_ENTRIES: '@gunluk_koc:evening_entries',
};

// Sabah kaydı kaydet
export const saveMorningEntry = async (entry) => {
  try {
    const dateKey = format(new Date(), 'yyyy-MM-dd');
    const existingEntries = await getMorningEntries();
    
    const updatedEntries = {
      ...existingEntries,
      [dateKey]: {
        ...entry,
        date: dateKey,
        timestamp: new Date().toISOString(),
      },
    };
    
    await AsyncStorage.setItem(
      STORAGE_KEYS.MORNING_ENTRIES,
      JSON.stringify(updatedEntries)
    );
    
    return true;
  } catch (error) {
    console.error('Sabah kaydı kaydedilirken hata:', error);
    return false;
  }
};

// Sabah kayıtlarını getir
export const getMorningEntries = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.MORNING_ENTRIES);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Sabah kayıtları getirilirken hata:', error);
    return {};
  }
};

// Belirli bir tarihin sabah kaydını getir
export const getMorningEntry = async (date) => {
  try {
    const entries = await getMorningEntries();
    return entries[date] || null;
  } catch (error) {
    console.error('Sabah kaydı getirilirken hata:', error);
    return null;
  }
};

// Akşam kaydı kaydet
export const saveEveningEntry = async (entry) => {
  try {
    const dateKey = format(new Date(), 'yyyy-MM-dd');
    const existingEntries = await getEveningEntries();
    
    const updatedEntries = {
      ...existingEntries,
      [dateKey]: {
        ...entry,
        date: dateKey,
        timestamp: new Date().toISOString(),
      },
    };
    
    await AsyncStorage.setItem(
      STORAGE_KEYS.EVENING_ENTRIES,
      JSON.stringify(updatedEntries)
    );
    
    return true;
  } catch (error) {
    console.error('Akşam kaydı kaydedilirken hata:', error);
    return false;
  }
};

// Akşam kayıtlarını getir
export const getEveningEntries = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.EVENING_ENTRIES);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Akşam kayıtları getirilirken hata:', error);
    return {};
  }
};

// Belirli bir tarihin akşam kaydını getir
export const getEveningEntry = async (date) => {
  try {
    const entries = await getEveningEntries();
    return entries[date] || null;
  } catch (error) {
    console.error('Akşam kaydı getirilirken hata:', error);
    return null;
  }
};

// Bugünün kaydını getir
export const getTodayEntry = async () => {
  const today = format(new Date(), 'yyyy-MM-dd');
  const morningEntry = await getMorningEntry(today);
  const eveningEntry = await getEveningEntry(today);
  
  return {
    date: today,
    morning: morningEntry,
    evening: eveningEntry,
  };
};

// Tüm kayıtları getir (sabah ve akşam birleştirilmiş)
export const getAllEntries = async () => {
  try {
    const morningEntries = await getMorningEntries();
    const eveningEntries = await getEveningEntries();
    
    const allDates = new Set([
      ...Object.keys(morningEntries),
      ...Object.keys(eveningEntries),
    ]);
    
    const combinedEntries = Array.from(allDates)
      .map((date) => ({
        date,
        morning: morningEntries[date] || null,
        evening: eveningEntries[date] || null,
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    
    return combinedEntries;
  } catch (error) {
    console.error('Tüm kayıtlar getirilirken hata:', error);
    return [];
  }
};

// Kayıt sil
export const deleteEntry = async (date) => {
  try {
    const morningEntries = await getMorningEntries();
    const eveningEntries = await getEveningEntries();
    
    delete morningEntries[date];
    delete eveningEntries[date];
    
    await AsyncStorage.setItem(
      STORAGE_KEYS.MORNING_ENTRIES,
      JSON.stringify(morningEntries)
    );
    await AsyncStorage.setItem(
      STORAGE_KEYS.EVENING_ENTRIES,
      JSON.stringify(eveningEntries)
    );
    
    return true;
  } catch (error) {
    console.error('Kayıt silinirken hata:', error);
    return false;
  }
};

