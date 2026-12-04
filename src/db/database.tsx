import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import * as SQLite from 'expo-sqlite';
import * as SplashScreen from 'expo-splash-screen';

import { AppSplash } from '@/components/app-splash';
import { DatabaseError } from '@/components/database-error';

const DATABASE_NAME = 'iou_notes.db';
const DATABASE_VERSION = 1;
const MINIMUM_SPLASH_MS = 2000;

const DatabaseContext = createContext<SQLite.SQLiteDatabase | null>(null);

async function migrateDbIfNeeded(db: SQLite.SQLiteDatabase): Promise<void> {
  const result = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let currentVersion = result?.user_version ?? 0;

  if (currentVersion >= DATABASE_VERSION) {
    return;
  }

  if (currentVersion === 0) {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_name TEXT NOT NULL,
        course_name TEXT NOT NULL,
        note_title TEXT NOT NULL,
        note_description TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_notes_updated_at ON notes (updated_at DESC);
    `);
    currentVersion = 1;
  }

  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    SplashScreen.hide();

    (async () => {
      try {
        const [database] = await Promise.all([
          (async () => {
            const opened = await SQLite.openDatabaseAsync(DATABASE_NAME);
            await migrateDbIfNeeded(opened);
            return opened;
          })(),
          new Promise<void>((resolve) => setTimeout(resolve, MINIMUM_SPLASH_MS)),
        ]);
        if (active) {
          setDb(database);
        }
      } catch (openError) {
        console.error('Failed to open the notes database', openError);
        if (active) {
          setError(
            openError instanceof Error ? openError.message : 'Unknown database error.',
          );
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <DatabaseError message={error} />;
  }

  if (!db) {
    return <AppSplash />;
  }

  return <DatabaseContext.Provider value={db}>{children}</DatabaseContext.Provider>;
}

export function useDatabase(): SQLite.SQLiteDatabase {
  const db = useContext(DatabaseContext);
  if (!db) {
    throw new Error('useDatabase must be used inside DatabaseProvider');
  }
  return db;
}
