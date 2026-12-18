import { Directory, File, Paths } from 'expo-file-system';

export const ROOT_DIR = new Directory(Paths.document, 'FileManager');

export function resolveDirectory(relPath) {
  if (!relPath) return ROOT_DIR;
  const parts = String(relPath).split('/').filter(Boolean);
  return parts.length > 0 ? new Directory(ROOT_DIR, ...parts) : ROOT_DIR;
}

export function resolveFile(relPath) {
  const parts = String(relPath).split('/').filter(Boolean);
  return new File(ROOT_DIR, ...parts);
}

export function ensureRootReady() {
  if (!ROOT_DIR.exists) {
    ROOT_DIR.create({ intermediates: true });
    const docsDir = new Directory(ROOT_DIR, 'Документи');
    docsDir.create({ intermediates: true });
    const notesDir = new Directory(ROOT_DIR, 'Лабораторні');
    notesDir.create({ intermediates: true });

    const welcomeFile = new File(ROOT_DIR, 'welcome.txt');
    welcomeFile.create();
    welcomeFile.write(
      'Вітаємо у Файловому менеджері (Лабораторна робота №5).\n' +
        'Ви можете редагувати цей файл, створювати нові папки та текстові файли .txt.'
    );

    const labNote = new File(docsDir, 'notes.txt');
    labNote.create();
    labNote.write('Студент: Білоіваненко Костянтин Юрійович\nГрупа: КН-24-3');
  }
}

export function formatBytes(bytes) {
  if (!bytes || bytes < 0) return '0 Б';
  const units = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value = value / 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(unitIndex === 0 ? 0 : 2)} ${units[unitIndex]}`;
}

export function formatDate(timestamp) {
  if (!timestamp) return 'Невідомо';
  const ms = timestamp < 1e12 ? timestamp * 1000 : timestamp;
  const date = new Date(ms);
  return date.toLocaleString('uk-UA');
}

export function getFileTypeLabel(name, isDirectory) {
  if (isDirectory) return 'Папка (директорія)';
  const parts = name.split('.');
  if (parts.length < 2) return 'Файл без розширення';
  const ext = parts[parts.length - 1].toLowerCase();
  if (ext === 'txt') return 'Текстовий файл (.txt)';
  if (ext === 'json') return 'JSON файл (.json)';
  if (ext === 'md') return 'Markdown (.md)';
  return `Файл .${ext}`;
}
