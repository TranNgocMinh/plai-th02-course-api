import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator, FlatList, Platform, Pressable, StatusBar, StyleSheet,
  Text, TextInput, View,
} from 'react-native';
import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';
import { colors } from './src/theme';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const controllerRef = useRef(null);

  const loadCourses = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    setError('');
    try {
      const next = await fetchCourses(controller.signal);
      if (!controller.signal.aborted) setCourses(next);
    } catch (caught) {
      if (!controller.signal.aborted) {
        setError('Không tải được danh sách. Kiểm tra Internet rồi thử lại.');
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
    return () => { if (controllerRef.current) controllerRef.current.abort(); };
  }, [loadCourses]);

  const visible = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return courses.filter((item) =>
      item.title.toLocaleLowerCase().includes(term) ||
      item.description.toLocaleLowerCase().includes(term));
  }, [courses, query]);

  const retry = () => loadCourses();

  return (
    <View style={styles.page}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
      <Text style={styles.eyebrow}>PLAI / TH02 / REST API</Text>
      <Text style={styles.heading}>Danh sách học liệu mẫu</Text>
      <Text style={styles.description}>
        Dữ liệu giả lập từ JSONPlaceholder, minh họa tải API, tìm kiếm và xử lý lỗi.
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Tìm theo tiêu đề hoặc mô tả..."
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        accessibilityLabel="Tìm kiếm học liệu"
      />
      <View style={styles.toolbar}>
        <Text style={styles.counter}>{visible.length} / {courses.length} mục</Text>
        <Pressable style={styles.button} onPress={retry} disabled={loading}
          accessibilityRole="button" accessibilityLabel="Tải lại dữ liệu REST API">
          <Text style={styles.buttonText}>Tải lại</Text>
        </Pressable>
      </View>
      {loading && (
        <View style={styles.message}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={styles.helper}>Đang tải dữ liệu...</Text>
        </View>
      )}
      {error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CourseCard course={item} />}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={!loading ? (
          <Text style={styles.helper}>
            {error ? 'Không có dữ liệu mới. Nhấn Tải lại.' : 'Không tìm thấy học liệu phù hợp.'}
          </Text>
        ) : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 26) + 12 : 56,
    paddingHorizontal: 18, backgroundColor: colors.bg },
  eyebrow: { fontSize: 11, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  heading: { fontSize: 23, fontWeight: '800', color: colors.ink, marginTop: 8 },
  description: { fontSize: 13, lineHeight: 19, color: colors.muted, marginTop: 6, marginBottom: 18 },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 12, padding: 13, fontSize: 15, color: colors.ink },
  toolbar: { marginVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  counter: { color: colors.muted, fontWeight: '600' },
  button: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, backgroundColor: colors.primary },
  buttonText: { color: '#fff', fontWeight: '700' },
  message: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 12 },
  helper: { color: colors.muted, lineHeight: 20 },
  error: { color: colors.warningText, backgroundColor: colors.warningBg, padding: 12,
    borderRadius: 10, marginBottom: 12 },
  list: { flexGrow: 1, paddingBottom: 28 },
});
