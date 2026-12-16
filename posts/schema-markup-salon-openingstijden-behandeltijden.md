---
title: "Schema markup salon: behandeltijden in het zoekresultaat"
slug: schema-markup-salon-openingstijden-behandeltijden
date: "2026-12-16"
excerpt: "Met schema markup vertel je Google als salon precies wanneer je open bent en welke behandelingen op welke dagen kunnen. Met voorbeelden voor je site."
image: "/images/blog/schema-markup-salon-openingstijden-behandeltijden.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Google", "Website"]
cluster: "vindbaarheid"
---

Iemand zoekt op een dinsdagavond om half negen naar een wimperstudio in de buurt. Ze ziet jouw salon in de resultaten, maar nergens staat of je morgenavond open bent, en al helemaal niet of je dan wimpers doet of alleen nagels. Ze klikt door naar de volgende salon, waar het wel in één oogopslag te zien is.

Wat Google over je openingstijden weet, haalt het uit een paar bronnen: je bedrijfsprofiel, de tekst op je site en de gestructureerde gegevens in de code van je site. Dat laatste heet schema markup. Voor een salon is schema markup de manier om Google in vaste, onmiskenbare termen te vertellen wie je bent, waar je zit, wanneer je open bent, en welke behandelingen op welke tijden kunnen.

Dit artikel gaat alleen over die schema markup: het type BeautySalon, je openingstijden, afwijkende tijden en aparte behandeltijden. Je krijgt voorbeelden die je websitebouwer direct kan gebruiken, en je leest wat je beter weglaat.

**In het kort:**

- Schema markup is een stukje code dat Google in vaste termen vertelt wat voor zaak je bent en wanneer je open bent.
- Google gebruikt het om je bedrijfsgegevens beter te begrijpen, maar belooft niet dat het in de zoekresultaten verschijnt.
- De basis is één blok met je type, naam, adres, telefoon en openingstijden per dag.
- Doe je bepaalde behandelingen alleen op vaste dagen, dan geef je die een eigen afdeling met eigen tijden.
- Zet geen eigen reviewsterren in je markup. Google toont reviews die een bedrijf over zichzelf op de eigen site zet niet meer.

## Wat schema markup is, en wat het niet doet

Je site is geschreven voor mensen. Google kan die tekst lezen, maar moet raden wat "di t/m vr 9 tot 18" precies betekent, of dat "Studio Voorbeeld" een salon is of een fotostudio. Schema markup haalt dat raden weg. Het is een blok code, onzichtbaar voor je bezoekers, met dezelfde informatie in een woordenlijst die zoekmachines afspreken: schema.org.

Google schrijft in zijn eigen documentatie dat je met deze lokale bedrijfsgegevens onder andere je openingstijden en de verschillende afdelingen van een bedrijf kunt doorgeven. Dat is precies wat een salon nodig heeft.

Wat het niet doet: het is geen knop die je openingstijden zeker in beeld zet. Google zegt er zelf bij dat het niet belooft dat functies die gestructureerde gegevens gebruiken, in de zoekresultaten verschijnen. Je openingstijden in Google Maps en in het blok rechts in de resultaten komen voor een groot deel uit je bedrijfsprofiel. Schema markup zorgt dat je site hetzelfde zegt, in een taal die Google niet kan misverstaan. Het is een van de technische bouwstenen van [seo voor salons](/seo), naast je profiel en je teksten.

Hoe je bedrijfsprofiel zelf goed instelt, lees je in onze gids over het [Google-bedrijfsprofiel voor je beautysalon](/blog/google-bedrijfsprofiel-beautysalon). De regel is simpel: profiel en schema zeggen altijd precies hetzelfde.

## Het juiste type voor je salon

Elke markup begint met een type. Schema.org heeft binnen de groep gezondheid en schoonheid een aantal typen die voor jou relevant zijn:

- **BeautySalon** voor een schoonheidssalon of beautysalon.
- **NailSalon** voor een nagelsalon.
- **DaySpa** voor een salon die vooral wellness en massages biedt.

Doe je meerdere dingen, dan mag je volgens Google meerdere typen tegelijk opgeven, als lijst. Een salon met beauty en nagels zet dan beide typen in de code. Kies geen type dat niet bij je past, alleen omdat het in een template stond.

## De basis: één blok met je gegevens

Dit is het blok dat elke salon zou moeten hebben. Je websitebouwer zet het in de code van je homepage, in een script-blok van het type application/ld+json. Je vult je eigen gegevens in.

```json
{
  "@context": "https://schema.org",
  "@type": ["BeautySalon", "NailSalon"],
  "name": "Studio Voorbeeld",
  "url": "https://www.example.com",
  "telephone": "+31301234567",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Voorstraat 12",
    "postalCode": "3512 AK",
    "addressLocality": "Utrecht",
    "addressCountry": "NL"
  }
}
```

Drie dingen zijn hier belangrijk:

