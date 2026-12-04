import type { ComponentRef, RefObject } from 'react';
import type { TextInput } from 'react-native';

import { FormField } from '@/components/form-field';

export type NoteFormValues = {
  studentName: string;
  courseName: string;
  noteTitle: string;
  noteDescription: string;
};

export type NoteFormErrors = Partial<Record<keyof NoteFormValues, string>>;

type NoteFormFieldsProps = {
  values: NoteFormValues;
  errors: NoteFormErrors;
  onChange: (field: keyof NoteFormValues, value: string) => void;
  descriptionRef?: RefObject<ComponentRef<typeof TextInput> | null>;
};

export function NoteFormFields({
  values,
  errors,
  onChange,
  descriptionRef,
}: NoteFormFieldsProps) {
  return (
    <>
      <FormField
        label="Student Name"
        value={values.studentName}
        onChangeText={(text) => onChange('studentName', text)}
        placeholder="e.g. Ahmad Musa Ibrahim"
        error={errors.studentName}
        autoCapitalize="words"
        returnKeyType="next"
      />
      <FormField
        label="Course / Subject Name"
        value={values.courseName}
        onChangeText={(text) => onChange('courseName', text)}
        placeholder="e.g. IT407 - Mobile Application Development"
        error={errors.courseName}
        autoCapitalize="words"
        returnKeyType="next"
      />
      <FormField
        label="Note Title"
        value={values.noteTitle}
        onChangeText={(text) => onChange('noteTitle', text)}
        placeholder="e.g. Activity Lifecycle & Intents"
        error={errors.noteTitle}
        autoCapitalize="sentences"
        returnKeyType="next"
        onSubmitEditing={() => descriptionRef?.current?.focus()}
      />
      <FormField
        ref={descriptionRef}
        label="Note Description"
        value={values.noteDescription}
        onChangeText={(text) => onChange('noteDescription', text)}
        placeholder="Write your note here..."
        error={errors.noteDescription}
        multiline
        numberOfLines={5}
        textAlignVertical="top"
      />
    </>
  );
}
