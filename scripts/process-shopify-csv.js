/**
 * SpeedCubeHub Shopify CSV Tag Processor
 *
 * Reads speedcubehub-products.csv and adds missing tags based on:
 * - Product type
 * - Product title patterns
 * - Price tiers
 * - Vendor/brand
 *
 * Outputs: speedcubehub-products-updated.csv
 */

const fs = require('fs');
const path = require('path');

// ========================================
// CSV Parsing (handles quoted fields with commas)
// ========================================

function parseCSV(text) {
  const lines = [];
  let currentLine = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    }
    if ((char === '\n' || char === '\r') && !inQuotes) {
      if (currentLine.trim()) {
        lines.push(currentLine);
      }
      currentLine = '';
      // Skip \r\n
      if (char === '\r' && text[i + 1] === '\n') i++;
    } else {
      currentLine += char;
    }
  }
  if (currentLine.trim()) lines.push(currentLine);

  return lines.map(line => {
    const fields = [];
    let field = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        if (inQ && line[i + 1] === '"') {
          // Escaped quote
          field += '"';
          i++;
        } else {
          inQ = !inQ;
        }
      } else if (c === ',' && !inQ) {
        fields.push(field);
        field = '';
      } else {
        field += c;
      }
    }
    fields.push(field);
    return fields;
  });
}

