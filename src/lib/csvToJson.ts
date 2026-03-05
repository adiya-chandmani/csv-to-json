export type CsvToJsonOptions = {
  delimiter: string;
  hasHeader: boolean;
  trimFields: boolean;
  skipEmptyLines: boolean;
};

function splitCsvLine(line: string, delimiter: string): string[] {
  // Minimal CSV parsing with quote support.
  // Handles: delimiter inside quotes, escaped quotes ("").
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];

    if (ch === '"') {
      const next = line[i + 1];
      if (inQuotes && next === '"') {
        cur += '"';
        i++;
        continue;
      }
      inQuotes = !inQuotes;
      continue;
    }

    if (!inQuotes && ch === delimiter) {
      out.push(cur);
      cur = "";
      continue;
    }

    cur += ch;
  }

  out.push(cur);
  return out;
}

export function csvToJson(csv: string, options: CsvToJsonOptions): unknown[] {
  const normalized = csv.replace(/\r\n?/g, "\n");
  const rawLines = normalized.split("\n");

  const lines = rawLines.filter((l) => {
    const isEmpty = l.trim().length === 0;
    return options.skipEmptyLines ? !isEmpty : true;
  });

  if (lines.length === 0) return [];

  const rows = lines.map((line) => {
    const cells = splitCsvLine(line, options.delimiter);
    return options.trimFields ? cells.map((c) => c.trim()) : cells;
  });

  if (!options.hasHeader) {
    return rows.map((cells) => {
      const obj: Record<string, string> = {};
      cells.forEach((value, idx) => {
        obj[`col_${idx + 1}`] = value;
      });
      return obj;
    });
  }

  const header = rows[0];
  const keys = header.map((k, i) => (k && k.trim().length > 0 ? k : `col_${i + 1}`));
  const body = rows.slice(1);

  return body.map((cells) => {
    const obj: Record<string, string> = {};
    for (let i = 0; i < keys.length; i++) {
      obj[keys[i]] = cells[i] ?? "";
    }
    // If there are extra cells beyond header length, keep them.
    if (cells.length > keys.length) {
      for (let i = keys.length; i < cells.length; i++) {
        obj[`extra_${i + 1}`] = cells[i] ?? "";
      }
    }
    return obj;
  });
}
