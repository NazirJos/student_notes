import { useCallback, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';

import { AppButton } from '@/components/app-button';
import { NoteListItem } from '@/components/note-list-item';
import { ScreenHeader } from '@/components/screen-header';
import { SuccessBanner } from '@/components/success-banner';
import { useDatabase } from '@/db/database';
import { getAllNotes, type Note } from '@/db/notes';
import { colors, radius } from '@/theme/colors';
import { getSemesterLabel } from '@/utils/format';

export default function SavedNotesScreen() {
  const db = useDatabase();
  const { saved } = useLocalSearchParams<{ saved?: string }>();
  const [notes, setNotes] = useState<Note[]>([]);
  const [latest, setLatest] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(saved === '1');
  const hasFocusedRef = useRef(false);

  useFocusEffect(
    useCallback(() => {
      if (hasFocusedRef.current) {
        setShowSuccess(false);
      } else {
        hasFocusedRef.current = true;
      }

      let active = true;
      (async () => {
        try {
          const all = await getAllNotes(db);
          if (!active) return;
          setNotes(all);
          setLatest(all[0] ?? null);
        } catch (error) {
          console.error('Failed to load notes', error);
        } finally {
          if (active) setLoading(false);
        }
      })();
      return () => {
        active = false;
      };
    }, [db]),
  );

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Saved Course Notes" subtitle="IOU Student Portal" showBack />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {showSuccess ? <SuccessBanner message="Note saved successfully." /> : null}

        {latest ? (
          <View style={styles.latestCard}>
            <View style={styles.latestHeader}>
              <Text style={styles.latestHeaderText}>LATEST SAVED NOTE DETAILS</Text>
            </View>
            <View style={styles.latestBody}>
              <DetailRow label="Student:" value={latest.student_name} />
              <DetailRow
                label="Course:"
                value={latest.course_name}
                valueStyle={styles.courseValue}
              />
              <DetailRow label="Title:" value={latest.note_title} />
              <View style={styles.divider} />
              <Text style={styles.description}>{latest.note_description}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>All Saved Notes ({notes.length})</Text>
          <View style={styles.semesterChip}>
            <Text style={styles.semesterText}>{getSemesterLabel()}</Text>
          </View>
        </View>

        {loading ? (
          <Text style={styles.loadingText}>Loading notes...</Text>
        ) : notes.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No notes saved yet</Text>
            <Text style={styles.emptyText}>
              Create your first course note to see it listed here.
            </Text>
            <AppButton label="Create a Note" onPress={goHome} style={styles.emptyButton} />
          </View>
        ) : (
          notes.map((note, index) => (
            <NoteListItem
              key={note.id}
              note={note}
              index={index}
              onPress={() =>
                router.push({
                  pathname: '/edit/[id]',
                  params: { id: String(note.id) },
                })
              }
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

function DetailRow({
  label,
  value,
  valueStyle,
}: {
  label: string;
  value: string;
  valueStyle?: StyleProp<TextStyle>;
}) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={[styles.detailValue, valueStyle]} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  latestCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: 20,
  },
  latestHeader: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  latestHeaderText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  latestBody: {
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  detailLabel: {
    width: 84,
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
  detailValue: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  courseValue: {
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  description: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 23,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  listTitle: {
    color: colors.primaryDark,
    fontSize: 20,
    fontWeight: '800',
  },
  semesterChip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  semesterText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 24,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 20,
    alignItems: 'center',
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },
  emptyButton: {
    marginTop: 16,
    alignSelf: 'stretch',
  },
});
