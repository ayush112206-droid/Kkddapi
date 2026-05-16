# 🎓 Disha Online Classes – API Wrapper

ClassX/AppX platform ka Node.js API wrapper — Vercel aur Render dono pe deploy hota hai.

---

## 📁 Project Structure

```
disha-api/
├── api/
│   ├── _config.js       ← credentials + decrypt + headers
│   ├── allcourses.js    ← sabhi users ke courses (merged)
│   ├── mycourses.js     ← ek user ke courses
│   ├── subjects.js      ← course ke subjects
│   ├── topics.js        ← subject ke topics
│   ├── concepts.js      ← topic ke concepts
│   ├── content.js       ← concept ka content (video/pdf)
│   ├── video.js         ← video streams (decrypted)
│   ├── tests.js         ← test series
│   └── questions.js     ← questions proxy
├── server.js            ← Express server (Render ke liye)
├── vercel.json          ← Vercel config
├── render.yaml          ← Render config
├── package.json
├── .env.example         ← environment variables template
└── .gitignore
```

---

## 🔐 Environment Variables Setup

`.env.example` copy karo:
```bash
cp .env.example .env
```

`.env` mein apne credentials bharo:
```
USER0_ID=213618
USER0_TOKEN=eyJhbGci...apna_token
```

> ⚠️ `.env` ko kabhi GitHub pe push mat karo!

---

## 🚀 Vercel Deployment

### Step 1 – GitHub pe push karo
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tumhara_username/disha-api.git
git push -u origin main
```

### Step 2 – Vercel pe import karo
1. [vercel.com](https://vercel.com) → **New Project**
2. GitHub repo select karo
3. **Environment Variables** section mein ye sab add karo:

| Key | Value |
|-----|-------|
| `USER0_ID` | `213618` |
| `USER0_TOKEN` | `eyJ...` (tumhara token) |
| `USER1_ID` | (optional) |
| `USER1_TOKEN` | (optional) |
| `DECRYPT_KEY` | `638udh3829162018` |

4. **Deploy** → done! ✅

### Vercel URLs
```
https://your-app.vercel.app/api/allcourses
https://your-app.vercel.app/api/mycourses?user=0
```

---

## 🖥️ Render Deployment

### Step 1 – GitHub pe push karo (same as above)

### Step 2 – Render pe deploy
1. [render.com](https://render.com) → **New Web Service**
2. GitHub repo connect karo
3. Settings:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
4. **Environment Variables** tab mein add karo (same as Vercel table above)
5. **Create Web Service** → done! ✅

### Render URLs
```
https://disha-api.onrender.com/
https://disha-api.onrender.com/api/allcourses
https://disha-api.onrender.com/api/mycourses?user=0
```

> ⚠️ Render free plan pe first request slow hoti hai (~30s cold start) — normal hai.

---

## 📡 API Endpoints

### `GET /api/allcourses`
Sabhi users ke courses (merged + deduped)
```json
{ "total": 5, "courses": [{ "id": "...", "name": "...", "userIndex": 0 }] }
```

### `GET /api/mycourses?user=0`
Ek user ke courses
```json
{ "total": 3, "courses": [{ "id": "...", "name": "...", "expiry": "..." }] }
```

### `GET /api/subjects?courseid=257&user=0`
```json
{ "subjects": [{ "id": "...", "name": "..." }] }
```

### `GET /api/topics?courseid=257&subjectid=12&user=0`
```json
{ "topics": [{ "id": "...", "name": "..." }] }
```

### `GET /api/concepts?courseid=257&subjectid=12&topicid=34&user=0`
```json
{ "concepts": [{ "id": "...", "name": "...", "type": "..." }] }
```

### `GET /api/content?courseid=257&subjectid=12&topicid=34&conceptid=56&user=0`
```json
{
  "content": [{
    "id": "...",
    "title": "...",
    "type": "video",
    "pdf_url": null,
    "player_url": "https://...",
    "video_id": "..."
  }]
}
```

### `GET /api/video?video_id=12345&course_id=257&user=0`
```json
{
  "video_id": "12345",
  "streams": [
    { "quality": "720p", "url": "https://...", "key": "..." }
  ]
}
```

### `GET /api/tests?testseriesid=99&subject_id=12&user=0`
```json
{ "tests": [{ "id": "...", "title": "...", "questions_url": "..." }] }
```

### `GET /api/questions?url=https://...`
Questions JSON proxy (sirf classx/appx domains allowed)

---

## 🔄 Multi-User Rotation

`user=0` se `user=3` tak switch karo — jo user ka token valid ho wo use hoga.
```
/api/mycourses?user=1
/api/video?video_id=123&user=2
```

---

## 💻 Local Development

```bash
npm install
cp .env.example .env
# .env mein credentials bharo
npm run dev
```
Server: `http://localhost:3000`
