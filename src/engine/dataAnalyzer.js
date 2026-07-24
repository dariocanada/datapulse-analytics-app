/**
 * DataPulse Real Statistical Engine
 * Computes descriptive statistics, distributions, and quality metrics from raw CSV datasets.
 */

export function analyzeDataset(data) {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return null;
  }

  const columns = Object.keys(data[0] || {});
  const totalRows = data.length;
  const totalCols = columns.length;

  let missingValuesCount = 0;
  let duplicateCount = 0;
  let invalidEmailsCount = 0;

  // Track duplicates using stringified rows
  const seenRows = new Set();
  data.forEach((row) => {
    const rowStr = JSON.stringify(row);
    if (seenRows.has(rowStr)) {
      duplicateCount++;
    } else {
      seenRows.add(rowStr);
    }
  });

  const columnStats = {};

  columns.forEach((col) => {
    const values = data.map((r) => r[col]);
    let nullsInCol = 0;
    const numericValues = [];
    const categoryFrequency = {};

    values.forEach((val) => {
      if (val === null || val === undefined || val === '') {
        nullsInCol++;
        missingValuesCount++;
        return;
      }

      // Check email pattern if column looks like an email
      if (col.toLowerCase().includes('email') || col.toLowerCase().includes('correo')) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(String(val).trim())) {
          invalidEmailsCount++;
        }
      }

      // Check numeric conversion
      const num = Number(val);
      if (!isNaN(num) && typeof val !== 'boolean') {
        numericValues.push(num);
      }

      // Track frequencies for categorical stats
      const strVal = String(val).trim();
      categoryFrequency[strVal] = (categoryFrequency[strVal] || 0) + 1;
    });

    const isNumericColumn = numericValues.length > totalRows * 0.5;

    if (isNumericColumn && numericValues.length > 0) {
      numericValues.sort((a, b) => a - b);
      const sum = numericValues.reduce((acc, curr) => acc + curr, 0);
      const mean = sum / numericValues.length;
      const min = numericValues[0];
      const max = numericValues[numericValues.length - 1];
      const median = numericValues.length % 2 === 0
        ? (numericValues[numericValues.length / 2 - 1] + numericValues[numericValues.length / 2]) / 2
        : numericValues[Math.floor(numericValues.length / 2)];

      // Standard Deviation
      const variance = numericValues.reduce((acc, curr) => acc + Math.pow(curr - mean, 2), 0) / numericValues.length;
      const stdDev = Math.sqrt(variance);

      columnStats[col] = {
        type: 'numeric',
        count: numericValues.length,
        nullCount: nullsInCol,
        sum: sum,
        mean: Number(mean.toFixed(2)),
        median: Number(median.toFixed(2)),
        min: min,
        max: max,
        stdDev: Number(stdDev.toFixed(2)),
      };
    } else {
      // Categorical stats
      const sortedCategories = Object.entries(categoryFrequency)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({
          name,
          count,
          percentage: Number(((count / totalRows) * 100).toFixed(1))
        }));

      columnStats[col] = {
        type: 'categorical',
        nullCount: nullsInCol,
        uniqueCount: Object.keys(categoryFrequency).length,
        topCategories: sortedCategories,
      };
    }
  });

  // Calculate Data Quality Health Score (0 - 100%)
  const totalCells = totalRows * totalCols;
  const healthScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(100 - ((missingValuesCount * 1.5 + duplicateCount * 2 + invalidEmailsCount * 2) / totalCells) * 100)
    )
  );

  return {
    totalRows,
    totalCols,
    columns,
    missingValuesCount,
    duplicateCount,
    invalidEmailsCount,
    healthScore,
    columnStats,
  };
}
