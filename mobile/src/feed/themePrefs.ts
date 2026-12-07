import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Theme } from '../cards/schema';
import { parseSelection } from './themes';

const KEY = 'ingenyx.themes';

export async function loadThemes(): Promise<Theme[]> {
  try {
    return parseSelection(await AsyncStorage.getItem(KEY));
  } catch {
    return parseSelection(null);
  }
}

export async function saveThemes(themes: Theme[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(themes));
  } catch {
    // Pas grave : la sélection sera simplement redemandée au prochain lancement.
  }
}
