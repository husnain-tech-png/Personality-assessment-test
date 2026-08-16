const STORAGE_PREFIX = 'persona_';
const STORAGE_VERSION = '1.0';

export function saveProgress(data) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}progress`, JSON.stringify(data));
  } catch (e) {
    console.error(e);
  }
}

export function loadProgress() {
  try {
    const data = localStorage.getItem(`${STORAGE_PREFIX}progress`);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

export function clearProgress() {
  localStorage.removeItem(`${STORAGE_PREFIX}progress`);
}

export function saveResults(data) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}results`, JSON.stringify(data));
  } catch (e) {
    console.error(e);
  }
}

export function loadResults() {
  try {
    const data = localStorage.getItem(`${STORAGE_PREFIX}results`);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
}

export function clearResults() {
  localStorage.removeItem(`${STORAGE_PREFIX}results`);
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}theme`, theme);
  } catch (e) {
    console.error(e);
  }
}

export function loadTheme() {
  try {
    return localStorage.getItem(`${STORAGE_PREFIX}theme`);
  } catch (e) {
    return null;
  }
}

export function clearAll() {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith(STORAGE_PREFIX)) {
      localStorage.removeItem(key);
    }
  }
}