function escapeCSVField(field) {
  if (!field) return '';
  // If field contains comma, quote, or newline, wrap in quotes
  if (field.includes(',') || field.includes('"') || field.includes('\n')) {
    return '"' + field.replace(/"/g, '""') + '"';
  }
  return field;
}

function rowToCSV(row) {
  return row.map(escapeCSVField).join(',');
}

// ========================================
// Tag Inference Rules
// ========================================

const tagRules = {
  // ===== Category Tags (from product type or title) =====
  '3x3': (row) => {
    return row.type === '3x3' || /\b3x3\b/i.test(row.title);
  },
  '2x2': (row) => {
    return row.type === '2x2' || /\b2x2\b/i.test(row.title);
  },
  '4x4': (row) => {
    return row.type === '4x4' || /\b4x4\b/i.test(row.title);
  },
  '5x5': (row) => {
    return row.type === '5x5' || /\b5x5\b/i.test(row.title);
  },
  '6x6': (row) => {
    return row.type === '6x6' || /\b6x6\b/i.test(row.title);
  },
  '7x7': (row) => {
    return row.type === '7x7' || /\b7x7\b/i.test(row.title);
  },
  '8x8': (row) => /\b8x8\b/i.test(row.title),
  '9x9': (row) => /\b9x9\b/i.test(row.title),
  '10x10': (row) => /\b10x10\b/i.test(row.title),
  '11x11': (row) => /\b11x11\b/i.test(row.title),
  '12x12': (row) => /\b12x12\b/i.test(row.title),
  '13x13': (row) => /\b13x13\b/i.test(row.title),

  'Big Cube': (row) => {
    // 4x4 or larger
    return /\b[4-9]x[4-9]\b|\b1[0-3]x1[0-3]\b/i.test(row.title) ||
           ['4x4', '5x5', '6x6', '7x7'].includes(row.type);
  },

  // ===== Feature Tags (from title patterns) =====
  'Magnetic': (row) => {
    // Check if magnetic but NOT non-magnetic
    if (/non[- ]?magnetic/i.test(row.title)) return false;
    // Look for magnetic indicators: "Magnetic", "Maglev", " M " (standalone M), or ends with M
    return /magnetic|maglev/i.test(row.title) ||
           /\s[Mm]\s|\s[Mm]$|^[Mm]\s/.test(row.title) ||
           // Common magnetic cube naming: RS3M, WRM, etc.
           /RS[0-9]M|WRM|[A-Z]+\sM\b/i.test(row.title);
  },

  'Non Magnetic': (row) => {
    if (/non[- ]?magnetic/i.test(row.title)) return true;
    // RS without M, or 356 R (not RS M)
    if (/\bRS\b(?!M)/i.test(row.title) && !/\bRS[0-9]?M/i.test(row.title)) return true;
    return false;
  },

  'Maglev': (row) => /maglev/i.test(row.title),

  'Smart Cube': (row) => {
    return /smart|intelligent|bluetooth|i carry|i3\b|AI cube/i.test(row.title) ||
           /GAN.*i\s|356 i|Monster Go AI/i.test(row.title);
  },

  'Stickerless': (row) => {
    return /stickerless/i.test(row.title) || row.existingTags.includes('Stickerless');
  },

  'Stickered': (row) => {
    return /stickered/i.test(row.title) || row.existingTags.includes('Stickered');
  },

  // ===== Price-based Tags =====
  'Budget': (row) => {
    const price = parseFloat(row.price) || 0;
    // Budget cubes are under AED 50 and are actual cubes (not accessories)
    return price > 0 && price < 50 &&
           (row.type.includes('x') || ['Pyraminx', 'Megaminx', 'Skewb'].includes(row.type));
  },

  'Competition': (row) => {
    const price = parseFloat(row.price) || 0;
    // Competition cubes are AED 100+ and are cube types
    return price >= 100 &&
           (row.type.includes('x') || ['Pyraminx', 'Megaminx', 'Skewb'].includes(row.type));
  },

  'Flagship': (row) => {
    const price = parseFloat(row.price) || 0;
    // Flagship cubes are AED 150+ or have flagship/pro in name
    return (price >= 150 && row.type.includes('x')) ||
           /flagship|pro\b|ultra/i.test(row.title);
  },

  // ===== Accessory Tags =====
  'Timer': (row) => {
    return row.type === 'Accessories' && /timer/i.test(row.title);
  },

  'Cube Timer': (row) => {
    return /timer/i.test(row.title) && /cube|speed|stackmat/i.test(row.title);
  },

  'Lube': (row) => {
    return row.type === 'Accessories' && /lube|lubric/i.test(row.title);
  },

  'Mat': (row) => {
    return row.type === 'Accessories' && /\bmat\b/i.test(row.title);
  },

  'Bag': (row) => {
    return row.type === 'Accessories' && /\bbag\b/i.test(row.title);
  },

  'Case': (row) => {
    return row.type === 'Accessories' && /\bcase\b/i.test(row.title);
  },

  'Stand': (row) => {
    return row.type === 'Accessories' && /\bstand\b/i.test(row.title);
  },

  // ===== Puzzle Type Tags =====
  'Pyraminx': (row) => {
    return row.type === 'Pyraminx' || /pyraminx|pyramid/i.test(row.title);
  },

  'Megaminx': (row) => {
    return row.type === 'Megaminx' || /megaminx/i.test(row.title);
  },

  'Skewb': (row) => {
    return row.type === 'Skewb' || /skewb/i.test(row.title);
  },

  'Square-1': (row) => {
    return row.type === 'Square-1' || /square[- ]?1|sq[- ]?1/i.test(row.title);
  },

  'Mirror': (row) => {
    return /mirror/i.test(row.title);
  },

  'Clock': (row) => {
    return /\bclock\b/i.test(row.title) && !/alarm|wall/i.test(row.title);
  },

  'Ivy': (row) => /ivy cube/i.test(row.title),

  'Redi': (row) => /redi cube/i.test(row.title),

  'Dino': (row) => /dino cube/i.test(row.title),

  // ===== Special Collections Tags =====
  'Combo Set': (row) => {
    return row.type === 'Combo Sets' || /combo|bundle|pack|set of|gift set/i.test(row.title);
  },

  'Robot': (row) => /robot/i.test(row.title),

  'Trainer': (row) => /trainer|training/i.test(row.title),
};

// ========================================
// Main Processing
// ========================================

function processCSV() {
  console.log('SpeedCubeHub CSV Tag Processor');
  console.log('================================\n');

  // Read input file
  const inputPath = path.join(__dirname, '..', 'speedcubehub-products.csv');
  const outputPath = path.join(__dirname, '..', 'speedcubehub-products-updated.csv');

  console.log(`Reading: ${inputPath}`);
  const content = fs.readFileSync(inputPath, 'utf-8');
  const rows = parseCSV(content);

  console.log(`Found ${rows.length} rows (including header)\n`);

  // Get column indices
  const headers = rows[0];
  const indices = {
    handle: headers.indexOf('Handle'),
    title: headers.indexOf('Title'),
    vendor: headers.indexOf('Vendor'),
    type: headers.indexOf('Type'),
    tags: headers.indexOf('Tags'),
    price: headers.indexOf('Variant Price'),
    status: headers.indexOf('Status'),
  };

  console.log('Column indices:', indices);

  // Track stats
  const stats = {
    productsProcessed: 0,
    tagsAdded: 0,
    tagCounts: {},
  };

  // Process each row
  const outputRows = [rows[0]]; // Start with headers

  // Group rows by handle (products can have multiple rows for images/variants)
  let currentHandle = null;
  let currentProductTags = [];

  for (let i = 1; i < rows.length; i++) {
    const row = [...rows[i]]; // Clone row
    const handle = row[indices.handle];
    const title = row[indices.title];
    const vendor = row[indices.vendor];
    const type = row[indices.type];
    const tags = row[indices.tags];
    const price = row[indices.price];
    const status = row[indices.status];

    // Only process main product rows (those with a Title)
    if (title && title.trim()) {
      stats.productsProcessed++;
      currentHandle = handle;

      // Parse existing tags
      const existingTags = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [];
      currentProductTags = [...existingTags];

      // Create row data object for rule evaluation
      const rowData = {
        handle,
        title,
        vendor,
        type: type || '',
        price: price || '0',
        existingTags,
      };

      // Apply tag rules
      const newTags = [];
      for (const [tagName, ruleFn] of Object.entries(tagRules)) {
        try {
          if (ruleFn(rowData) && !existingTags.includes(tagName)) {
            newTags.push(tagName);
            stats.tagsAdded++;
            stats.tagCounts[tagName] = (stats.tagCounts[tagName] || 0) + 1;
          }
        } catch (err) {
          console.error(`Error applying rule "${tagName}" to "${title}":`, err.message);
        }
      }

      // Combine tags
      const allTags = [...existingTags, ...newTags];
      currentProductTags = allTags;
      row[indices.tags] = allTags.join(', ');

      if (newTags.length > 0 && stats.productsProcessed <= 20) {
        console.log(`\n[${handle}] ${title.substring(0, 50)}...`);
        console.log(`  + Added: ${newTags.join(', ')}`);
      }
    } else if (handle === currentHandle) {
      // This is a variant/image row for the same product - copy tags
      row[indices.tags] = currentProductTags.join(', ');
    }

    outputRows.push(row);
  }

  // Write output
  console.log('\n================================');
  console.log('Processing Complete!');
  console.log('================================');
  console.log(`Products processed: ${stats.productsProcessed}`);
  console.log(`New tags added: ${stats.tagsAdded}`);
  console.log('\nTags added by type:');

  Object.entries(stats.tagCounts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([tag, count]) => {
      console.log(`  ${tag}: ${count}`);
    });

  // Write CSV
  const outputContent = outputRows.map(rowToCSV).join('\n');
  fs.writeFileSync(outputPath, outputContent, 'utf-8');
  console.log(`\nOutput written to: ${outputPath}`);

  return stats;
}

// Run
processCSV();
