# Dangiškos Gėlės – svetainė

Reprezentacinė svetainė sukurta naudojant React, TypeScript, Vite ir Tailwind CSS.

## Paleidimas

1. Įsidiekite Node.js (LTS): https://nodejs.org/
2. Atidarykite šį aplanką per Visual Studio Code.
3. Terminale įvykdykite:

```bash
npm install
npm run dev
```

4. Atidarykite terminale pateiktą vietinį adresą (dažniausiai http://localhost:5173).

## Projekto struktūra

- `src/pages/` – atskiri svetainės puslapiai.
- `src/components/` – navigacija, poraštė, galerijos kortelės ir kiti bendri elementai.
- `src/data/site.ts` – įmonės kontaktai, paslaugos ir galerijos įrašai.
- `public/images/` – čia dėkite tikras darbų nuotraukas.

## Kaip įkelti galerijos nuotraukas

1. Sukurkite aplanką `public/images`.
2. Įkelkite nuotraukas, pvz. `vainikas-01.jpg`.
3. Atidarykite `src/data/site.ts` ir atitinkamo galerijos įrašo `image` laukelyje įrašykite `/images/vainikas-01.jpg`.

Nuotraukų failus ir tekstus galėsite keisti nekeisdami visos svetainės struktūros.

## Viešas paleidimas

Projektą galima įkelti į GitHub ir prijungti prie Vercel. Prieš viešinant reikėtų įkelti tikras darbų nuotraukas, patikrinti kontaktus, privatumo informaciją ir domeną.
