# FISI Klasse 11 Portal

پورتال آموزشی چندزبانه برای **Fachinformatiker Systemintegration – صنف ۱۱ / Jahrgangsstufe 11**

## زبان‌های رابط کاربری
- فارسی
- Deutsch
- English

## Lernfelder پوشش‌داده‌شده
1. **LF 6** – Serviceanfragen bearbeiten
2. **LF 7** – Cyber-physische Systeme ergänzen
3. **LF 8** – Daten systemübergreifend bereitstellen
4. **LF 9** – Netzwerke und Dienste bereitstellen

## نحوه استفاده
نام پلتفرم Lernova است. صفحه ورود `login.html` است. بعد از ورود، `index.html` صنف‌های ۱۰ تا ۱۲ را نشان می‌دهد. صنف ۱۰ از بخش‌های خوانای مواد کلاس است، نه رونوشت اسکن‌ها.
روی GitHub Pages هم همین مسیر است. حساب پیش‌فرض مدیر فقط برای استفاده کلاسی در خود مرورگر ساخته می‌شود.

## ساختار فایل‌ها
- `index.html` → صفحه اصلی
- `styles.css` → استایل مدرن و ریسپانسیو
- `script.js` → سیستم تغییر زبان + تمام ترجمه‌ها

---

ساخته شده برای دانش‌آموزان Systemintegration  
**Mujtaba Najafi – 2026**

Login: Lumo-Design, nur Deutsch.

## Lernova learning dashboard

The dashboard uses `lernraum.js` for grades 10–12. The current catalog contains 130 German and Persian lessons, 851 study cards and 71 captioned videos. The independent AP collection still connects through the private loader.

Open the full indexes at `#lessons`, `#decks`, `#videos` and `#archive`. The archive includes the 101 original glossary entries with their translations, grouped by subject. It shares `learning-archive.js` with the standalone glossary. Its review IDs are separate from the 851 main cards. Run `node scripts/check-library.cjs` to verify all routes, per-class counts and practice filters.

The Resources page links to the video library, previous quizzes, materials and progress. Progress displays count active lessons. Previously synced records are preserved.

Run `node scripts/check-ihk.cjs` to check the full dashboard and `node scripts/check-learning.cjs` to check the 89 base lessons. Run `node scripts/check-catalog.cjs` to check the subject lists, practice banks, navigation and offline cache.

The Lernraum, Fokus and Bibliothek start views use the same live records and account settings. Run `node scripts/check-lernraum.cjs` to validate layout, video and practice integration.

Grade 10 FU-IT uses `learning-fuit10.js` and `assets/fu10`. The eleven chapters retain the original lesson IDs. The last four chapters are independent supplementary material. Run `node scripts/check-fuit10.cjs` to validate the chapter order, bilingual quizzes, illustrations and preserved cards.
