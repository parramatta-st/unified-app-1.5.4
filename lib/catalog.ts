
export type CatalogItem = {
  id:number; subject:string; topic:string; year:string;
  type?:string; item_type?:string; name?:string; path?:string;
  page_count?:number; file_bytes?:number; active?:number;
};
export type Group = { year:string; subject:string; topic:string; items: CatalogItem[] };

export function groupCatalog(items: CatalogItem[] = []): Group[] {
  const key = (i:CatalogItem) => `${i.year}||${i.subject}||${i.topic}`;
  const map = new Map<string, CatalogItem[]>();
  for (const it of items) {
    if (!it) continue;
    const k = key(it);
    const arr = map.get(k) || [];
    arr.push(it);
    map.set(k, arr);
  }
  const groups: Group[] = [];
  for (const [k, arr] of map.entries()) {
    const [year, subject, topic] = k.split('||');
    // normalize type & name
    for (const it of arr) {
      (it as any).type = it.type || it.item_type || 'Lesson';
      (it as any).name = it.name || String(it.type || it.item_type || '');
    }
    groups.push({ year, subject, topic, items: arr.sort((a,b)=>String(a.name).localeCompare(String(b.name))) });
  }
  // stable sort
  groups.sort((a,b)=> a.year.localeCompare(b.year) || a.subject.localeCompare(b.subject) || a.topic.localeCompare(b.topic));
  return groups;
}
