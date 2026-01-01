const fs = require('fs');
const path = require('path');

// Read CSV
const csvPath = path.join(__dirname, '..', 'speedcubehub-products.csv');
const content = fs.readFileSync(csvPath, 'utf-8');

// Parse CSV manually (handling quoted fields with commas)
function parseCSV(text) {
  const lines = [];
  let currentLine = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    }
    if (char === '\n' && !inQuotes) {
      lines.push(currentLine);
      currentLine = '';
    } else {
      currentLine += char;
    }
  }
  if (currentLine) lines.push(currentLine);

  return lines.map(line => {
    const fields = [];
    let field = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        inQ = !inQ;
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

const rows = parseCSV(content);
const headers = rows[0];

// Find column indices
const typeIdx = headers.indexOf('Type');
const vendorIdx = headers.indexOf('Vendor');
const handleIdx = headers.indexOf('Handle');
const titleIdx = headers.indexOf('Title');
const priceIdx = headers.indexOf('Variant Price');
const compareIdx = headers.indexOf('Variant Compare At Price');
const imageIdx = headers.indexOf('Image Src');
const statusIdx = headers.indexOf('Status');
const tagsIdx = headers.indexOf('Tags');

console.log('Column indices:', { typeIdx, vendorIdx, handleIdx, titleIdx, priceIdx, imageIdx, statusIdx });

// Extract unique values
const types = new Set();
const vendors = new Set();
const products = [];

for (let i = 1; i < rows.length; i++) {
  const row = rows[i];
  if (row[typeIdx]) types.add(row[typeIdx]);
  if (row[vendorIdx]) vendors.add(row[vendorIdx]);

  // Only count main product rows (with Title)
  if (row[titleIdx] && row[statusIdx] === 'active') {
    products.push({
      handle: row[handleIdx],
      title: row[titleIdx],
      vendor: row[vendorIdx],
      type: row[typeIdx],
      price: row[priceIdx],
      comparePrice: row[compareIdx],
      image: row[imageIdx],
      tags: row[tagsIdx]
    });
  }
}

console.log('\n=== UNIQUE TYPES (Categories) ===');
console.log([...types].sort());

console.log('\n=== UNIQUE VENDORS (Brands) ===');
console.log([...vendors].sort());

console.log('\n=== ACTIVE PRODUCTS COUNT ===');
console.log(products.length);

console.log('\n=== SAMPLE PRODUCTS (first 10) ===');
products.slice(0, 10).forEach(p => {
  console.log(`- ${p.title} | ${p.vendor} | ${p.type} | AED ${p.price} | ${p.image?.substring(0, 50)}...`);
});

// Count by type
console.log('\n=== PRODUCTS BY TYPE ===');
const byType = {};
products.forEach(p => {
  byType[p.type] = (byType[p.type] || 0) + 1;
});
Object.entries(byType).sort((a,b) => b[1] - a[1]).forEach(([t, c]) => console.log(`${t}: ${c}`));

// Count by vendor
console.log('\n=== PRODUCTS BY VENDOR ===');
const byVendor = {};
products.forEach(p => {
  byVendor[p.vendor] = (byVendor[p.vendor] || 0) + 1;
});
Object.entries(byVendor).sort((a,b) => b[1] - a[1]).forEach(([v, c]) => console.log(`${v}: ${c}`));
