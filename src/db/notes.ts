import type { SQLiteDatabase } from 'expo-sqlite';

export type Note = {
  id: number;
  student_name: string;
  course_name: string;
  note_title: string;
  note_description: string;
  created_at: number;
  updated_at: number;
};

export type NoteInput = {
  studentName: string;
  courseName: string;
  noteTitle: string;
  noteDescription: string;
};

export async function insertNote(db: SQLiteDatabase, input: NoteInput): Promise<number> {
  const now = Date.now();
  const result = await db.runAsync(
    `INSERT INTO notes (student_name, course_name, note_title, note_description, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    input.studentName,
    input.courseName,
    input.noteTitle,
    input.noteDescription,
    now,
    now,
  );
  return result.lastInsertRowId;
}

export async function updateNote(
  db: SQLiteDatabase,
  id: number,
  input: NoteInput,
): Promise<void> {
  await db.runAsync(
    `UPDATE notes
     SET student_name = ?, course_name = ?, note_title = ?, note_description = ?, updated_at = ?
     WHERE id = ?`,
    input.studentName,
    input.courseName,
    input.noteTitle,
    input.noteDescription,
    Date.now(),
    id,
  );
}

export async function deleteNote(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM notes WHERE id = ?', id);
}

export async function getAllNotes(db: SQLiteDatabase): Promise<Note[]> {
  return db.getAllAsync<Note>('SELECT * FROM notes ORDER BY updated_at DESC, id DESC');
}

export async function getNoteById(db: SQLiteDatabase, id: number): Promise<Note | null> {
  return db.getFirstAsync<Note>('SELECT * FROM notes WHERE id = ?', id);
}

export async function getLatestNote(db: SQLiteDatabase): Promise<Note | null> {
  return db.getFirstAsync<Note>(
    'SELECT * FROM notes ORDER BY updated_at DESC, id DESC LIMIT 1',
  );
}

export async function countNotes(db: SQLiteDatabase): Promise<number> {
  const row = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) AS count FROM notes',
  );
  return row?.count ?? 0;
}
