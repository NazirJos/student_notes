import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Note } from '@/db/notes';
import { colors, radius } from '@/theme/colors';
import { formatRelativeTime, getCourseCode, truncate } from '@/utils/format';

type NoteListItemProps = {
  note: Note;
  index: number;
  onPress: () => void;
};

export function NoteListItem({ note, index, onPress }: NoteListItemProps) {
  const isNewest = index === 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Edit note ${note.note_title}`}
      style={({ pressed }) => [styles.card, pressed ? styles.pressed : null]}
    >
      <View style={styles.titleRow}>
        <View style={[styles.tag, isNewest ? styles.tagGold : styles.tagBlue]}>
          <Text style={[styles.tagText, isNewest ? styles.tagTextGold : styles.tagTextBlue]}>
            {getCourseCode(note.course_name)}
          </Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {note.note_title}
        </Text>
        <Text style={styles.chevron}>›</Text>
      </View>
      <Text style={styles.meta} numberOfLines={1}>
        {note.student_name} • {formatRelativeTime(note.updated_at)}
      </Text>
      <Text style={styles.preview} numberOfLines={1}>
        {truncate(note.note_description, 84)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 14,
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.9,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tag: {
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagGold: {
    backgroundColor: colors.gold,
  },
  tagBlue: {
    backgroundColor: colors.primarySoft,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '800',
  },
  tagTextGold: {
    color: colors.white,
  },
  tagTextBlue: {
    color: colors.primary,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  chevron: {
    color: colors.chevron,
    fontSize: 22,
    lineHeight: 24,
  },
  meta: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 6,
  },
  preview: {
    color: colors.text,
    fontSize: 14,
    marginTop: 6,
  },
});
