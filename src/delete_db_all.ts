import fs from 'fs';
import path from 'path';

function findAndDeleteDbStore(dir: string) {
  try {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        if (file !== 'node_modules' && file !== '.git') {
          findAndDeleteDbStore(fullPath);
        }
      } else if (file === 'db_store.json') {
        console.log(`Found db_store.json at: ${fullPath}. Deleting...`);
        fs.unlinkSync(fullPath);
        console.log('Deleted.');
      }
    }
  } catch (e: any) {
    console.error('Error in scanning directory:', e.message);
  }
}

console.log('Scanning for db_store.json in process.cwd()...');
findAndDeleteDbStore(process.cwd());
