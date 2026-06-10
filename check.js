const fs = require('fs');
const path = require('path');
const lucide = require('lucide-react');
const validKeys = Object.keys(lucide);

const walkSync = function(dir, filelist) {
  const files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory() && file !== 'node_modules' && file !== '.next' && file !== '.git') {
      filelist = walkSync(fullPath, filelist);
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        filelist.push(fullPath);
      }
    }
  });
  return filelist;
};

const files = walkSync('.');
let invalidFound = false;

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  // Handle multi-line imports
  const importRegex = /import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"]/g;
  let match;
  while ((match = importRegex.exec(content)) !== null) {
    const imports = match[1]
      .split(',')
      .map(i => i.split(' as ')[0].trim())
      .filter(i => i);
      
    const invalid = imports.filter(i => !validKeys.includes(i));
    if (invalid.length > 0) {
      console.log('Invalid imports in ' + file + ': ' + invalid.join(', '));
      invalidFound = true;
    }
  }
});

if (!invalidFound) {
  console.log('No invalid lucide-react imports found.');
}
