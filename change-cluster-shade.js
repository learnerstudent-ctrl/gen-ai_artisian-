#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Current cluster shade colors (old colors to replace)
const OLD_COLORS = [
  '#E9B3FB',  // Light purple
  '#E0A3F5'   // Darker light purple
];

// New cluster shade color
const NEW_COLOR = '#44328b';

// Files to update
const FILES_TO_UPDATE = [
  'src/index.css'
];

function updateClusterShade() {
  console.log('🔄 Starting cluster shade update...');
  console.log(`📝 Replacing colors: ${OLD_COLORS.join(', ')}`);
  console.log(`🎨 With new color: ${NEW_COLOR}`);
  console.log('📁 Files to update:', FILES_TO_UPDATE.join(', '));
  console.log('');

  let totalReplacements = 0;

  FILES_TO_UPDATE.forEach(file => {
    const filePath = path.join(__dirname, file);

    try {
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        console.log(`❌ File not found: ${file}`);
        return;
      }

      // Read file content
      let content = fs.readFileSync(filePath, 'utf8');
      const originalContent = content;

      // Replace all old colors with new color
      OLD_COLORS.forEach(oldColor => {
        const regex = new RegExp(oldColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        const replacements = (content.match(regex) || []).length;

        if (replacements > 0) {
          content = content.replace(regex, NEW_COLOR);
          totalReplacements += replacements;
          console.log(`✅ Replaced ${replacements} instances of ${oldColor} in ${file}`);
        }
      });

      // Write updated content back to file
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`💾 Updated ${file}`);
      } else {
        console.log(`⏭️  No changes needed in ${file}`);
      }

    } catch (error) {
      console.error(`❌ Error updating ${file}:`, error.message);
    }
  });

  console.log('');
  console.log('🎉 Cluster shade update completed!');
  console.log(`📊 Total replacements made: ${totalReplacements}`);

  if (totalReplacements > 0) {
    console.log('');
    console.log('🔍 Summary of changes:');
    console.log(`   Old colors: ${OLD_COLORS.join(', ')}`);
    console.log(`   New color:  ${NEW_COLOR}`);
    console.log('');
    console.log('✅ Your cluster shade has been successfully updated!');
  } else {
    console.log('ℹ️  No cluster shade colors were found to replace.');
  }
}

// Run the script
updateClusterShade();