1. **Naam exact zoals in je profiel.** Geen extra woorden, geen andere schrijfwijze.
2. **Adres volledig.** Google vraagt om zoveel mogelijk adresgegevens: straat, postcode, plaats en land.
3. **Telefoonnummer met landcode.** Zo weet Google zeker dat het om een Nederlands nummer gaat.

## Openingstijden per dag

Aan dat blok voeg je je openingstijden toe. Dat doe je per groep dagen met dezelfde tijden. Tijden schrijf je als uren en minuten, en dagen in het Engels, zoals schema.org dat afspreekt.

### Voorbeeld: een salon met een koopavond

Neem een salon die dinsdag tot en met vrijdag van 9:00 tot 18:00 open is, op donderdag tot 21:00, en op zaterdag van 9:00 tot 16:00. In de markup ziet dat er zo uit:

```json
"openingHoursSpecification": [
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Tuesday", "Wednesday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  },
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Thursday",
    "opens": "09:00",
    "closes": "21:00"
  },
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Saturday",
    "opens": "09:00",
    "closes": "16:00"
  }
]
```

Maandag en zondag staan er niet in. Dat betekent: dicht. Wil je het expliciet maken, dan geeft Google aan dat je een dag als gesloten markeert door zowel de openings- als de sluitingstijd op 00:00 te zetten.

### Vakanties en feestdagen

Ben je twee weken dicht in de zomer, of tussen kerst en oud en nieuw? Dan voeg je een blok toe met een begin- en einddatum. Google noemt dit seizoenstijden en gebruikt daarvoor de velden validFrom en validThrough. Zonder die twee velden gelden de tijden het hele jaar.

```json
{
  "@type": "OpeningHoursSpecification",
  "opens": "00:00",
  "closes": "00:00",
  "validFrom": "2026-12-24",
  "validThrough": "2027-01-02"
}
```

Zet in je agenda een herinnering om dit blok elk jaar bij te werken. Een vakantie van vorig jaar die nog in je code staat, helpt niemand.

## Behandeltijden: als niet alles elke dag kan

![Behandeltijden: als niet alles elke dag kan](/images/blog/schema-markup-salon-openingstijden-behandeltijden-2.jpg)

Hier wordt het interessant voor salons. Veel salons doen niet elke behandeling op elke dag. De wimperstylist werkt alleen dinsdag en donderdag, de huidspecialist op woensdag en zaterdag. Voor de klant is dat cruciale informatie, en het past niet in één rijtje openingstijden.

Google biedt daarvoor afdelingen. Volgens de documentatie kun je bij een bedrijf met afdelingen, die elk hun eigen openingstijden of telefoonnummer hebben, per afdeling een apart element opnemen. Alles wat afwijkt van de hoofdzaak, zet je in die afdeling.

### Voorbeeld: wimpers alleen op dinsdag en donderdag

Stel dat je salon van dinsdag tot zaterdag open is, maar wimperbehandelingen alleen op dinsdag en donderdag van 12:00 tot 21:00 kunnen. Dan geef je de wimperstudio een eigen afdeling:

```json
"department": [
  {
    "@type": "BeautySalon",
    "name": "Studio Voorbeeld Wimpers",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Tuesday", "Thursday"],
        "opens": "12:00",
        "closes": "21:00"
      }
    ]
  }
]
```

Gebruik dit alleen als het echt klopt en als die behandeltijden vast zijn. Wisselen ze elke week, dan is je online agenda de plek voor die informatie, niet je markup. En noem de afdeling zoals je hem ook op je site en in je bedrijfsprofiel noemt.

Op je behandelpagina zelf zet je dezelfde tijden ook gewoon in de tekst. Markup en tekst moeten elkaar bevestigen. Begin je toch al aan een nieuwe site, kijk dan naar een [gratis website voor salons](/gratis-website): je kiest een ontwerp met je eigen naam erin, en vraagt bij het live zetten meteen om deze markup.

## Wat je beter weglaat

Schema markup is geen plek om te overdrijven. Drie dingen laat je weg:

- **Eigen reviewsterren.** Sommige templates bieden een veld voor een gemiddelde score. Google toont reviews die een bedrijf over zichzelf op de eigen site plaatst niet meer voor lokale bedrijven. Google adviseert die score alleen voor sites die reviews over andere bedrijven verzamelen. Je echte reviews horen in je bedrijfsprofiel, en daar bouw je ze op met [review management voor salons](/reviews).
- **Tijden die niet kloppen.** Zet nooit ruimere openingstijden in de code dan in je profiel of op je deur. Tegenstrijdige tijden zijn erger dan geen tijden.
- **Gegevens die nergens op je pagina staan.** Wat in de markup staat, moet ook voor bezoekers zichtbaar zijn op je site.

## Testen en controleren

Na het plaatsen controleer je of Google de markup kan lezen. Dat gaat in drie stappen:

