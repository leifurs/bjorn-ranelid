---
description: Bygg- och publiceringsrutin för Björn Ranelids officiella webbplats (bjornranelid.se)
---

# Projektregler – bjornranelid.se

## Publicering till produktion (FTPS)
- Produktionssajten ligger på **https://bjornranelid.se/** (speglas även på GitHub Pages via `origin main`).
- Publicera ändrade eller nya filer till produktion med det lokala deploy-skriptet:
  ```powershell
  npm run deploy -- bocker.html assets/js/books-data.js assets/css/tailwind.css
  ```
- Skriptet (`scripts/deploy-ftps.ps1`) läser FTPS-uppgifterna från den lokala, gitignorerade filen `.env`.
- **Säkerhet:** Committa eller skriv **aldrig** `.env` eller FTPS-lösenord i någon spårad projektfil.
- Håll alltid både **https://bjornranelid.se/** (`npm run deploy -- ...`) och **GitHub** (`git push origin main`) synkroniserade vid varje uppdatering, och verifiera HTTP `200` på publicerade URL:er.

## Tailwind CSS
- Projektet använder förkompilerad lokal CSS (`assets/css/tailwind.css`), inte Tailwind CDN.
- Om nya Tailwind-klasser läggs till i HTML eller JS, kör `npm run build:css` och inkludera `assets/css/tailwind.css` i både `npm run deploy` och `git commit`.
