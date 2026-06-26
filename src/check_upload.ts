import fs from 'fs';
import path from 'path';

function findImageFiles(dir: string, depth = 0, maxDepth = 4) {
  if (depth > maxDepth) return;
  try {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      let stat;
      try {
        stat = fs.statSync(fullPath);
      } catch {
        continue;
      }
      if (stat.isDirectory()) {
        if (file !== 'node_modules' && file !== 'dist' && file !== 'proc' && file !== 'sys' && file !== 'dev' && !file.startsWith('.')) {
          findImageFiles(fullPath, depth + 1, maxDepth);
        }
      } else {
        const lowerFile = file.toLowerCase();
        if (lowerFile.endsWith('.png') || lowerFile.endsWith('.jpg') || lowerFile.endsWith('.jpeg') || lowerFile.includes('input_file') || lowerFile.includes('kama') || lowerFile.includes('logo')) {
          console.log(`[FILE FOUND] ${fullPath} (${stat.size} bytes)`);
        }
      }
    }
  } catch (e: any) {
    // ignore permission errors
  }
}

console.log("Searching root directory / for images and input files:");
findImageFiles('/', 0, 3);
