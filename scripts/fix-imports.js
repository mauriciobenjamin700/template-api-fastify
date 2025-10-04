#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

/**
 * Script para adicionar automaticamente extensões .js em imports relativos
 * para compatibilidade com módulos ES no Node.js
 */

async function fixImports() {
  const files = await glob('src/**/*.ts', { ignore: 'node_modules/**' });
  
  let totalFixed = 0;

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    
    // Regex para encontrar imports relativos sem extensão .js
    const relativeImportRegex = /import\s+.*?\s+from\s+['"](\.\/.+?)['"];?/g;
    const parentImportRegex = /import\s+.*?\s+from\s+['"](\.\.\/.+?)['"];?/g;
    
    let newContent = content;
    let fileFixed = false;
    
    // Corrigir imports com ./
    newContent = newContent.replace(relativeImportRegex, (match, importPath) => {
      if (!importPath.endsWith('.js') && !importPath.endsWith('.ts') && !importPath.includes('/index')) {
        fileFixed = true;
        return match.replace(importPath, `${importPath}.js`);
      }
      return match;
    });
    
    // Corrigir imports com ../
    newContent = newContent.replace(parentImportRegex, (match, importPath) => {
      if (!importPath.endsWith('.js') && !importPath.endsWith('.ts')) {
        // Se termina sem extensão, adicionar .js
        if (!importPath.includes('/index')) {
          fileFixed = true;
          return match.replace(importPath, `${importPath}.js`);
        }
        // Se termina com /index ou similar, adicionar /index.js
        if (importPath.endsWith('/index') || importPath.split('/').pop() === 'index') {
          return match;
        }
        if (!importPath.endsWith('/index')) {
          fileFixed = true;
          return match.replace(importPath, `${importPath}/index.js`);
        }
      }
      return match;
    });
    
    if (fileFixed) {
      fs.writeFileSync(file, newContent);
      console.log(`✅ Fixed imports in: ${file}`);
      totalFixed++;
    }
  }
  
  console.log(`\n🎉 Fixed ${totalFixed} file(s) with missing .js extensions`);
}

fixImports().catch(console.error);