import { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { AppButton } from '@/components/app-button';
import {
  NoteFormFields,
  type NoteFormErrors,
  type NoteFormValues,
} from '@/components/note-form-fields';
import { ScreenHeader } from '@/components/screen-header';
import { useToast } from '@/components/toast';
import { useDatabase } from '@/db/database';
import { deleteNote, getNoteById, updateNote } from '@/db/notes';
import { colors } from '@/theme/colors';
import { hasErrors, validateNoteForm } from '@/utils/validate-note';

const EMPTY_VALUES: NoteFormValues = {
  studentName: '',
  courseName: '',
  noteTitle: '',
  noteDescription: '',
};

export default function EditNoteScreen() {
  const db = useDatabase();
  const { showToast } = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const noteId = Number(id);
  const [values, setValues] = useState<NoteFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<NoteFormErrors>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const note = await getNoteById(db, noteId);
      if (!active) return;
      if (!note) {
        setNotFound(true);
        return;
      }
      setValues({
        studentName: note.student_name,
        courseName: note.course_name,
        noteTitle: note.note_title,
        noteDescription: note.note_description,
      });
    })()
      .catch((error) => {
        console.error('Failed to load note', error);
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [db, noteId]);

  const handleChange = (field: keyof NoteFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/saved');
    }
  };

  const handleSave = async () => {
    const nextErrors = validateNoteForm(values);
    if (hasErrors(nextErrors)) {
      setErrors(nextErrors);
      return;
    }
    if (saving) return;

    setSaving(true);
    try {
      await updateNote(db, noteId, {
        studentName: values.studentName.trim(),
        courseName: values.courseName.trim(),
        noteTitle: values.noteTitle.trim(),
        noteDescription: values.noteDescription.trim(),
      });
      showToast('Note updated successfully.');
      goBack();
    } catch (error) {
      console.error('Failed to update note', error);
      showToast('Could not update the note. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (deleting) return;
    Alert.alert(
      'Delete note',
      'Are you sure you want to delete this note? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              await deleteNote(db, noteId);
              showToast('Note deleted.');
              goBack();
            } catch (error) {
              console.error('Failed to delete note', error);
              showToast('Could not delete the note. Please try again.');
            } finally {
              setDeleting(false);
            }
          },
        },
      ],
    );
  };

  if (notFound) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Edit Course Note" subtitle="Update or delete this note" showBack />
        <View style={styles.centered}>
          <Text style={styles.notFoundTitle}>Note not found</Text>
          <Text style={styles.notFoundText}>This note may have already been deleted.</Text>
          <AppButton
            label="Back to Saved Notes"
            onPress={() => router.replace('/saved')}
            style={styles.notFoundButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Edit Course Note" subtitle="Update or delete this note" showBack />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {loading ? (
            <Text style={styles.loadingText}>Loading note...</Text>
          ) : (
            <>
              <NoteFormFields values={values} errors={errors} onChange={handleChange} />
              <AppButton
                label="SAVE CHANGES"
                onPress={handleSave}
                loading={saving}
                style={styles.saveButton}
              />
              <AppButton
                label="DELETE NOTE"
                onPress={handleDelete}
                variant="danger"
                loading={deleting}
              />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  saveButton: {
    marginTop: 8,
    marginBottom: 12,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  notFoundText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  notFoundButton: {
    marginTop: 20,
    alignSelf: 'stretch',
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 32,
  },
});
