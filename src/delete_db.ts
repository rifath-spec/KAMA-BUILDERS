import fs from 'fs';
import path from 'path';

const DB_FILE_PATH = path.join(process.cwd(), 'db_store.json');
console.log('Checking for db_store.json at:', DB_FILE_PATH);

if (fs.existsSync(DB_FILE_PATH)) {
  console.log('Found stale db_store.json. Deleting it to force a clean re-seed with KAMA BUILDERS (PVT) LTD.');
  fs.unlinkSync(DB_FILE_PATH);
  console.log('Deleted successfully.');
} else {
  console.log('No db_store.json found in the root directory.');
}
