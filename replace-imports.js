const fs = require('fs');
const path = require('path');

function replaceImportsInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Заменяем относительные импорты на алиасы
    const replacements = [
      { from: /from '\.\.\/\.\.\/\.\.\/shared/g, to: "from '@/shared" },
      { from: /from '\.\.\/\.\.\/\.\.\/entities/g, to: "from '@/entities" },
      { from: /from '\.\.\/\.\.\/\.\.\/app/g, to: "from '@/app" },
      { from: /from '\.\.\/\.\.\/\.\.\/pages/g, to: "from '@/pages" },
      { from: /from '\.\.\/\.\.\/\.\.\/widgets/g, to: "from '@/widgets" },
      { from: /from '\.\.\/\.\.\/\.\.\/features/g, to: "from '@/features" },
      { from: /from '\.\.\/\.\.\/shared/g, to: "from '@/shared" },
      { from: /from '\.\.\/\.\.\/entities/g, to: "from '@/entities" },
      { from: /from '\.\.\/\.\.\/app/g, to: "from '@/app" },
      { from: /from '\.\.\/\.\.\/pages/g, to: "from '@/pages" },
      { from: /from '\.\.\/\.\.\/widgets/g, to: "from '@/widgets" },
      { from: /from '\.\.\/\.\.\/features/g, to: "from '@/features" },
      { from: /from '\.\.\/shared/g, to: "from '@/shared" },
      { from: /from '\.\.\/entities/g, to: "from '@/entities" },
      { from: /from '\.\.\/app/g, to: "from '@/app" },
      { from: /from '\.\.\/pages/g, to: "from '@/pages" },
      { from: /from '\.\.\/widgets/g, to: "from '@/widgets" },
      { from: /from '\.\.\/features/g, to: "from '@/features" },
    ];
    
    let hasChanges = false;
    replacements.forEach(({ from, to }) => {
      if (from.test(content)) {
        content = content.replace(from, to);
        hasChanges = true;
      }
    });
    
    if (hasChanges) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${filePath}`);
    }
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

function processDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      replaceImportsInFile(filePath);
    }
  });
}

// Обрабатываем папку src
processDirectory('./src');
console.log('Import replacement completed!');
