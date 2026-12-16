/* Local source-layout check only; this DOES NOT run the app or prove features work. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const task = require(path.join(root, 'package.json')).name;
const required = task === 'plai-th02-course-api'
  ? ['App.js', 'index.js', 'app.json', 'README.md', 'src/api/coursesApi.js', 'src/components/CourseCard.js', 'src/theme.js']
  : ['App.js', 'index.js', 'app.json', 'README.md', 'src/db/tasksDb.js', 'src/components/TaskRow.js', 'src/theme.js'];
let missing = 0;
for (const rel of required) {
  const ok = fs.existsSync(path.join(root, rel));
  console.log(`${ok ? 'PASS' : 'MISSING'}: ${rel}`);
  if (!ok) missing++;
}
console.log('SOURCE CHECK ONLY - no application runtime tested');
process.exitCode = missing ? 1 : 0;
