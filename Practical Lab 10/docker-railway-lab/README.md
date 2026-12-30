# Lab: Docker + Railway + CI

## 1) Docker
```bash
cd backend
docker build -t lab-backend .
docker run -p 5000:5000 lab-backend
```
افتح http://localhost:5000/api/health (التحذير إن MONGO_URI مش موجود طبيعي هنا). وقّفه بـ Ctrl+C.

## 2) و 3) Docker Compose + المتغيرات
من فولدر المشروع الرئيسي:
```bash
docker compose up --build
```
المفروض تشوف `MongoDB connected`. الـ `PORT` و `MONGO_URI` بيتقروا من الـ environment.

## رفع المشروع على GitHub
اعمل repo فاضي على GitHub، وبعدين:
```bash
git init
git add .
git commit -m "Docker, compose and CI"
git branch -M main
git remote add origin <REPO_URL>
git push -u origin main
```

## 4) Railway
1. New Project ← Deploy from GitHub repo ← اختار الـ repo.
2. في service الـ backend: Settings ← Root Directory = `/backend`.
3. في الـ project: Add (أو + New) ← Database ← MongoDB.
4. في الـ backend ← Variables:
   - `PORT` = `5000`
   - `MONGO_URI` = `${{MongoDB.MONGO_URL}}` (لو اسم service الداتابيز مختلف غيّر `MongoDB`)
5. اعمل Deploy للتغييرات.
6. Settings ← Networking ← Generate Domain، والـ port = `5000`.
7. جرّب `https://<domain>/api/health`.

## 5) التيست و Wait for CI
```bash
cd backend && npm ci && npm test
```
بعد ما الـ workflow يترفع: Settings بتاعة الـ backend ← فعّل **Wait for CI** (واعمل Deploy للتغيير لو طلب).
لو الخيار مش ظاهر، اتأكد إن Railway GitHub App واخدة كل الـ permissions.

## 6) اكسر التيست
في `backend/test/health.test.js` غيّر `{ status: 'ok' }` لـ `{ status: 'broken' }` ثم:
```bash
git commit -am "Break test on purpose"
git push
```
Actions هيبقى أحمر ✗ و Railway هيعمل **SKIPPED**. خد screenshot للاتنين.
بعدين رجّعها `'ok'`:
```bash
git commit -am "Fix test"
git push
```

## التسليم
- رابط Railway
- Screenshot لـ run أخضر ✓ وواحد أحمر ✗ من تبويب Actions
