import Papa from 'papaparse';

/**
 * DataPulse Real Cleaning & Transformation Engine
 * Applies user selected cleaning filters and produces sanitized data + clean CSV download string.
 */

export function cleanDataset(data, options = {}) {
  if (!data || !Array.isArray(data)) return { cleanedData: [], removedCount: 0 };

  const {
    removeDuplicates = true,
    trimSpaces = true,
    removeEmptyRows = true,
    normalizeEmails = true,
  } = options;

  let cleaned = [...data];
  let initialCount = cleaned.length;
  let seen = new Set();

  cleaned = cleaned.filter((row) => {
    // 1. Remove completely empty rows
    const values = Object.values(row);
    const hasValues = values.some(v => v !== null && v !== undefined && String(v).trim() !== '');
    if (removeEmptyRows && !hasValues) return false;

    // 2. Remove duplicates
    if (removeDuplicates) {
      const rowKey = JSON.stringify(row);
      if (seen.has(rowKey)) {
        return false;
      }
      seen.add(rowKey);
    }

    return true;
  });

  // 3. Transformation pass (trim whitespace, lower email addresses)
  cleaned = cleaned.map((row) => {
    const newRow = {};
    Object.keys(row).forEach((col) => {
      let val = row[col];

      if (typeof val === 'string') {
        if (trimSpaces) {
          val = val.trim();
        }
        if (normalizeEmails && (col.toLowerCase().includes('email') || col.toLowerCase().includes('correo'))) {
          val = val.toLowerCase();
        }
      }

      newRow[col] = val;
    });
    return newRow;
  });

  const removedCount = initialCount - cleaned.length;

  // Convert back to clean CSV string
  const csvString = Papa.unparse(cleaned);

  return {
    cleanedData: cleaned,
    removedCount,
    csvString,
  };
}
