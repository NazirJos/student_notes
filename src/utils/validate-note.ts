import type { NoteFormErrors, NoteFormValues } from '@/components/note-form-fields';

export function validateNoteForm(values: NoteFormValues): NoteFormErrors {
  const errors: NoteFormErrors = {};
  if (!values.studentName.trim()) {
    errors.studentName = 'Student name is required.';
  }
  if (!values.courseName.trim()) {
    errors.courseName = 'Course or subject name is required.';
  }
  if (!values.noteTitle.trim()) {
    errors.noteTitle = 'Note title is required.';
  }
  if (!values.noteDescription.trim()) {
    errors.noteDescription = 'Note description is required.';
  }
  return errors;
}

export function hasErrors(errors: NoteFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
