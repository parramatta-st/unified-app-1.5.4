
# Unified Portal Patch 1.5.4

Drop-in patch that upgrades mobile UI, fixes student picker & tokens, and restores the tile flow on **Print**.

## Apply
Unzip into the project root (these paths match your Next.js app). Ensure `pages/_app.tsx` imports `styles/globals.css`:

```ts
import '../styles/globals.css';
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
```

## Verify locally
```
npm install
PORT=3000 npm run dev
```

- `/login`: campus + tutor datalist + styled Sign in
- `/feedback`: student dropdown (shows initial list), 3 templates + custom, preview, sticky bottom bar
- `/print`: Year → Subject → Topic tiles, per-item Print + Print Topic

## Env
- NEXT_PUBLIC_CONTACTS_CSV_URL (published CSV)
- NEXT_PUBLIC_CURRICULUM_CSV_URL (published CSV with columns: Year,Subject,Strand,Lesson,Topic,Template1,Template2,Template3)
- NEXT_PUBLIC_CAMPUS_NAME
- NEXT_PUBLIC_CAMPUSES_JSON (for login tutor names)
- PRINT_API_URL, PRINT_API_TOKEN, PRINT_PROXY_TIMEOUT_MS
- MAIL_USER, MAIL_PASS, REPLY_TO
- PRINT_LOG_WEBHOOK_URL (optional)
```

