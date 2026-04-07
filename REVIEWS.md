# Review Summary P2: IT2810-H25-T36

*Generated on 2025-11-12*

**Takk for at du leser tilbakemeldingene fra medstudentvurderingene!**
Vi vil gjerne høre din mening om de oppsummerte tilbakemeldingene. Bruk dette [spørreskjemaet](https://nettskjema.no/a/565641). Etter å ha svart på skjemaet har du mulighet til å være med i trekking av 3 gavekort á 200 kroner.

---

## Tilgjengelighet

**Tastaturtilgjengelighet rundt rating og filtrering**  
Det mest kritiske forbedringsområdet gjelder tastaturtilgjengelighet rundt rating- og filtreringsfunksjonaliteten. Ifølge Bob og Max43 er vurderings- og anmeldelsesområdet vanskelig å få fokus på via tastatur, og filtrering kan ikke brukes med tastaturet. Dette gjør siden mindre brukervennlig for tastaturnbrukere og kan påvirke opplevelsen og samsvar med WCAG. Forbedringer bør sikre at alle kontroller er fokuserbare i tab-navigasjonen og at rating og filtrering kan aktiveres via tastaturet, for eksempel via piltaster eller andre kjente tastatursnarveier, samt tydelige fokusindikatorer og riktig ARIA-merking. Involver tester for å verifisere dette på berørte sider.

Reviewer(s): [Bob](#tilgjengelighet-bob), [Max43](#tilgjengelighet-max43)

-------------------------

**Feil i overskriftsrekkefølgen og semantikk**  
Det andre identifiserte problemet handler om feil i overskriftsrekkefølgen og generell semantikk. Både Gia og Max43 peker på at heading-elementene ikke følger en riktig, nedadstigende hierarki, noe som gjør det vanskelig å navigere med skjermlesere. Dette påvirker lesbarhet og tilgjengelighet. For å avhjelpe bør man rette opp i headermen og sikre logisk H1–H6-hierarki og bruke semantiske seksjoner der det er hensiktsmessig. Man bør også inkludere automatiske tester i utviklingsprosessen for å fange opp slike problemer før lansering.

Reviewer(s): [Gia](#tilgjengelighet-gia), [Max43](#tilgjengelighet-max43)

-------------------------

**Mangler semantiske elementer på landingssiden**  
Et annet poeng gjelder manglende semantikk på landingssiden, hvor Kai kommenterer at HTML-strukturen i stor grad bruker div-er i stedet for semantiske elementer som section og article. Dette kan være en konsekvens av tredjepartskomponenter, men fører til mindre tydelig struktur for assistive teknologier og søkemotorer. Det påvirker lesbarheten og forståelsen av innholdet. Anbefal å omgjøre relevante seksjoner til semantiske elementer og opprettholde ARIA-merking der det er nødvendig, spesielt på landingssiden. Gjennomgang av komponenter og målrettet refaktorer bør gjennomføre forbedringen.

Reviewer(s): [Kai](#tilgjengelighet-kai)

-------------------------

**Kontrastforbedring for clear all-knappen**  
Det fjerde problemet gjelder kontrast på knappen "clear all" og generelle kontrastnivåer i kontroller. Gia peker på behov for enda bedre kontrast på denne knappen for lesbarhet hos alle brukere. Dette påvirker lesbarhet og tilgjengelighet, spesielt for brukere med nedsatt syn. En løsning er å øke kontrastforholdet på knappen og andre kritiske kontroller, og vurdere å bruke WCAG-kompatible fargeparametere. Testing med Lighthouse og WCAG-sjekk kan verifisere at endringene har ønsket effekt.

Reviewer(s): [Gia](#tilgjengelighet-gia)

-------------------------

---

## Funksjonalitet

**Ufullstendig implementasjon av konto og brukerkontekst**

Det virker som konto- og innloggingsfunksjonaliteten ikke er ferdig implementert, noe som påvirker brukeropplevelsen. Kai peker spesielt på at placeholder login-knappen bør fjernes siden den ikke er implementert i første prototype. Bob påpeker at anmeldelser ikke er koblet til en bruker og at systemet i dag bare tillater rating uten kommentarer eller brukeridentitet. Eve understreker at det ikke finnes innlogging eller brukerkontoer, noe som begrenser troverdighet og sosial interaksjon. Max43 nevner at konto-funksjonaliteten ikke er implementert og at ReadMe kanskje ikke er oppdatert. Dette bør prioriteres ved å fjerne placeholder, implementere konto-funksjonalitet, koble anmeldelser til bruker og oppdatere dokumentasjonen. 

Reviewer(s): [Kai](#funksjonalitet-kai), [Uma45](#funksjonalitet-uma45), [Bob](#funksjonalitet-bob), [Eve](#funksjonalitet-eve), [Max43](#funksjonalitet-max43)

---

**Søk og filtrering – live oppdatering, persistens og sortering**

Søk og filtrering fungerer i utgangspunktet bra, men oppleves som mindre brukervennlig fordi resultatene ikke oppdateres live mens man skriver. Eve beskriver at man må trykke Enter for å få resultater, og at resultatene ikke returneres når man sletter tekst i søkefeltet. Val23 peker også på at årsfiltreringen kan være vanskelig å bruke og at sortering mangler. Gia44 framhever at filter-valgene bør caches for reload og at sortering også bør være tilgjengelig. Dette påvirker brukeropplevelsen og skalerbarheten; forslag inkluderer live-søk, persistente filtervalg og innføring av sortering. 

Reviewer(s): [Eve](#funksjonalitet-eve), [Val23](#funksjonalitet-val23), [Gia44](#funksjonalitet-gia44)

---

**Dark mode – tilgjengelighet og plassering**

Dark mode-knappen er oppfattet som vanskelig tilgjengelig fordi den er gjemt bak innstillingsmenyen, noe som gjør det kronglete å finne. Dette reduserer rask tilgang til en viktig brukerinnstilling og kan påvirke brukeropplevelsen for de som ofte skifter mellom moduser. En løsning er å flytte bryteren inn i headeren eller gjøre den tilgjengelig via en klart markert kontroll. Systemet støtter både dark og light mode, men plasseringen hindrer effektiv bruk. 

Reviewer(s): [Val23](#funksjonalitet-val23)

---

**Not Found-feil ved sideoppdatering**

Gia44 rapporterer om "Not Found The requested URL was not found on this server" når man laster siden på nytt, noe som bryter brukerflyten. Dette kan skyldes serverkonfigurasjon eller ruteproblemer mellom frontend og backend. For å avbøte dette bør man sikre riktig server-ruting eller implementere fallback-sider og mer robust håndtering av siden ved geninnlasting. 

Reviewer(s): [Gia44](#funksjonalitet-gia44)

---

**Bilder i frontend – behov for lagring i database**

Max43 påpeker at bildene som tilhører filmene ligger i frontend-koden og ikke i databasen. Dette gjør det lite fleksibelt i produksjon og hindrer en enkel oppdatering eller endringer uten å måtte rekonstruere frontend. En løsning er å flytte bildene til databasen eller en ekstern lagringsløsning slik at innholdet kan oppdateres uten ombygging av frontend. 

Reviewer(s): [Max43](#funksjonalitet-max43)

---

## Design og utforming

**Responsivitet og mobiltilpasning**
Flertallet av reviewerene peker på at designet fungerer bra på større skjermer, men mangler ordentlig responsivitet i denne iterasjonen. Problemer inkluderer at hovedgriden ikke er sentrert og har ujevne marger, at sidebaren mangler fleksibilitet og legger seg bak innholdet i mobilversjon, og at bildet på filmens informasjonsside er venstrestilt i mobil. Dette påvirker brukervennligheten og lesbarheten på små skjermer. Forslagene som ble nevnt er å implementere bedre responsive breakpoints, justere grid- og marginoppsettet slik at innhold sentreres, og sikre at sidebaren ikke overlapper eller dekkes av innhold samt at bildene tilpasses mindre skjermer.

Reviewer(s): [Kai](#design-og-utforming-kai), [Bob](#design-og-utforming-bob), [Val23](#design-og-utforming-val23), [Uma45](#design-og-utforming-uma45), [Gia](#design-og-utforming-gia), [Gia44](#design-og-utforming-gia44), [Eve](#design-og-utforming-eve), [Max43](#design-og-utforming-max43)

--------------------

**Spacing og marginer mellom venstresiden og resten av innholdet**
Gia og Gia44 peker på mye tomrom på venstre side hvor filtre og søk ligger, samt behovet for padding/margin mellom filmkardene og skjermen. På større skjermer oppleves dette som ubalansert og kan gjøre layouten mindre effektiv, og på mindre skjermer kan elementene overlappe hverandre. Anbefalingen er å bruke sentrering (f.eks. mx-auto) og justere padding/margin slik at filtrene og innholdet har bedre plass og bedre forhold seg imellom. Denne justeringen bes om for å få en mer harmonisk og konsistent layout på tvers av skjermstørrelser.

Reviewer(s): [Gia](#design-og-utforming-gia), [Gia44](#design-og-utforming-gia44)

--------------------

**Kommentar-/anmeldelsessekjon mangler**
Bob påpeker at det mangler et kommentarfelt eller en anmeldelsesseksjon under hvert filmkort. Dette ville bidra til økt brukerengasjement og innhold på siden. Inkludering av en enkel kommentar-/vurderingsfunksjon per film er derfor et tydelig forbedringspunkt som kan vurderes for å styrke brukerinvolvering.

Reviewer(s): [Bob](#design-og-utforming-bob)

--------------------

**Filtrering – statisk vs infinite scroll**
Bob foreslår at filtreringen kunne vært statisk slik at brukeren ikke trenger å bla opp hver gang man filtrerer; hvis teamet velger å beholde en sideløsning i stedet for uendelig rull, passer det med hvordan filtreringen allerede er implementert. Dette er en UX-justering som kan forbedre betjeningen av filtrering om man beholder eller endrer på måten filtreringen skjer på.

Reviewer(s): [Bob](#design-og-utforming-bob)

--------------------

---

## Bruk av kunstig intelligens

Manglende KI-dokumentasjon i prosjektet
Det er manglende dokumentasjon av kunstig intelligens (KI) i prosjektet, særlig i README og kommentarer. Flere avsenderne peker på at KI ikke er deklarert, og at KI kan være brukt uten at arbeidsprosess eller verktøy blir tydelig beskrevet. Dette gjør det vanskelig å peke ut hvordan KI har blitt brukt og hvilke standarder eller metoder som ligger til grunn. Offentliggjøring av KI-bruken vil bidra til bedre åpenhet, sporbarhet og vedlikehold av prosjektet. Anbefalingene som kommer frem er å legge ved en tydelig deklarasjon av KI-bruk i README eller kildekoden, beskrive arbeidsprosessen og verktøy som er brukt, og vurdere å generere eller forbedre tester for å synliggjøre KI-bruken.

Reviewer(s): [Kai](#bruk-av-kunstig-intelligens-kai), [Bob](#bruk-av-kunstig-intelligens-bob), [Val23](#bruk-av-kunstig-intelligens-val23), [Uma45](#bruk-av-kunstig-intelligens-uma45), [Gia](#bruk-av-kunstig-intelligens-gia), [Gia44](#bruk-av-kunstig-intelligens-gia44), [Eve](#bruk-av-kunstig-intelligens-eve), [Max43](#bruk-av-kunstig-intelligens-max43)

-----------------------------

Utydelig KI-bruk i kodebasen og behov for merking
Et annet problem er at KI-bruken ikke er tydelig i koden og at det mangler merking av hvilke deler som er KI-generert. Gia44 påpeker at det ikke går å se i hvor stor grad KI er brukt i koden, og Max43 gir konkrete eksempler som seed.ts som virker KI-generert og peker på behovet for å dokumentere hvilke deler av koden som er KI-generert og hva KI er brukt til. Bob nevner også at noe av koden virker rotete og at det kunne være gunstig å etablere KI-standarder og klare retningslinjer for hvordan kodebasen struktureres i forhold til KI. Denne mangelen på synlighet utfordrer sporbarhet, vurdering av kvalitet og vedlikehold, og kan gjøre det vanskelig for sensorer å forstå arbeidsflyten. Forslagene innebærer å dokumentere hvilke deler som er KI-generert og hvorfor, innføre tydelig merking eller forklaring i koden, og inkludere KI-retningslinjer i README eller dokumentasjon for å forbedre struktur og transparens.

Reviewer(s): [Bob](#bruk-av-kunstig-intelligens-bob), [Gia44](#bruk-av-kunstig-intelligens-gia44), [Max43](#bruk-av-kunstig-intelligens-max43)



---

## Bærekraft

**Mediebehandling og bildeoptimalisering for bærekraft og ytelse**
Flere tilbakemeldinger peker på at bildehåndteringen ikke er helt konsekvent. Bildene ser ut til å være lagret lokalt i frontend-prosjektet, noe som kan gjøre første lasting tregere og kan føre til lasting av bilder som aldri vises. Det mangler tydelige dokumentasjoner av hvilke vurderinger som ble gjort for bildeoptimalisering, datalagring og caching. Dette kan føre til unødvendig datatrafikk og mindre forutsigbar ytelse. Forslagene inkluderer å dokumentere bærekraftsvurderinger i README, vurdere bildekomprimering og størrelseskapping, caching-strategier og eventuelle service workers, samt å sikre at bildeoptimaliseringen er konsekvent i hele appen. Gruppen har allerede gjort positive tiltak som WebP-optimalisering, automatisk resizing og lazy loading i enkelte deler, men disse bør gjøres mer konsistent og dokumentert.

Reviewer(s): [Kai](#b-rekraft-kai), [Bob](#b-rekraft-bob), [Val23](#b-rekraft-val23), [Uma45](#b-rekraft-uma45), [Gia](#b-rekraft-gia), [Gia44](#b-rekraft-gia44), [Eve](#b-rekraft-eve), [Max43](#b-rekraft-max43)


**Manglende dokumentasjon av bærekraftbeslutninger**
Dette temaet handler om manglende eksplisitte bærekraftbeslutninger i prosjektets dokumentasjon. README forklares av enkelte som mangel på forklaring på bærekraft—valgene som ble tatt mangler tydelig støtte eller begrunnelse. Til tross for at små bærekraftstiltak er implementert, oppleves valgene som standardvalg med liten omtale av bærekraft. Dette gjør det vanskelig å vurdere og videreutvikle bærekraft-perspektivet i prosjektet. Forslagene er å dokumentere hvilke bærekraftstiltak som er implementert (for eksempel bildekomprimering, lazy loading av fonter, databruk og caching) og å beskrive hvilke valg og begrunnelser som ligger bak. Det anbefales å oppdatere README eller opprette en egen dokumentasjonsfil for bærekraft slik at fremtidige bidragsytere forstår intensjonene.

Reviewer(s): [Kai](#b-rekraft-kai), [Val23](#b-rekraft-val23), [Gia](#b-rekraft-gia), [Gia44](#b-rekraft-gia44), [Eve](#b-rekraft-eve)



---

## Tekniske valg

**Mangel på dokumentasjon og begrunnelse for teknologivalg**  
Det er vanskelig å få oversikt over teknologivalgene fordi prosjektet mangler tilstrekkelig dokumentasjon som forklarer hvorfor bestemte verktøy og rammeverk er valgt, og hvordan de henger sammen utover det som er tydelig i koden. Kai, Bob og Eve peker på fraværet av forklaringer rundt hvilke teknologier som brukes, hva de bidrar med og hvorfor de er valgt. Dette gjør det krevende å vurdere om arkitekturen er skalerbar, og hvordan komponentene samhandler. En tydelig dokumentasjon av teknologivalg, samt en innføring i hvordan ulike deler av stacken samhandler, vil gjøre prosjektet lettere å vurdere. Forslagene innebærer å legge til en oppdatert dokumentasjon/README som beskriver valg, konfigurasjon og dataflyt.

Reviewer(s): [Kai](#tekniske-valg-kai), [Bob](#tekniske-valg-bob), [Eve](#tekniske-valg-eve)

---

**Mangel på caching og caching-strategi**  
Flere kritikere påpeker at prosjektet mangler en gjennomtenkt caching-strategi, noe som fører til unødvendig gjentatt datahenting og potensielt mye unødvendig nettverkstrafikk etter hvert som appen vokser. Dette gjelder både frontend-logikken og hvordan data hentes via GraphQL, der responser ikke utnyttes av caching-mekanismer. Dette blir sett på som en svakhet i ytelse og skalerbarhet. Forslagene inkluderer å innføre en felles cache-løsning, for eksempel TanStack Query eller Apollo Client caching, og å vurdere delt state eller en felles cache for å redusere duplisert nettverkstrafikk. Implementering av caching forventes å forbedre responsivitet og effektivitet i applikasjonen.

Reviewer(s): [Val23](#tekniske-valg-val23), [Uma45](#tekniske-valg-uma45), [Gia](#tekniske-valg-gia), [Gia44](#tekniske-valg-gia44), [Max43](#tekniske-valg-max43)

---

**Autentisering og sikkerhet i appen**  
Bob påpeker at autentisering og brukerdata håndteres på en måte som kan være upålitelig og sikkerhetsmessig uakseptabel: brukere lagres i localStorage og passord/token lagres i databasen uten hashing eller bruk av tredjeparts autentisering. Dette representerer en potensiell sikkerhetsrisiko og potensielt dårlig praksis for autentisering. Forbedringer anbefales å innføre sikrere mekanismer for autentisering, som hashed passord og en verifisert autentiseringsflyt (for eksempel JWT og/eller tredjeparts autentisering), samt en tydeligere policy for hvor brukerdata lagres og hvordan tokens håndteres. Dette vil styrke sikkerheten og gjøre løsningen mer robust.

Reviewer(s): [Bob](#tekniske-valg-bob)

---

**Landing.tsx bør deles opp og optimaliseres**  
Uma45 peker på at Landing.tsx har mange useState-kroker og kunne hatt bedre struktur, noe som gjør koden mindre vedlikeholdbar og mer tungvint å lese. Dette tyder på behov for å bryte opp komponenten i mindre, gjenbrukbare deler og vurdere ytelsesoptimaliseringer som muliggjør bedre vedlikehold. Det foreslås også å vurdere bruk av React.memo for å redusere unødvendige re-renders. En slik refaktor vil bedre lesbarhet og vedlikeholdbarhet, spesielt når funksjonaliteten vokser.

Reviewer(s): [Uma45](#tekniske-valg-uma45)

---

**Apollo-klientkonfigurasjon mangler eller er tom**  
Max43 observerer at apollo.ts-filen ser ut til å være tom, noe som indikerer at klientkonfigurasjon eller caching ikke er satt opp ennå. Dette kan føre til at delene av GraphQL-klienten ikke fungerer som forventet og hindrer implementering av caching eller andre klient-side optimaliseringer. En gjennomgang og fullføring av Apollo-klient-konfigurasjonen, inkludert caching-innstillinger, vil bidra til bedre ytelse og en mer komplett frontend-arkitektur.

Reviewer(s): [Max43](#tekniske-valg-max43)

---

**Npm-warnings på grunn av utdaterte frontend-avhengigheter**  
Kai påpeker at installasjonen av frontend mappen utløste flere npm-advarsler knyttet til utdaterte avhengigheter (rimraf og inflight). Dette indikerer at enkelte teknologier ikke er oppdatert, noe som kan skape sikkerhets- og kompatibilitetsproblemer. Anbefalingen er å oppdatere avhengigheter, kjøre npm audit og rydde opp i utdaterte pakker (for eksempel oppgradere rimraf til nyere versjoner og vurdere alternativer for inflight). Dette vil bidra til en mer stabil og sikker utviklings- og kjøremiljø.

Reviewer(s): [Kai](#tekniske-valg-kai)

---

---

## Kodekvalitet

Bedre organisering av GraphQL-/datahentinglogikk og opprydding i kodebase
Det foreligger et behov for bedre organisering av GraphQL-relatert kode og datahenting, både på frontend og backend. I frontend blir alle gql-queries og fetching-funksjoner samlet i én mappe, noe som gjør det vanskelig å finne og gjenbruke spesifikke deler; det foreslås å dele opp etter bruksområde (for eksempel filmer og genres) og å skille typedefs, gql-queries og funksjonelle fetchere. På backend-siden nevner Eve at resolver-filen samler all GraphQL-logikk på ett sted, noe som gjør den lang og mindre oversiktlig. En tom Apollo.ts i queries-mappen ble også påpekt og kan fjernes hvis den ikke brukes. Dette påvirker lesbarhet og vedlikeholdbarhet, og forbedringer her vil gjøre det enklere å navigere og utvide systemet.

Reviewer(s): [Bob](#kodekvalitet-bob), [Eve](#kodekvalitet-eve), [Max43](#kodekvalitet-max43)

--------------------------------------------------

Manglende etablering av hooks og utils for gjenbruk
Et annet viktig forbedringsområde er manglende etablering av hooks og utility-funksjoner for gjenbruk. Uma45 foreslår å opprette en egne hooks-mappe for tilpassede hooks og en utils-mappe for hjelpefunksjoner, mens Eve peker i tillegg på fraværet av slike strukturer som begrenser modularitet. Dette påvirker vedlikehold og lesbarhet fordi mye logikk blir tett koblet til individuelle komponenter. En slik etablering vil gjøre frontend-koden mer konsistent og enklere å vedlikeholde over tid, og UI-komponenter kan gjøres mer generiske og gjenbrukbare.

Reviewer(s): [Uma45](#kodekvalitet-uma45), [Eve](#kodekvalitet-eve)

--------------------------------------------------

Noen filer er for lange og trenger splitting
Flere filer oppleves som for lange og kunne deles opp i mindre enheter. Gia44 påpeker dette på frontend, mens Eve peker på backend-resolveren som også er lang og sammenfattet. Lange filer reduserer lesbarhet og gjør det vanskeligere å få oversikt over ansvar og logikk. For å bedre modularitet og vedlikehold bør man splitte opp lange filer i logiske enheter og vurdere å trekke ut forretningslogikk til separate tjenester eller utility-filer.

Reviewer(s): [Gia44](#kodekvalitet-gia44), [Eve](#kodekvalitet-eve)

--------------------------------------------------

Kodingkvalitet og TypeScript-praksis (linting og bruk av any)
Det ble observert manglende strenghet i koding og TypeScript-praksis, spesielt relatert til linting og bruk av any. Gia peker på at linting viser mange any-typer, noe som underminerer formålet med TypeScript. Dette påvirker vedlikeholdbarhet og kvalitet siden uklar typebruk kan føre til feil og gjøre samarbeid vanskeligere. Forbedringer bør inkludere bedre overholdelse av lint-regler, å erstatte any med tydelige typer og generelt styrke TypeScript-praksisen i prosjektet.

Reviewer(s): [Gia](#kodekvalitet-gia)

--------------------------------------------------

Konsistens i styling: Tailwind og MUI
Det ble nevnt blanding av Tailwind-klasser og Material-UI (MUI), noe som kan skape forvirring og redusere konsistensen i UI. Val23 anbefaler å velge en stiltilnærming og avklare valget for å unngå kompleksitet. Dette påvirker gjenkjennbarhet og vedlikehold av UI-komponenter, og en anbefaling er å velge enten Tailwind eller MUI og refaktorere der det gir mening.

Reviewer(s): [Val23](#kodekvalitet-val23)



---


# Original Feedback

## Tilgjengelighet

<a id="tilgjengelighet-kai"></a>
**Reviewer Kai:**

> Applikasjonen viser generelt god oppmerksomhet på tilgjengelighet. Alle bilder har alternativ tekst, og det er god bruk av ARIA-labels der det er nødvendig. Testing med verktøy som Lighthouse og WAVE gir også gode tilbakemeldinger, noe som indikerer at flere sentrale tilgjengelighetskrav er ivaretatt.
> 
> Samtidig er det områder hvor koden kunne vært mer semantisk. HTML-strukturen benytter i stor grad <div>-elementer der mer hensiktsmessige semantiske elementer som <section> og <article>. Jeg antar at dette delvis kan skyldes bruk av tredjepartskomponenter, men spesielt på landingssiden er dette tydelig.

<a id="tilgjengelighet-bob"></a>
**Reviewer Bob:**

> Nettsiden har generelt god tilgjengelighet. Man kan stort sett navigere rundt med tastaturet med unntak av ting som rating/review som er litt vanskelig, samt at det ikke er mulig å applye filtrering. Man kan derimot gå inn på alle sidene. Det er brukt mye bra semtantisk html, og gruppen har tatt i bruk mui sine komponenter i stor grad, noe som har godt implementert semantisk html. Smart å legge ansvaret til noe som allerede er ferdig. Bra:\)\)

<a id="tilgjengelighet-val23"></a>
**Reviewer Val23:**

> Gruppa har gjort mye riktig med tanke på tilgjengelighet, ikonknappene har aria-labels og filmgridet eksponerer kortene som ARIA-lister. Hovedsiden ligger i en sematisk <Main> Det er mulig å navigere gjennom siden ved bruk av kun tastatur og eventuelle valg blir uthevet. Ved kjøring av google lighthouse scorer siden høyt på tilgjengelighet \(99\) 

<a id="tilgjengelighet-uma45"></a>
**Reviewer Uma45:**

> Applikasjonen scorer 99 i tilgjengelighet på Lighthouse, 100 i performance og 91 i SEO. Dette viser at gode valg er tatt!
> 
> Semantisk HTML med main-element, korrekt heading-hierarki og role="list" er på plass. ARIA-attributter som aria-label, aria-hidden og aria-labelledby brukes riktig. Tastaturnavigasjon fungerer utmerket med tydelige fokusindikatorer og Material-UI sin innebygde støtte. Alle bilder har beskrivende alt-tekst og lazy loading.
> 
> Material-UI sikrer WCAG-kompatible farger. Rating-komponenter og loading-states er tilgjengelige for skjermlesere. Accessibility-tester i MovieCard.test.tsx validerer fokusering og ARIA-attributter.

<a id="tilgjengelighet-gia"></a>
**Reviewer Gia:**

> Tilgjengeligheten er god og MUI komponentene har allerede mange innebygde aria-labels. Da dere bruker MUI komponenter er mye av tilgjengeligheten allerede løst/innebygd, noe som er en stor fordel. Det er også innført alt tekst til bildene som vises. Dere får en ganske god score på google lighthouse med tanke på tilgjengelighet \(95/100\), men får to spesifikke ting dere kan forbedre.
> - Dere trenger enda mer kontrast på f.eks "clear all" knappen deres \(se vedlegg\)
> - Feil hierarkisk header \(se vedlegg\)

<a id="tilgjengelighet-gia44"></a>
**Reviewer Gia44:**

> Dere har god bruk av aria-labels som er bra. Applikasjonen er lesbar og har god kontrast. Applikasjonen bruker for det meste semantisk HTML, men mangler noen landmark regions. Tastaturnavigasjonen hadde jeg ingen problem med, og jeg kunne ikke finne noen problemer med den i koden.

<a id="tilgjengelighet-eve"></a>
**Reviewer Eve:**

> Nettsiden er godt tilrettelagt for tilgjengelighet. Navigering med tastatur fungerer svært godt, og det er enkelt å bevege seg gjennom grensesnittet ved hjelp av Tab og Enter. Alle interaktive elementer gir tydelig visuell feedback, slik at brukeren alltid vet hvor i UI-en man befinner seg. Samlet sett gir dette en intuitiv og tilgjengelig brukeropplevelse som følger anbefalte retningslinjer for universell utforming.

<a id="tilgjengelighet-max43"></a>
**Reviewer Max43:**

> Det virker det ikke var mulig å komme seg til filtrene via markursurfing som burde ordnes. Kunne heller ikke gi rating med piltastene. Ellers fungerte det fint å navigere med piltastene på siden. Å bruke skjermleser fungerte fint for siden, og bildene/knappene hadde tekst som kunne leses opp slik at man kunne forstå hva det var.
> 
> Google Lighthouse ga en 98/100 på tilgjengelighet som er veldig bra, eneste den pekte på var at "heading elements not in a sequentially descending order", noe som kan gjøre det vanskeligere å navigere med piltastene

---

## Funksjonalitet

<a id="funksjonalitet-kai"></a>
**Reviewer Kai:**

> Siden er veldig oversiktelig med komponenter som gir god funksjonalitet. Komponentene samarbeider bra, noe som gir en god brukeropplevelse. Spesielt funksjonen fra darkmode til light er en spesielt godt gjennomført funksjonalitet, der ikke bare bakgrunn, men komponenter og tekst også endrer farge. Funksjonaliteten rundt filtrering er også godt gjennomført, der gruppene har utfordret seg utover kravene. Siden er også laget for å håndtere store datamengder gjennom pagination og vil derfor kunne skaleres opp.
> 
> Dette er et veldig godt gjennomført prosjekt og forbedringspunktene er kun pirk men: 
> - Gruppen burde fjernet placeholder knappen for login, da denne ikke er implementert og innleveringen er første prototype av siden. 
> - Settings knappen kunne også vært en nedtrekksmeny/toggleknapp i stedet for å føre til egen side da denne kun har en innstilling.

<a id="funksjonalitet-bob"></a>
**Reviewer Bob:**

> Gruppen har med de fleste elementer man forventer å finne på en side for filmer. De har søk, filtrering, rating og pagination. Jeg liker spesielt godt hvordan dere har løst filtrering, kom ikke på noe mer med filtrering jeg hadde ønsket å ha med annet enn enda flere \(feks lengde på film\).
> 
> Selv om det viktigste kunne det vist mer kompetanse å gå for noe vanskeligere implementasjoner av funksjonalitet. Feks infinite scroll istedenfor sider og continuous search \(enten at du refetcher mens du skriver i søkefeltet, eller at du feks gir en preview på et par filmer som kommer opp som "recommendations" under søkefeltet\). 
> 
> I tillegg er det ikke brukere som gjør at reviews ikke er koblet opp mot en bruker, samtidig som en review bare er å gi en rating fremfor å kunne legge til en faktisk kommentar også. Savner dette.
> 
> Alt i alt god funksjonalitet og det vikgiste er med.

<a id="funksjonalitet-val23"></a>
**Reviewer Val23:**

> - Filtreringen er løst på en god måte, det er mulig å kombinere flere filtere og søk samtidig og de fungerer som forventet. Litt vrient å bruke årsfiltreringen da det er lett å bomme på riktig år. 
> - Reviews vises frem i form av stejrner og er oversiktlig og godt gjennomført. Det er mulig å legge igjen sin egen review og ratingen justeres deretter. Det er ikke mulig å legge igjen en kommentar i review. 
> - Når man hovrer over en film vises tittel, år og rating, fint løst da det gjør fremvisningen mer ryddig og minner om en strømmeside.
> - Darkmode/lightmode knappen er gjemt bort bak en innstillingsknapp som gjør det krunglete å finne frem til den, skulle gjerne hatt den i headeren isteden!
> - Søking fungerer som forventet men resultater dukker ikke opp mens man søker og man blir alltid nødt til å gjennomføre søket. I tillegg når man sletter tekst fra søkefeltet dukker ikke resultatene automatisk opp igjen. 
> - Konto-ikon knappen fungerer ikke \(antar at dette implementeres\)
> 
> Generelt en del som fungerer bra, men mangler en del på brukervennligheten når det kommer til å finne frem og navigere på siden. Løsningen virker skalerbar og ser ut som den vil fungere for store dataset. 
> 

<a id="funksjonalitet-uma45"></a>
**Reviewer Uma45:**

> Filtrering, sortering og pagination løsningen med flere sider med filmer funker bra! God funksjonalitet som viser forståelse av hva en bruker vil når man skal finne en film å se. Utover dette er det lite funksjonalitet, jeg kan se filmene og legge inn egne ratings. Dette blir litt for enkelt utover hva som hadde vært forventet av en profesjonell applikasjon. "Account" knappen oppe til venstre fungerer ikke, mulig funksjonalitet som er tenkt å legge til men ikke utført enda. Dette burde da kanskje kommet tydeligere frem. 

<a id="funksjonalitet-gia"></a>
**Reviewer Gia:**

> Gruppen har valgt en relativ enkel applikasjon der brukeren kan utforske or gi ratings på filmer. Det er en søkefunksjon med filtrering men er dessverre ingen måte å sortere søke resultatet som man vil f.eks alfabetisk \(Z-A, og ikke bare A-Z\). Gruppen bruker MongoDB som er egnet for skalerbarhet. Brukeropplevelsen er bra men skulle ønske det var mulighet for infinite scroll istedenfor sider \(dette er personlig preferanse\), fordi jeg føler resultatet er så lite før jeg må bla til neste side igjen. Ellers ser applikasjonen ganske profesjonell ut og utformingen er som forventet sammenlignet med lignende nettsider. Jeg synes applikasjonen gruppen har valgt å utvikle til nå er relativ enkelt og hadde likt mer funksjonalitet enn det er nå som for eksempel ved å kunne kommentere på en film. Det kunne også vært interessant og presentere elementene i ulike karuseller basert på sjanger \(se vedlegg\) som andre kjente applikasjoner.

<a id="funksjonalitet-gia44"></a>
**Reviewer Gia44:**

> De interaktive elementene fungerer godt og gir en god brukeropplevelse. Elementene er presentert på en god måte og når man trykker på en film så får man mer informasjon om filmen og kan gi dem en rating. Det er søke- og filtreringsfunksjoner som fungerer. Det er delt inn i sider slik at det bare kommer et visst antall filmer om gangen. Dette gir en god brukeropplevelse og er skalerbart.
> 
> Forbedringer:
> -	Filtreringsfunksjonen fungerer bra, men jeg ville anbefalt å prøve å gjøre det slik at hvis noen sjangere ville gitt 0 resultat etter å ha blitt valgt så er det ikke mulig å velge dem. 
> -	Når man laster inn siden på nytt på alle andre sider en hjemmesiden så får man «Not Found The requested URL was not found on this server. Apache/2.4.58 \(Ubuntu\) Server at it2810-36.idi.ntnu.no Port 80»
> -	Dere kunne vurdert å implementere sorteringsmuligheter
> -	Valg blir ikke lagret når man laster inn siden på nytt, dere burde cache noen av valgene som filtervalg.
> 

<a id="funksjonalitet-eve"></a>
**Reviewer Eve:**

> Applikasjonen har grunnleggende interaktiv funksjonalitet som søk, filtrering og visning av detaljer for hvert objekt. Søkesystemet fungerer korrekt, men oppdateres ikke live; brukeren må trykke "Enter" for å få resultatene. Dette gjør at opplevelsen føles mindre responsiv sammenlignet med moderne profesjonelle applikasjoner som ofte viser søkeresultater løpende mens man skriver. Samtidig reduserer dette antall kall mot databasen, noe som kan være et bevisst valg for ytelse og skalerbarhet.
> 
> Filtreringsfunksjonen er godt implementert og lar brukeren få søkeresultater etter relevante kriterier som utgivelsesår, rating og sjanger. Brukergrensesnittet gir også mulighet til å bytte mellom light og dark mode, noe som bidrar til en mer fleksibel og personlig brukeropplevelse.
> 
> Applikasjonen har også paginering, som gjør det mulig å navigere gjennom store resultatsett uten at alle data lastes samtidig. Dette er en viktig funksjon for skalerbarhet og ytelse, og det bidrar til at brukeropplevelsen ikke blir tung eller treg når datasettene vokser.
> 
> Det er mulig å gi rating på filmer, men siden det ikke finnes innlogging eller brukerkontoer, er vurderingene ikke knyttet til en identitet. Dette begrenser både troverdighet og muligheten for sosial interaksjon. Applikasjonen mangler også sorteringsfunksjonalitet, som ville vært nyttig for å forbedre navigasjon og overblikk over søkeresultater.
> 
> Alt i alt fungerer de interaktive elementene på et grunnleggende nivå og gir en brukbar opplevelse, men flere løsninger som live-søk, sortering og kobling til brukerkontoer kunne gjort opplevelsen mer profesjonell og engasjerende.

<a id="funksjonalitet-max43"></a>
**Reviewer Max43:**

> Dere har fått lagt til en del funksjonalitet som søk og filtrering av filmer og muligheten for å klikke seg inn på en film for å se mer informasjon og legge ved en rating. Søkefunksjonen er fin, man trenger ikke å være 100% presis for å få opp det man ser etter.
> 
> Det virker som "Account" ikke er implementert enda, det skjer iallefall ingenting når jeg klikker of Account.tsx er tom. Jeg tror kanskje ReadMe-en deres ikke er helt oppdatert? Hadde vært fint å få inn account funksjonaliteten til neste levering :\)
> 
> Databasen bruker paginering som er veldig bra, dette gir god skalerbarhet for nettsiden. Samtidig så ligger alle bildene som hører til filmene inne i frontend, dette burde flyttes til databasen. Når man kjører en side i production mode kan ikke filene bli endret, dermed må man kompilere siden på nytt hver gang man legger til en film

---

## Design og utforming

<a id="design-og-utforming-kai"></a>
**Reviewer Kai:**

> Komponentene individuelt er veldig pene, fargepalett og layout er pent og fungerer fint sammen på pc-skjerm. Det er tydelig at gruppen har brukt tid på design.
> 
> Et forbedringspunkt er responsivt design da det er flere mangler på dette området. 
> Dette skyldes trolig at komponentene er hentet fra tredjeparts bibliotek og mangler å bli tilpasset sidens størrelse og utforming. Eksempler her er at:
> - Hovedgriden ikke er sentrert / har ikke lik margin på begge sider.
> - Sidebaren har ikke fleksibilitet og legger seg bak innholdet i mobilversjon
> - På siden for informasjon om enkelt film er bildet venstresentrert på mobil. 

<a id="design-og-utforming-bob"></a>
**Reviewer Bob:**

> Jeg syns designet funker ganske bra og er ryddig. Igjen liker jeg spesielt hvor sømløst filtrering føles design messig. film-kortet fremheves når man holder musepekeren over noe som gjør det lett for brukere å se hva man gjør + få litt ekstra info. Selve film-siden er også ryddig og har med det viktigste. Savner derimot et kommentarfelt/review section hvor folk kan skrive sine egne kommentarer under. 
> 
> Savner derimot kanskje at filtrering kunne vært static så man slipper å bla helt opp hver gang man vil filtrere, men hvis dere går for løsningen med sider fremfor infinite scroll kan det funke som dere allerede har gjort.
> 
> Det var ingen krav om responsivitet, men kommenterer likevel på at det ikke er responsivt design i denne innleveringen. Dette burde fikses på til siste innlevering.
> 
> Fargetemaene passer godt og light og darkmode endrer farger på en fin måte. Eneste er at man mister bakgrunnsfarger på komponenter, noe som gjør at det er litt inconsistencies. Ellers bra!

<a id="design-og-utforming-val23"></a>
**Reviewer Val23:**

> - Kortene på nettsiden er konsekvente og av lik størrelse, det er nok luft og det holdes stilrent ved å skjule informasjon frem til brukeren hovrer over et kort. Kan vurdere om man skal vise frem mer enn 3 filmer per rad for å unngå at kortene blir veldig store. Det største problemet med kortene er at i mobil-versjon sklir alle kortene over søk/filtrering og er altfor store!
> - Fargene som brukes er enkle og behaglige og minner om de brukt på typiske film-nettsteder. Fargene er konsekvente og fungerer som forventet både i light og darkmode. 
> - Bildene som brukes popper veldig fint i darkmode og er generelt sett skalert på en god måte. Noen titler blir kappet i fremvisningen, men når man trykker seg inn på filmen får man et fullt bilde. 
> - Det er god plass til de ulike komponentene på siden og knapper er generelt sett godt skalert. 
> - Detaljsiden er oversiktlig og tar opp en god andel av skjermen som forventet. Både på nettsiden og i mobil versjon er det ikke mulig å trykke seg vekk fra denne uten å returnere til hovedsiden. 
> - Font er ganske standard og enkel å lese.
> 
> Generelt sett er løsningen visuelt god og har tydelige farger, font og nok "luft". Største forbedringspotensiale er på mobil hvor løsningen enda ikke fungerer som forventet da kort blir skyvd over andre komponenter og skader brukervennligheten. 
> 
> 

<a id="design-og-utforming-uma45"></a>
**Reviewer Uma45:**

> Bruken av tema of farger fungerer fint, og applikasjonen er godt stylet og designet. Responsiviteten er ikke like bra på mobil, her kunne gruppen lagt inn mer spesifisitet i koden for å organisere elementene bedre. 
> 
> På selve movie-cards komponenten så ser bildene ut til å være noe for store for kortet de er plassert i, og for mange av film plakatene er ikke hele synlig. Funksjonaliteten for å gå fra side til side nederst på skjermen er også plassert litt vel langt nede, denne kunne hatt noe padding fra bunnen av skjermen.

<a id="design-og-utforming-gia"></a>
**Reviewer Gia:**

> Applikasjonens design er ganske bra og ser profesjonelt ut, men dette gjelder kun for større skjermer da den ikke er responsive. Applikasjonen er ikke egnet for mobil i denne iterasjonen og elementer vises oppe hverandre \(se vedlegg\). Dersom personen har en wide monitor, blir spacingen \(markert med rød linje\) mellom venstre elementene \(search og filter\) og visning av filmene veldig stor som gjør at det ser unaturlig ut \(se vedlegg\). En rask fiks er å sette mx-auto da dere bruker tailwind.
> Jeg liker veldig godt hvordan card komponenten for filmene er når man hoverer over en film, dette ser skikkelig bra ut. Gode valg av farger på både dark og light mode.

<a id="design-og-utforming-gia44"></a>
**Reviewer Gia44:**

> Det er mye bra med det estetiske, men det har også noe forbedringspotensial. Fremstillingen av de forskjellige filmene er moderne og ser visuelt bra ut. Valget av farger er bra, og elementene står godt i kontrast med hverandre. Muligheten til å velge mellom light og dark mode er også et godt valg. På hjemmesiden er det mye tomrom på venstre siden hvor filtre og søkefeltet er. Det er også plasser hvor det kunne vært lagt til padding eller margin som for eksempel mellom bilde av filmene på hjemmesiden og høyre siden av skjermen. Det er også problemer med resposivt design. På hjemmesiden så overlapper filmene med filter og søkefunksjonen på mindre skjermstørrelser. \(se bilde\)

<a id="design-og-utforming-eve"></a>
**Reviewer Eve:**

> Nettsiden har et enkelt og tydelig design som gjør det lett å navigere. Knappene gir god visuell feedback ved interaksjon, og elementene er generelt godt plassert, med søkefelt og filtrering på venstre side og filmer presentert på høyre side. Dette skaper en logisk og oversiktlig layout som er intuitiv for brukeren. Navbaren er enkel og funksjonell, noe som styrker navigasjonen ytterligere.
> 
> Når det gjelder fleksibilitet, fungerer designet godt på store skjermer, men det har begrenset tilpasning for smalere skjermer. Elementer kan overlappe hverandre når vinduet krymper, og på mobile enheter blir nettsiden praktisk talt ubrukelig. 
> 
> Fargevalg, fonter og marger er konsistente og bidrar til et rent og ryddig visuelt uttrykk, men forbedringer i responsivitet vil gjøre brukeropplevelsen mer universell og tilgjengelig på ulike enheter.

<a id="design-og-utforming-max43"></a>
**Reviewer Max43:**

> Designet er ryddig og oversiktlig, valget av farger \(spesielt for dark mode\) og font passer godt til temaet om filmer. Boksene for filtrering og søking er fint plassert, men jeg tror det hadde vært lurt å ha mer margin mellom filmene og høyre side av skjermen, filmene lengst til høyre ender opp veldig tett inntil kanten og scroll baren.
> 
> Det ser ikke ut som siden endrer seg særlig med skjermstørrelse annet enn at filmkortene blir mindre, kunne vært lurt her å endre hvor ting er plassert \(sorteringen øverst for eksempel\)

---

## Bruk av kunstig intelligens

<a id="bruk-av-kunstig-intelligens-kai"></a>
**Reviewer Kai:**

> Så langt jeg kan se har gruppen ikke lagt ved dokumentasjon eller forklaring på KI i prosjektet verken i readme eller kommentarer. Det kan være at KI ikke er benyttet, men jeg legger merke til enkelte kjennetegn som ofte oppstår i KI-generert kode, som for eksempel lite beskrivende variabelnavn \(som m og s\). Gruppen har et sterkt prosjekt og viser god innsats, men det er vanskelig å peke på hvordan KI kunne vært utnyttet mer effektivt uten en tydelig deklarasjon av arbeidsprosess og eventuelle verktøy som er brukt. Dette burde legges ved.

<a id="bruk-av-kunstig-intelligens-bob"></a>
**Reviewer Bob:**

> Det er ingen dokumentasjon på bruk av kunstig intelligens. Det er noen steder som er noe rotete som skrevet over hvor det kunne vært gunstig å spørre KI for standarder og hvordan det er best å strukturere kodebasen. Akkurat nå er det litt rotete og ikke alltid like lett å skjønne hva som skjer hvor.

<a id="bruk-av-kunstig-intelligens-val23"></a>
**Reviewer Val23:**

> Gruppa har ikke kommentert bruk av KI i README og det kommer ikke frem i noen annen dokumentasjon. Kan anbefale å generere eller forbedre tester i fremtiden da dette er komplisert på egenhånd. 

<a id="bruk-av-kunstig-intelligens-uma45"></a>
**Reviewer Uma45:**

> Står minimalt i README om bruk av AI, så vanskelig å kommentere på.

<a id="bruk-av-kunstig-intelligens-gia"></a>
**Reviewer Gia:**

> Det er ikke dokumentert noe om KI i prosjektet, men et forslag til hva dere kunne ha brukt KI til er f.eks å generere dokumentasjon fortløpende og se gjennom dette er korrekt senere.

<a id="bruk-av-kunstig-intelligens-gia44"></a>
**Reviewer Gia44:**

> Det er ikke dokumentert i README hvordan KI er brukt i prosjektet. Når jeg ser på koden klarer jeg heller ikke å se i hvor stor grad KI er blitt brukt. Ki har mange gode bruksområder som for å lage testdata, lage tester og optimalisere kode for å nevne noen. Jeg ville vurdert å bruke KI til disse formålene.

<a id="bruk-av-kunstig-intelligens-eve"></a>
**Reviewer Eve:**

> Det ser ikke ut til at gruppen har dokumentert bruk av generativ KI i prosjektet, og det fremgår heller ikke om det er brukt i utviklingen. Et område hvor KI kunne vært nyttig er for eksempel generering eller optimalisering av bilder for filmene, eller forslag til grafiske elementer. Det ville vært nyttig med dokumentasjon på hvordan og hvorfor slike verktøy eventuelt ble brukt, slik at det tydeliggjør prosjektets valg og arbeidsflyt.

<a id="bruk-av-kunstig-intelligens-max43"></a>
**Reviewer Max43:**

> Det står ingenting om KI i readme filen, men ting som seed.ts ser veldig KI-generert ut. Pass på å dokumentere hvilke deler av koden som er KI generert og hva KI er brukt til slik at sensor vet :\)

---

## Bærekraft

<a id="b-rekraft-kai"></a>
**Reviewer Kai:**

> Gruppen har i stor grad tatt hensyn til bærekraft i løsningen sin. Dette kommer blant annet til syne ved at applikasjonen som standard benytter mørk modus, noe som kan redusere energiforbruk på enkelte skjermer og samtidig gir brukeren mulighet til å bytte til lys modus ved behov. Videre henter applikasjonen kun et begrenset antall filmer av gangen gjennom paginering, og denne logikken håndteres på server-siden. Dette reduserer unødvendig datatrafikk og bidrar til bedre ytelse og mindre ressursbruk.
> 
> Bildene ser ut til å være lagret lokalt i frontend-prosjektet, noe som kan være effektivt for rask ressurslevering, men kan gjøre første lasting treigere. Ved oppskalering er det derfor mulig at bilder på siden må lastes selv om de aldri skal vises for brukeren. Gruppen med fordel dokumentert tydeligere hvilke vurderinger som er gjort knyttet til bildeoptimalisering, datalagring og andre bærekraftstiltak som caching.
> 
> Alt i alt fremstår løsningene gjennomtenkte, og med litt mer dokumentasjon av prosess og valg ville bærekraftsarbeidet vært enda tydeligere.

<a id="b-rekraft-bob"></a>
**Reviewer Bob:**

> Gruppen har light og darkmode og bruker farger som gir hensiktsmessig ressursforbruk. Det ser derimot ut som det fetches to ganger når det egt bare trenger å hentes én gang. Ser heller ingen løsning på bilder, feks som å cappe på en gitt størrelse, noe som kanskje kunne vært en bedre ide. Gruppen populater også sin egen database, noe som gjør det lett å holde kontroll på data, men det ser ikke ut til å være beskrevet noe sted hvordan denne dataen blir kontrollert \(feks med bildestørrelse\). 

<a id="b-rekraft-val23"></a>
**Reviewer Val23:**

> I README forklares det ikke hvordan valg er tatt med hensyn på bærekraft. Implementasjonen til gruppa ser genrelt sett ut som det er tatt standardvalg med liten tanke på bærekraft, her kan gruppa vurdere om de skal kompriere bilder, lazy-loade fonter og kanskje justere databruk \(eller kommentere den\). 

<a id="b-rekraft-uma45"></a>
**Reviewer Uma45:**

> Bildehåndteringen er godt utført med WebP-konvertering via Sharp-biblioteket til 80% kvalitet, automatisk resize til 700px bredde, og lazy loading på alle filmbilder. Fallback-bilder sikrer god brukeropplevelse ved feil. GraphQL henter kun nødvendige felt og paginering laster bare 15-20 filmer om gangen, noe som reduserer dataoverføring betydelig. Responsivt grid tilpasser seg skjermstørrelse.
> 
> Code splitting er bra, med React.lazy\(\) for alle sider. Noe som reduserer initial bundle-størrelse. Dark mode reduserer strømforbruk på OLED-skjermer og tema-preferanser lagres kun lokalt. Systemfonter brukes gjennom Material-UI, som unngår eksterne nedlastinger.
> 
> Forbedringspunkter er mangel på HTTP-caching headers og ingen API-komprimering. Data hentes på nytt ved hver forespørsel uten caching-strategi. Service workers for offline-funksjonalitet kunne også vært nyttig.

<a id="b-rekraft-gia"></a>
**Reviewer Gia:**

> Gruppen har lite dokumentasjon og det er vanskelig å vite hvilke beviste valg de har tatt mtp. bærekraft. Men som jeg kan se bruker gruppen GraphQL på en måte som begrenser dataoverføring. De har også implementert en dedikert søke knapp slik at den kun fetcher når man har skrevet ferdig og eksplisitt trykker på søk.

<a id="b-rekraft-gia44"></a>
**Reviewer Gia44:**

> Dere har ikke skrevet noe om README så vet ikke helt hvordan gruppen har jobbet med bærekraft. Det er fortsatt valg som har blitt gjort som tyder på at gruppen har tenkt på bærekraft. Dere lagrer bilder på WEBP format som er bedre komprimert enn for eksempel JPEG. Dere har implementert darkmode som i teorien kan være mer bærekraftig enn lightmode. Dere har også lazyloading av bilder og async som gir bedre ytelse, men dette er noe inkonsekvent. Hvis dere bruker caching mer vil dette også hjelpe mot å være mer bærekraftig.

<a id="b-rekraft-eve"></a>
**Reviewer Eve:**

> Prosjektet viser enkelte tiltak som kan knyttes til bærekraft, selv om dette ikke er dokumentert eksplisitt. Søkeløsningen er designet slik at resultater ikke oppdateres live, noe som reduserer antall kall til backend og dermed potensielt sparer ressurser. Brukergenererte reviews lagres lokalt i storage, noe som begrenser behovet for gjentatte API-kall. Alle filmer har tilknyttede bilder, men det er uklart om bildene er optimalisert for filstørrelse eller lasting. Samlet sett er det noen gode praktiske valg, men prosjektet kunne hatt nytte av mer bevisst dokumentasjon og flere tiltak som tydelig viser fokus på bærekraftig webutvikling, for eksempel lazy loading, optimalisering av media eller energieffektive komponenter.

<a id="b-rekraft-max43"></a>
**Reviewer Max43:**

> Gruppen har implementert dark mode som sparer strøm på OLED-skjermer, pagineringen sørger for at mindre data blir hentet fra databasen som sparer båndbredde. Mtp bilder så er det igjen ikke en effektiv løsning å ha de inne i public mappen i frontend.

---

## Tekniske valg

<a id="tekniske-valg-kai"></a>
**Reviewer Kai:**

> Teknologivalgene viser modenhet og faglig nysgjerrighet. Gruppen tar i bruk React på en god måte, og benytter gode tredjepartskomponenter. Bruken av avanserte verktøy som Cypress og coverage-testing tyder på at gruppen behersker teknologier utover pensum, noe som er imponerende. 
> 
> Likevel gjør dette at prosjektet er vanskelig å vurdere da prosjektet inneholder få kommentarer og lite dokumentasjon. Jeg kunne spesielt ønsket en forklaring rundt de ulike teknologiene som går uttover pensu, hvilke som er brukt, hvordan og hvorfor.
> 
> Også: Ved installasjon av frontend mappen oppstod flere npm-advarsler knyttet til utdaterte avhengigheter, noe som indikerer at enkelte teknologier ikke er oppdatert: 
> npm warn deprecated rimraf@3.0.2: Rimraf versions prior to v4 are no longer supported
> npm warn deprecated inflight@1.0.6: This module is not supported, and leaks memory. Do not use it. Check out lru-cache if you want a good and tested way to coalesce async requests by a key value, which is much more comprehensive and powerful.
> 

<a id="tekniske-valg-bob"></a>
**Reviewer Bob:**

> Fravær av dokumentasjon gjør det vanskelig å se hvilke teknologier gruppen har brukt så kan være jeg overså noen, men det virker som dere bruker mui for å hente ferdiglagede komponenter og graphql, apollo og mongodb for backend/api. Det er også brukt localstorage for caching.
> 
> Løsningene funker, men kunne vært noe mer gjennomtenkt. Feks virker det som det er planlagt å ha brukere, men at disse lagres i localstorage og passord/token lagres i databasen fremfor uten å bruke verken hashing eller andre tredjeparts løsninger for autentisering. Dette kunne bidrat til å løfte prosjektet noe.
> 
> Samtidig virker det som ract blir brukt på en hensiktsmessig og god måte, blant annet med bruk av useEffect på filtrering og søk.  

<a id="tekniske-valg-val23"></a>
**Reviewer Val23:**

> - Gruppa bruker React Router og Material UI som holder strukturen ryddig og oversiktlig. Ferdige komponenter og felles temastyring gir et godt og skalerbart valg.
> - State blir håndtert ved bruk av lokale useState/useEffect for hver siden som gir en indikasjon på at gruppa har god forståelse på bruk av React for henting av data. Data hentes lokalt for hver visning så her kan man vurdere om man skal bruke en felles cache eller delt state for å hente data når det navigeres på siden.
> - React Querey brukes ikke for caching så det virker som API-responser aldri blir gjebrukt? Kan føre til mye duplisering av nettverkstrafikk i lengden og er en mindre skalerbar løsning.

<a id="tekniske-valg-uma45"></a>
**Reviewer Uma45:**

> Prosjektet bruker moderne og solide teknologivalg som er industristandard.
> Frontend er bygget med React 19, Material-UI for komponenter, TailwindCSS for styling, React Router for navigasjon og Vite som build-tool. Backend kjører Apollo Server for GraphQL, Express, Mongoose for MongoDB og TypeScript for type-sikkerhet. Dette er gode valg for moderne webutvikling.
> 
> State-håndteringen er enkel og passende med React Context API for global state som dark/light mode, og useState for lokal state i komponenter. Ingen Redux eller Zustand, noe som holder koden enkel for et prosjekt av denne størrelsen.
> 
> React-koden følger beste praksis med riktig bruk av useEffect med cleanup og dependency arrays, useMemo for ytelse, custom hooks og god feilhåndtering. Noen komponenter som Landing.tsx har mange useState og kunne vært delt opp, og React.memo mangler for å unngå unødvendige re-renders.
> 
> Caching er den største svakheten. Data hentes på nytt ved hver forespørsel uten dedikert caching-strategi. GraphQL og paginering er riktig implementert, men et bibliotek som React Query hadde gitt bedre ytelse med automatisk caching.
> Arkitekturen med klar separasjon mellom frontend og backend, GraphQL som API-lag og TypeScript på begge sider er profesjonelt gjennomført og skalerer godt. Totalt sett viser prosjektet solid forståelse av moderne webutvikling.

<a id="tekniske-valg-gia"></a>
**Reviewer Gia:**

> Gruppen bruker MUI UI component library og tailwind med allerede ferdig bygde UI komponenter. Dette synes jeg er et godt valg fordi det gjør utviklingen av UI mye mer effektivt. De bruker Apollo server og GraphQL og Mongoose i backend. Gruppen burde også vurdere å bruke TanStack query for caching. De viser god forståelse i React ved bruk av state og props.

<a id="tekniske-valg-gia44"></a>
**Reviewer Gia44:**

> For frontend state management bruker dere useState og useEffect som fungerer helt fint. Som det er nå bruker dere ikke caching, jeg ville anbefalt dere å bruke TanStack eller Apollo Client for caching. Det er bra at dere bruker lazy loading av bilder. Dere har en god struktur for feilhåndtering.

<a id="tekniske-valg-eve"></a>
**Reviewer Eve:**

> Basert på package.json-filene for frontend og backend, ser det ut til at prosjektet bruker moderne og relevante teknologier. Frontend benytter React 19 med TypeScript, Tailwind CSS og MUI for komponenter og styling. React Router DOM håndterer navigasjon, og det finnes støtte for testing via Vitest og Cypress. Dette viser at gruppen har valgt et solid rammeverk og biblioteker som er vanlige i profesjonelle applikasjoner. State management ser ut til å være håndtert gjennom React Context API \(eller lokal state\), noe som er tilstrekkelig for prosjektets omfang.
> 
> Backend bruker Express, Apollo Server med GraphQL, samt Mongoose for datamodellering. I tillegg brukes standard sikkerhets og middleware løsninger som Helmet og CORS, samt verktøy som Sharp og Slugify for bildeservice og URL håndtering. Scripts viser at prosjektet har klare kommandoer for utvikling, bygging og seeding av databasen, noe som gir et ryddig oppsett.
> 
> Selv om teknologivalgene er gode, mangler dokumentasjon som forklarer begrunnelsen bak valgene og hvordan de ulike komponentene samhandler. Dette gjør det vanskelig å vurdere om løsningene er optimalisert for skalerbarhet, caching eller ytelse.

<a id="tekniske-valg-max43"></a>
**Reviewer Max43:**

> Dere har valgt GraphQL og Apollo som api løsning, og MongoDB for selve databasen i backend. I frontend \(annet enn systemet for bilder\) så virker alt fint, med paginering og korrekt bruk av GraphQL, det er en apollo.ts fil men den er tom \(?\), backend har an ApolloServer. Ser dere har lastet inn den originale dataen via en seed fil \(json\) som er en fin løsning for å fylle databasen fort når man allerede har data som kan sendes.
> 
> Jeg kunne ikke finne noen konfigurasjon om caching, så det burde dere se på hvis dere ikke har lagt det til enda, så ikke backenden henter ting på nytt hvis klienten ber om det samme igjen.
> 
> God bruk av react state for å holde orden på de ulike variablene på for eksempel Landing pagen.

---

## Kodekvalitet

<a id="kodekvalitet-kai"></a>
**Reviewer Kai:**

> Prosjektet er solid strukturert med ryddig mappeorganisering og god bruk av komponenter og state. Gruppen har tydelig sterk teknisk forståelse og trygghet i React. Navngiving og struktur er gode, men koden fremstår tidvis kompleks og kunne med fordel vært supplert med flere kommentarer og en mer utfyllende README. Dette ville gjort prosjektet enklere å følge og vedlikeholde for andre utviklere.

<a id="kodekvalitet-bob"></a>
**Reviewer Bob:**

> Kodebasen har en god grunnleggende sturktur med pages, komponenter og graphql separat, samt backend og frontend separat. Dette gjør det lettere å finne det man leter etter. Innad i disse filene kan det derimot oppleves som noe rotete. Feks er alle queries i gql og fetching funksjoner i samme mappe. Disse kunne vært fordelt etter bruksområde \(movies og genres separat feks\) og at typedefs/gql queriesog funksjonelle fetching funksjoner er separat.  Det kunne også noen steder vært brukt custom hooks, feks på fetchMoviesPage som ligger under en useEffect. Dette gjør at dere kutter mye kode og gjør det generelt mer lesbart. Dere bruker samtidig props på en god måte og sender data mellom parent og child på en god måte.
> 
> Alt i alt brukes react på en god måte, men kunne vært noe bedre når det kommer til lesbarhet. 

<a id="kodekvalitet-val23"></a>
**Reviewer Val23:**

> - Prosjektet til gruppa følger standard praksis for React-struktur, det deles inn i pages, komponenter, api, types, themes osv. Generelt sett best practice og gjør det enkelt å navigere frem og tilbake i filstrukturen. 
> - God navngivning som er konsekvent og enkle å tyde, komponenter ligger alle separert og i egne filer med definerte typer. Det gjør det enkelt å få oversikt når det etterhvert blir mange komponenter.
> - Koden er ryddig og det er utfyllende kommentarer der det er nødvendig \(om logikken er noe utydelig eller komplisert\)
> - Noe rar kombinasjon av tailwind klasser og MUI, kanskje bestemme seg for en for å unngå komplikasjoner og forvirring?

<a id="kodekvalitet-uma45"></a>
**Reviewer Uma45:**

> Mappestrukturen er logisk med god separasjon mellom frontend og backend. Components, pages, types og api-mapper følger React-konvensjoner. Testing er satt opp med Cypress for end-to-end testing og Vitest for unit tests. Navngivingen er konsistent med PascalCase for komponenter og beskrivende prop-navn som ratingAvg og imgCover. TypeScript brukes godt med tydelige interfaces.
> 
> Komponentene er modulære og gjenbrukbare, som MovieCard med props interface. Imports er organiserte, formatering er konsistent med Prettier og ESLint, og det er god feilhåndtering med fallback for bilder og fokustilstander for tilgjengelighet.
> 
> Muligheter for forbedring er å legge til hooks-mappe for custom hooks og utils-mappe for hjelpefunksjoner. UI-komponentene kunne også vært mer abstrakte og gjenbrukbare.

<a id="kodekvalitet-gia"></a>
**Reviewer Gia:**

> Prosjektet er ganske tydelig strukturert og navngivningen er logisk og er intuitivt. Det er lett å navigere og finne seg frem selv for en tredje parts person, det gjør det en del lettere å se hva som faktisk foregår og gjør vedlikehold enkelt.
> Kvaliteten på koden er ikke like god, f.eks følger de ikke linting og viser en ikke så god forståelse i typescript. Når linting kjøres \(npm run lint\) kan man se at det har blitt brukt mange "any" types som går mot det å bruke typescript i det hele tatt.
> Ellers er kodekvaliteten god og mappestrukturen er enkel å navigere. Det som er bra er at mange av komponentene blir gjenbrukt.

<a id="kodekvalitet-gia44"></a>
**Reviewer Gia44:**

> Dere har en ryddig mappestruktur med en egen mappe for frontend og backend. Dere har også egne mapper for components, pages osv.. Noen filer er litt lange og kunne blitt delt inn i mindre filer. Dere bruker PascalCase for komponenter og er konsis som er bra, fere bruker camelCase for funksjon og her er dere også konsis så langt jeg kan se som er bra. Dere har god gjenbruk av komponenter som gjør det mer ryddig og effektivt.

<a id="kodekvalitet-eve"></a>
**Reviewer Eve:**

> Prosjektet har en ryddig struktur, og koden fremstår konsistent, men mye av logikken er samlet direkte i komponenter og sider på frontend. Dette gjør koden oversiktlig på kort sikt, men begrenser gjenbruk og modularitet. Navngivingen er konsekvent og beskriver funksjonen til filer og komponenter på en intuitiv måte, men fraværet av egne hooks eller utility mapper gjør at funksjonalitet som kunne vært gjenbrukt, ligger tett koblet til komponentene.
> 
> På backend er situasjonen tilsvarende. Resolver filen samler all GraphQL logikk for filmer, reviews og fremtidige brukere på ett sted, noe som gjør filen lang og mindre oversiktlig. En mer skalerbar løsning ville vært å dele opp resolverne i separate filer per funksjonalitet og opprette egne service eller utility filer for forretningslogikk. Dette ville gjort koden enklere å navigere, mer modulær og i tråd med “single responsibility” prinsippet.
> 
> Helhetlig holder prosjektet god standard på kodekvalitet og struktur, men flytting av logikk ut av komponenter og sider, samt bedre separasjon av backend funksjonalitet, vil styrke gjenbruk, lesbarhet og langsiktig vedlikehold.

<a id="kodekvalitet-max43"></a>
**Reviewer Max43:**

> Prosjektet er ryddig satt opp i mapper, ting er navngitt på en konsistent måte og innholdet passer med navnet på filen. I queries mappen ligger den en apollo.ts fil som er tom, den kan vel da kanskje fjernes med mindre den skal brukes senere.
> 
> Fint med tester for MovieGrid og MovieCard. Bra bruk med komponenter for ting som header, filter panelet og moviegrid.
> 
> Dere bruker Tailwindcss som er en fin måte forenkle kodebasen og unngå en rekke .css filer.

---


---

**Takk for at du leste tilbakemeldingene!**
Husk å fylle ut [https://nettskjema.no/a/565641]!
