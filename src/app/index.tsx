import { useCallback, useRef, useState, type ComponentRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { AppButton } from '@/components/app-button';
import {
  NoteFormFields,
  type NoteFormErrors,
  type NoteFormValues,
} from '@/components/note-form-fields';
import { ScreenHeader } from '@/components/screen-header';
import { useToast } from '@/components/toast';
import { useDatabase } from '@/db/database';
import { countNotes, insertNote } from '@/db/notes';
import { colors, radius } from '@/theme/colors';
import { hasErrors, validateNoteForm } from '@/utils/validate-note';

const EMPTY_VALUES: NoteFormValues = {
  studentName: '',
  courseName: '',
  noteTitle: '',
  noteDescription: '',
};

export default function HomeScreen() {
  const db = useDatabase();
  const { showToast } = useToast();
  const [values, setValues] = useState<NoteFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<NoteFormErrors>({});
  const [saving, setSaving] = useState(false);
  const [noteCount, setNoteCount] = useState(0);
  const descriptionRef = useRef<ComponentRef<typeof TextInput>>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      countNotes(db)
        .then((count) => {
          if (active) setNoteCount(count);
        })
        .catch((error) => console.error('Failed to count notes', error));
      return () => {
        active = false;
      };
    }, [db]),
  );

  const handleChange = (field: keyof NoteFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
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
      await insertNote(db, {
        studentName: values.studentName.trim(),
        courseName: values.courseName.trim(),
        noteTitle: values.noteTitle.trim(),
        noteDescription: values.noteDescription.trim(),
      });
      showToast('Note saved successfully.');
      setValues((current) => ({
        ...current,
        noteTitle: '',
        noteDescription: '',
      }));
      setErrors({});
      router.push({ pathname: '/saved', params: { saved: '1' } });
    } catch (error) {
      console.error('Failed to save note', error);
      showToast('Could not save the note. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="IOU Student Notes" subtitle="International Open University" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.introCard}>
            <Text style={styles.introTitle}>Create New Course Note</Text>
            <Text style={styles.introSubtitle}>
              Enter your academic details and course notes below.
            </Text>
          </View>

          <NoteFormFields
            values={values}
            errors={errors}
            onChange={handleChange}
            descriptionRef={descriptionRef}
          />

          <AppButton
            label="SAVE NOTE"
            onPress={handleSave}
            loading={saving}
            style={styles.saveButton}
          />
          <AppButton
            label={`View All Saved Notes (${noteCount})`}
            onPress={() => router.push('/saved')}
            variant="outline"
          />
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
  introCard: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primarySoftBorder,
    borderRadius: radius.lg,
    padding: 16,
    marginBottom: 20,
  },
  introTitle: {
    color: colors.primaryDark,
    fontSize: 18,
    fontWeight: '800',
  },
  introSubtitle: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  saveButton: {
    marginTop: 8,
    marginBottom: 12,
  },
});
