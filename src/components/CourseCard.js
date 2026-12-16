import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function CourseCard({ course }) {
  return (
    <View style={styles.card} accessible accessibilityLabel={`Mục ${course.id}: ${course.title}`}>
      <Text style={styles.id}>MÃ MỤC #{course.id}</Text>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.desc} numberOfLines={3}>{course.description}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 16, backgroundColor: colors.surface, borderColor: colors.border,
    borderWidth: 1, borderRadius: 14, marginBottom: 10 },
  id: { color: colors.primary, fontSize: 11, fontWeight: '800', marginBottom: 6 },
  title: { color: colors.ink, fontSize: 16, fontWeight: '700', marginBottom: 6 },
  desc: { color: colors.muted, fontSize: 13, lineHeight: 19 },
});
