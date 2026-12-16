// Free mock REST API: returns posts, mapped to demonstration course entries.
// No key, no backend, no student information is transferred.
export const COURSE_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=24';

export async function fetchCourses(signal) {
  const response = await fetch(COURSE_URL, { signal });
  if (!response.ok) {
    throw new Error(`REST API HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error('Dữ liệu API không phải danh sách.');
  }
  return payload
    .filter((entry) => Number.isInteger(entry.id) && typeof entry.title === 'string')
    .map((entry) => ({
      id: entry.id,
      title: entry.title.trim(),
      description: typeof entry.body === 'string' ? entry.body.trim() : '',
    }));
}
