
/** Minimal CSV parser (handles quotes) */
export function parseCSV(input: string): string[][] {
  const rows: string[][] = [];
  let i = 0, field = '', row: string[] = [], inQuotes = false;
  const pushField = () => { row.push(field); field=''; };
  const pushRow = () => { rows.push(row); row=[]; };
  while (i < input.length) {
    const c = input[i];
    if (inQuotes) {
      if (c === '"') {
        if (input[i+1] === '"') { field += '"'; i+=2; continue; }
        inQuotes = false; i++; continue;
      }
      field += c; i++; continue;
    } else {
      if (c === '"') { inQuotes = true; i++; continue; }
      if (c === ',') { pushField(); i++; continue; }
      if (c === '\n' || c === '\r') {
        // consume CRLF/CR/LF
        if (c==='\r' && input[i+1]==='\n') i++;
        pushField(); pushRow(); i++; continue;
      }
      field += c; i++; continue;
    }
  }
  pushField(); pushRow();
  // trim possible empty last row
  if (rows.length && rows[rows.length-1].length === 1 && rows[rows.length-1][0] === '') rows.pop();
  return rows;
}

export async function fetchCSV<T=any>(url?: string): Promise<T[]> {
  if (!url) return [];
  const res = await fetch(url);
  const text = await res.text();
  const rows = parseCSV(text);
  if (rows.length === 0) return [];
  const headers = rows[0].map(h => h.trim());
  return rows.slice(1).map(r => {
    const obj: any = {};
    headers.forEach((h, idx) => obj[h] = r[idx] ?? '');
    return obj as T;
  });
}
