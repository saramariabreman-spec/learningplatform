# Lärplattform - Interaktiv Utbildningsportal

En modern och interaktiv lärplattform byggd med React och Tailwind CSS. Plattformen är designad för att ge en optimal lärandeupplevelse med tydlig progress-tracking, strukturerat innehåll och en juridisk AI-assistent för notarier.

## ✨ Funktioner

### 🎯 Lärresa/Progress Tracker
- **Visuell översikt** över alla moduler i utbildningsprogrammet
- **Dynamisk progress bar** som visar hur långt du har kommit
- **Statushantering** - markera moduler som påbörjade, pågående eller slutförda
- **Statistik** över slutförda, pågående och ej påbörjade moduler
- **Tydlig indikation** på vilken modul som är aktuell

### 📚 Modulstruktur
Varje modul innehåller:
- **Tydlig titel och beskrivning**
- **Lärandemål** - vad du kommer att lära dig
- **Tidsåtgång** - uppskattad tid för att slutföra modulen
- **Status** - ej påbörjad, pågående eller slutförd
- **Förstudiematerial** med direkta länkar till:
  - Artiklar
  - Videos
  - Podcasts
  - E-böcker
- **Kursmaterial** - alla dokument och resurser för modulen

### 📖 Dokumentbibliotek
- **Centralt bibliotek** för alla kursdokument
- **Kategorisering** efter:
  - Modul
  - Dokumenttyp (Presentation, Övning, Mall, Läsanvisning)
- **Kraftfull sökfunktion** för att snabbt hitta dokument
- **Filtrering** baserat på modul och dokumenttyp
- **Översikt** med statistik över olika dokumenttyper
- **Direkt nedladdning** av alla dokument

### 💾 Persistent Progress
- **Automatisk sparning** av din progress i localStorage
- **Ingen inloggning krävs** - ditt framsteg sparas lokalt
- **Fortsätt där du slutade** - din progress finns kvar mellan sessioner

### ⚖️ Notariechatbot - Juridisk AI-assistent
- **Specialiserad chatbot för notarier** med tillgång till svenska lagtexter
- **Välj relevanta lagar** från 8 olika lagstiftningar:
  - Förvaltningslagen (2017:900)
  - Socialförsäkringsbalken (2010:110)
  - Socialtjänstlagen (2001:453)
  - Lag med särskilda bestämmelser om vård av unga (LVU)
  - Skatteförfarandelagen (2011:1244)
  - Lag om stöd och service till vissa funktionshindrade (LSS)
  - Utlänningslagen (2005:716)
  - Förvaltningsprocesslagen (1971:291)
- **Kunskapsbaserat svar** - chatboten svarar endast baserat på innehållet i de valda lagtexterna
- **Hämtar data direkt från Riksdagen** - garanterar aktuell lagtext
- **Sökfunktion** som analyserar lagtexter och hittar relevanta avsnitt
- **Kategorifiltrering** - filtrera lagar efter rättsområde (Förvaltningsrätt, Socialrätt, Skatterätt, Migrationsrätt)
- **Agerar som erfaren jurist** - presenterar information på ett professionellt sätt
- **Transparent källor** - alla svar inkluderar länkar till källorna på Riksdagens webbplats

## 🚀 Kom igång

### Krav
- Node.js (version 16 eller senare)
- npm eller yarn

### Installation

1. Klona projektet:
```bash
git clone <repository-url>
cd learningplatform
```

2. Installera dependencies:
```bash
npm install
```

3. Starta utvecklingsservern:
```bash
npm run dev
```

4. Öppna webbläsaren och navigera till:
```
http://localhost:5173
```

### Bygga för produktion

```bash
npm run build
```

Byggda filer hamnar i `dist/` mappen.

### Förhandsgranska produktionsbygge

```bash
npm run preview
```

## 🎨 Design & UX

### Design-principer
- **Ren och professionell** design med fokus på användarvänlighet
- **Responsiv layout** - fungerar perfekt på mobil, surfplatta och dator
- **Tydlig navigation** mellan olika vyer och moduler
- **Visuell feedback** för användarinteraktioner
- **Färgschema** som är lättläst och professionellt

### Teknisk stack
- **React 18** - Moderna hooks och funktionella komponenter
- **Vite** - Snabb utvecklingsmiljö och byggprocess
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Moderna och vackra ikoner
- **LocalStorage API** - För att spara användarens progress

## 📋 Innehåll

### Ledarskapsutvecklingsprogram

Plattformen innehåller 6 moduler:

1. **Introduktion till Ledarskapsutveckling** (3 timmar)
2. **Kommunikation och Feedback** (4 timmar)
3. **Teamdynamik och Samarbete** (3.5 timmar)
4. **Förändringsledarskap** (4.5 timmar)
5. **Coachande Ledarskap** (3 timmar)
6. **Strategiskt Ledarskap och Vision** (4 timmar)

Varje modul innehåller:
- Lärandemål
- Förstudiematerial (artiklar, videos, podcasts)
- 3-6 dokument (presentationer, övningar, mallar, läsanvisningar)

### Notariechatbot

Chatboten ger tillgång till 8 svenska lagstiftningar organiserade i 4 kategorier:

**Förvaltningsrätt:**
- Förvaltningslagen (2017:900)
- Förvaltningsprocesslagen (1971:291)

**Socialrätt:**
- Socialtjänstlagen (2001:453)
- Socialförsäkringsbalken (2010:110)
- Lag om stöd och service till vissa funktionshindrade (LSS)
- Lag med särskilda bestämmelser om vård av unga (LVU)

**Skatterätt:**
- Skatteförfarandelagen (2011:1244)

**Migrationsrätt:**
- Utlänningslagen (2005:716)

## 🛠️ Anpassning

### Lägga till nya moduler (Ledarskapsprogram)
Redigera filen `src/data/coursesData.js` och lägg till nya modulobjekt i `coursesData`-arrayen.

### Lägga till nya lagstiftningar (Notariechatbot)
Redigera filen `src/data/legislationData.js` och lägg till nya lagobjekt i `legislationData`-arrayen. Varje lag ska innehålla:
- `id` - Unikt ID för lagen
- `name` - Fullständigt namn med årtal
- `shortName` - Kort namn för visning
- `url` - Länk till lagen på Riksdagens webbplats
- `description` - Kort beskrivning av lagens innehåll
- `category` - Rättsområde (Förvaltningsrätt, Socialrätt, Skatterätt, Migrationsrätt)

### Ändra färgschema
Uppdatera färgpaletten i `tailwind.config.js` under `theme.extend.colors`.

### Lägga till nya dokumenttyper
Lägg till nya typer i `documentTypes`-objektet i `src/data/coursesData.js`.

## 📱 Browser-stöd

Plattformen fungerar i alla moderna webbläsare:
- Chrome/Edge (senaste versionen)
- Firefox (senaste versionen)
- Safari (senaste versionen)

## 🤝 Bidra

Förslag och förbättringar välkomnas! Skapa gärna en issue eller pull request.

## 📄 Licens

Detta projekt är skapat som en MVP för en lärplattform.

---

**Skapad med ❤️ med React och Tailwind CSS**
