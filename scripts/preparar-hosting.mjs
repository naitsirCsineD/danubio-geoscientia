import { copyFile, lstat, mkdir, readFile, readdir, realpath } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const output = join(root, 'dist');
const files = new Set([
  'index.html',
  '404.html',
  'css/styles.css',
  'js/main.js',
  'data/company.json',
  'data/services.json',
  'data/team.json',
  'assets/andes.svg'
]);

function relativePath(base, path) {
  return relative(base, path).split(sep).join('/');
}

async function publicSource(path, optional = false) {
  const source = join(root, path);
  let actual;
  try {
    actual = await realpath(source);
  } catch (error) {
    if (optional && error.code === 'ENOENT') return null;
    throw error;
  }
  if (relativePath(root, actual) !== path || !(await lstat(source)).isFile()) {
    throw new Error('Invalid public source: ' + path);
  }
  return source;
}

const team = JSON.parse(await readFile(await publicSource('data/team.json'), 'utf8'));
for (const profile of team.profiles) {
  for (const page of Object.values(profile.page || {})) {
    if (!/^equipo\/[a-z0-9-]+(?:\.en)?\.html$/.test(page)) {
      throw new Error('Invalid public profile page: ' + page);
    }
    files.add(page);
  }

  const photo = profile.photo;
  if (photo) {
    if (!/^assets\/team\/[a-z0-9-]+\.(?:avif|jpe?g|png|webp)$/.test(photo)) {
      throw new Error('Invalid public profile photo: ' + photo);
    }
    if (await publicSource(photo, true)) files.add(photo);
  }
}

const sources = new Map();
const directories = new Set();
for (const path of files) {
  sources.set(path, await publicSource(path));
  for (let directory = dirname(path); directory !== '.'; directory = dirname(directory)) {
    directories.add(directory.split(sep).join('/'));
  }
}

await mkdir(output, { recursive: true });
if (!(await lstat(output)).isDirectory() || relativePath(root, await realpath(output)) !== 'dist') {
  throw new Error('Expected dist to be a directory inside the website checkout.');
}

for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  const path = relativePath(output, join(entry.parentPath, entry.name));
  const expected = entry.isDirectory() ? directories.has(path) : entry.isFile() && files.has(path);
  if (!expected) throw new Error('Unlisted content in dist: ' + path);
}

for (const [path, source] of sources) {
  const target = join(output, path);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}

console.log('Prepared dist/ with ' + files.size + ' public files.');