1. **Rich Results Test.** Google noemt deze test zelf als de manier om je code te controleren. Plak je URL erin en kijk of er kritieke fouten zijn.
2. **Search Console.** Na een paar dagen zie je in Search Console of Google de gestructureerde gegevens op je site heeft gevonden, en of er fouten zijn.
3. **Vergelijk met je profiel.** Leg je markup naast je bedrijfsprofiel: naam, adres, telefoon en tijden moeten gelijk zijn.

### Wanneer je het aanpast

Markup is niet eenmalig. Pas hem aan bij elk van deze momenten:

- Je openingstijden veranderen, ook tijdelijk.
- Je gaat een nieuwe behandeling aanbieden op vaste dagen.
- Je verhuist of krijgt een nieuw telefoonnummer.
- Je gaat met vakantie of sluit rond de feestdagen.

Een vaste afspraak helpt: elke keer dat je je bedrijfsprofiel aanpast, pas je ook je markup aan. Zo lopen ze nooit uit elkaar. Dezelfde eenduidige gegevens helpen trouwens ook in AI-zoekmachines, zoals je leest in ons artikel over [vindbaar zijn in ChatGPT als salon](/blog/salon-vindbaar-chatgpt-ai-search).

## Checklist voor je websitebouwer

Je hoeft de code niet zelf te schrijven, maar je moet wel weten wat je vraagt. Stuur deze lijst mee als je het laat regelen, of loop hem na als je het zelf invult in een plugin:

1. Het type klopt met wat je doet, bijvoorbeeld BeautySalon, en er staat geen HairSalon of algemeen LocalBusiness meer in.
2. Naam, adres en telefoonnummer zijn letter voor letter gelijk aan je bedrijfsprofiel.
3. Elke dag van de week staat in een blok openingstijden, of is bewust weggelaten omdat je dan dicht bent.
4. Je koopavond of late avond staat er als apart blok in.
5. Vaste behandeltijden die afwijken, staan in een eigen afdeling met een herkenbare naam.
6. Er staat geen eigen gemiddelde reviewscore in de code.
7. De markup staat op je homepage, en bij meerdere vestigingen op elke vestigingspagina.
8. De Rich Results Test geeft geen kritieke fouten.

### Voorbeeld: wat je in één bericht vraagt

Concreet kan je bericht aan je websitebouwer zo kort zijn: "Wil je op de homepage schema markup plaatsen met type BeautySalon en NailSalon, onze gegevens uit het bedrijfsprofiel, de openingstijden uit de bijlage, en een aparte afdeling voor wimpers op dinsdag en donderdag van 12:00 tot 21:00? Graag zonder reviewscore. Stuur je me daarna de uitslag van de Rich Results Test?" Daarmee weet iedere bouwer wat er moet gebeuren, en kun jij het controleren.

Wil je daarnaast weten wat er verder op je site moet staan om gevonden te worden, zoals een pagina per behandeling, lees dan onze [tips om als schoonheidssalon vindbaar te worden in Google](/blog/schoonheidssalon-vindbaar-google-tips). En werk je in meerdere plaatsen, dan sluit dit aan op [stadspagina's voor je beautysalon](/blog/stadspaginas-beautysalon-ranken-per-stad), waarbij elke pagina zijn eigen markup krijgt.

## Veelgestelde vragen

### Moet ik zelf code kunnen schrijven om dit te doen?

Nee. Je websitebouwer of de beheerder van je site kan het blok plaatsen. Jij levert de gegevens: type, naam, adres, telefoon, openingstijden en eventuele behandeltijden. Gebruik je een websitebouwer met een plugin voor gestructureerde gegevens, dan vul je het vaak zelf in via een formulier.

### Zie ik mijn openingstijden direct in Google na het plaatsen?

Niet per se. Google leest de markup bij een volgend bezoek aan je site, en bepaalt zelf wat het toont. Je openingstijden in Maps komen vooral uit je bedrijfsprofiel. De markup zorgt dat je site daar niet mee in tegenspraak is.

### Kan ik prijzen van behandelingen in de markup zetten?

Schema.org kent daar velden voor, maar in de lijst van eigenschappen die Google voor lokale bedrijven ondersteunt, staat alleen een globale prijsklasse (priceRange), geen prijs per behandeling. Zet je prijzen dus vooral duidelijk op je behandelpagina's, waar klanten ze lezen.

### Wat als ik op meerdere adressen werk?

Dan krijgt elke vestiging een eigen pagina met een eigen markup-blok, met het adres en de tijden van die vestiging.

## Zo begin je

Schrijf vandaag op één A4 je gegevens op zoals ze in je bedrijfsprofiel staan: naam, adres, telefoon, openingstijden per dag, en de behandelingen die alleen op vaste dagen kunnen. Geef dat aan je websitebouwer met de voorbeelden uit dit artikel. Controleer na plaatsing met de Rich Results Test, en zet een jaarlijkse herinnering voor je vakantietijden.

Moet je site sowieso opnieuw? Bekijk de [gratis website voor salons](/gratis-website): je kiest een ontwerp met je eigen naam erin, en neemt deze checklist mee als je hem live laat zetten.
