# Notariechatbot - Dokumentation

## Översikt

Notariechatboten är en specialiserad juridisk AI-assistent designad för notarier och juridiska yrkesverksamma. Chatboten ger tillgång till svenska lagtexter från Riksdagen och svarar endast baserat på den kunskap som finns i de valda lagtexterna.

## Funktioner

### 1. Lagvalsystem
- **Interaktiv lagval:** Användare kan välja vilka lagar chatboten ska ha tillgång till
- **8 lagstiftningar tillgängliga:**
  - Förvaltningslagen (2017:900)
  - Socialförsäkringsbalken (2010:110)
  - Socialtjänstlagen (2001:453)
  - Lag med särskilda bestämmelser om vård av unga (LVU)
  - Skatteförfarandelagen (2011:1244)
  - Lag om stöd och service till vissa funktionshindrade (LSS)
  - Utlänningslagen (2005:716)
  - Förvaltningsprocesslagen (1971:291)
- **Kategorifiltrering:** Filtrera lagar efter rättsområde

### 2. Sökfunktionalitet
- Hämtar lagtexter direkt från Riksdagens webbplats
- Cachar hämtade lagtexter för snabbare svar
- Analyserar användarfrågor med nyckelordssökning
- Returnerar relevanta avsnitt från lagtexterna
- Rankar resultat efter relevans

### 3. Chattgränssnitt
- Modern och professionell design
- Tydlig separation mellan användarmeddelanden och assistentsvar
- Stöd för markdown-liknande formatering
- Automatisk scrollning till senaste meddelandet
- Laddningsindikator under sökning
- Direkta länkar till källorna på Riksdagens webbplats

## Teknisk Implementation

### Arkitektur

```
src/
├── components/
│   └── NotaryChatbot.jsx      # Huvudkomponent för chatbot
└── data/
    └── legislationData.js      # Metadata för lagstiftningar
```

### Datastruktur

**legislationData.js** innehåller metadata för varje lag:

```javascript
{
  id: 'forvaltningslagen',
  name: 'Förvaltningslagen (2017:900)',
  shortName: 'Förvaltningslagen',
  url: 'https://www.riksdagen.se/sv/dokument-och-lagar/...',
  description: 'Grundläggande lag om förvaltningsmyndigheter...',
  category: 'Förvaltningsrätt'
}
```

### Sökalgoritm

Chatboten använder en förenklad RAG (Retrieval-Augmented Generation) approach:

1. **Query Processing:**
   - Konverterar användarfrågan till lowercase
   - Extraherar nyckelord (ord längre än 3 tecken)

2. **Document Retrieval:**
   - Hämtar eller använder cachad lagtext
   - Delar upp texten i paragrafer
   - Söker efter nyckelord i varje paragraf

3. **Relevance Scoring:**
   - Beräknar relevanspoäng baserat på antal träffar
   - Rankar paragrafer efter relevans
   - Väljer de 3 mest relevanta avsnitten per lag

4. **Response Generation:**
   - Presenterar relevanta avsnitt från varje lag
   - Inkluderar länkar till fullständiga lagtexter
   - Visar disclaimer om att svaren är automatiskt genererade

## Begränsningar i Nuvarande Implementation

### Frontend-Only Sökning
Den nuvarande implementationen använder enkel textsökning i frontend. Detta har begränsningar:

- **Enkel keyword matching:** Kan inte förstå kontext eller synonymer
- **Ingen semantisk sökning:** Kan inte matcha relaterade begrepp
- **CORS-begränsningar:** Hämtning av lagtexter från Riksdagen kan blockeras
- **Prestanda:** Sökning i stora dokument kan vara långsam i webbläsaren

### Förbättringsförslag

För produktion rekommenderas följande förbättringar:

## Integration med AI-Backend (Rekommenderat)

För att få en riktigt kraftfull juridisk assistent bör systemet integreras med en AI-modell. Här är två approaches:

### Approach 1: OpenAI API med RAG

```javascript
// Exempel på integration med OpenAI
async function askLegalQuestion(question, selectedLaws, lawContents) {
  const context = selectedLaws
    .map(lawId => {
      const law = legislationData.find(l => l.id === lawId);
      const content = lawContents[lawId];
      return `${law.name}:\n${content}`;
    })
    .join('\n\n');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `Du är en erfaren jurist specialiserad på svensk rätt.
                   Svara endast baserat på följande lagtexter.
                   Om information inte finns i lagtexterna, säg det tydligt.

                   Tillgängliga lagtexter:\n${context}`
        },
        {
          role: 'user',
          content: question
        }
      ],
      temperature: 0.3 // Låg temperatur för mer faktabaserade svar
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}
```

### Approach 2: Backend med Vektordatabas

För optimal prestanda och skalbarhet:

1. **Backend Setup:**
   - Node.js/Python backend
   - Lagra lagtexter i vektordatabas (Pinecone, Weaviate, eller PostgreSQL med pgvector)
   - Skapa embeddings av lagtexter med OpenAI eller sentence-transformers

2. **Sökprocess:**
   ```
   User Question → Generate Embedding → Vector Search →
   Retrieve Relevant Sections → Send to LLM → Format Response
   ```

3. **Fördelar:**
   - Semantisk sökning (förstår kontext och synonymer)
   - Snabbare svar
   - Kan hantera större mängder lagtexter
   - Bättre kvalitet på svar

### Approach 3: Lokal AI-modell

För känslig data som inte kan lämna servern:

- Använd lokala modeller som Llama 2, Mistral, eller svenska modeller
- Kör med Ollama eller LM Studio
- Behåller full datakontroll

## Säkerhet och Compliance

### Viktiga Överväganden

1. **Disclaimer:** Alltid inkludera tydlig information om att chatboten inte ersätter juridisk rådgivning
2. **Källhänvisning:** Visa alltid källor till informationen
3. **Dataskydd:** Logga inte känsliga frågor utan användarens samtycke
4. **Uppdateringar:** Implementera system för att automatiskt uppdatera lagtexter när de ändras
5. **Revision:** Spara alla svar för kvalitetskontroll och förbättring

## Användningsexempel

### Exempel 1: Fråga om Förvaltningslagen

**Användare:** "Vad säger förvaltningslagen om handläggningstider?"

**System:**
1. Söker i Förvaltningslagen (2017:900)
2. Hittar relevanta paragrafer om skyndsamhetskravet
3. Presenterar utdrag från § 9 om handläggning utan dröjsmål
4. Inkluderar länk till fullständig lagtext

### Exempel 2: Jämförelse mellan lagar

**Användare:** "Vad är skillnaden mellan LSS och Socialtjänstlagen när det gäller personlig assistans?"

**System:**
1. Söker i både LSS och Socialtjänstlagen
2. Hittar relevanta paragrafer i båda lagarna
3. Presenterar utdrag från båda sidan vid sida
4. Tydliggör källorna

## Vidareutveckling

### Möjliga Förbättringar

1. **Fler Lagstiftningar:**
   - Lägg till fler lagar (Brottsbalken, Processlagen, etc.)
   - Stöd för förarbeten och rättspraxis

2. **Avancerad Sökning:**
   - Sök över flera lagar samtidigt
   - Cross-referencing mellan lagar
   - Historisk lagtext (äldre versioner)

3. **Export-funktioner:**
   - Exportera konversationer till PDF
   - Skapa sammanfattningar
   - Citathantering för juridiska dokument

4. **Användarprofiler:**
   - Spara favoritlagar
   - Konversationshistorik
   - Anpassade inställningar

5. **Kollaboration:**
   - Dela konversationer med kollegor
   - Kommentarer och noteringar
   - Team-arbetsytor

6. **Mobil-app:**
   - Native iOS/Android app
   - Offline-åtkomst till lagtexter
   - Push-notifikationer för lagändringar

## Support och Bidrag

För frågor eller förslag:
- Skapa ett issue på GitHub
- Kontakta utvecklingsteamet
- Bidra med pull requests

## Licens och Användning

Lagtexterna hämtas från Riksdagens öppna databas och är allmän handling.
Chatbot-implementationen följer projektets licens.

---

**Viktig Information:**
Denna chatbot är ett verktyg för att snabbt hitta information i lagtexter.
Den ersätter inte professionell juridisk rådgivning och ska användas som
ett komplement till, inte ersättning för, juridisk expertis.
