# Labo 17

Zorg dat je de volgende folderstructuur volgt:

```
webtechnologie/
├─ labo-01/
│  ├─ oefening-01/
│  │  ├─ index.html
│  │  ├─ assets/
│  │  │  ├─ image-1.jpg 
│  │  │  └─ image-n.jpg 
│  │  ├─ css/
│  │  │   ├─ normalize.css
│  │  │   └─ style.css
│  │  └─ js/
│  │     └─ script.js
│  ├─ oefening-02/
│  └─ oefening-n/
├─ labo-02/
└─ labo-n/      
```

- Gebruik steeds JS modules om globale variabelen te vermijden (`<script type="module" src="./path/to/script.js"></script>`)
- Volg de [Coding Guidelines](https://webtechnologie.programmeren-ap.be/coding-guidelines)
- Maak voor elke oefening een aparte map. Volg de bovenstaande folderstructuur.

## Oefeningen DOM manipulatie

In deze oefeningen bouw je telkens een kleine pagina en pas je die daarna aan vanuit JavaScript. Werk steeds in twee stappen: eerst het juiste element **selecteren**, dan het element **lezen of aanpassen**.

### oefening 1: tekst lezen en plaatsen

#### leerdoelen

* een HTML-element selecteren op basis van tag en op basis van id
* de inhoud van een HTML-element lezen
* de inhoud van een HTML-element wijzigen

#### functionele analyse

De tekst van een alinea verschijnt in de console, en de titel van de pagina wordt vervangen door de tekst uit een variabele.

#### technische analyse

Voorzie in jouw HTML een `h1`-element met een id en als tekst "Hello world!", en daaronder een `p`-element met wat tekst.

**deel a: tekst lezen**

Selecteer het `p`-element op basis van zijn tag, lees de tekstinhoud uit en toon die in de console.

**deel b: tekst plaatsen**

Zet de tekst "Welkom op onze website" in een variabele. Selecteer de `h1` op basis van zijn id en gebruik die variabele om de inhoud van de titel aan te passen.

> Tip: je gebruikt in beide delen dezelfde eigenschap, `textContent`. Links van het `=`-teken schrijf je ermee, rechts lees je ermee.

#### voorbeeldinteractie

![voorbeeldinteractie deel a](./voorbeeldinteractie-tekstinhoud-lezen.png)

![voorbeeldinteractie deel b](./voorbeeldinteractie-tekst-plaatsen.png)

### oefening 2: attributen lezen

#### leerdoelen

* een HTML-element selecteren op basis van id
* attributen van een HTML-element lezen

#### functionele analyse

De waarde van het `src`-attribuut van een afbeelding wordt in de console getoond.

#### technische analyse

Voeg in jouw HTML een `img`-element toe met een id en een `src`-attribuut dat naar een afbeelding wijst. Je mag hiervoor een placeholder gebruiken, bijvoorbeeld `https://placehold.co/600x400?text=Hello+World`.

Selecteer het `img`-element op basis van zijn id, lees de waarde van het `src`-attribuut en toon die in de console.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-attributen-lezen.png)

### oefening 3: attributen wijzigen

#### leerdoelen

* een HTML-element selecteren op basis van id
* attributen van een HTML-element wijzigen

#### functionele analyse

De afbeelding op de pagina wordt vervangen door de afbeelding uit een variabele.

#### technische analyse

Voeg in jouw HTML een `img`-element toe met een id en een standaardbron, bijvoorbeeld `https://placehold.co/600x400?text=Hello+World`.

Maak een variabele `newSource` en geef die een nieuwe afbeeldings-URL, bijvoorbeeld `https://placehold.co/600x400?text=Nieuw`.

Selecteer het `img`-element op basis van zijn id en wijzig het `src`-attribuut naar de waarde van `newSource`. De afbeelding op de pagina verandert daardoor zodra je script loopt.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-attributen-wijzigen.png)

### oefening 4: stijlen aanpassen

#### leerdoelen

* een HTML-element selecteren op basis van class
* stijlen van een HTML-element wijzigen via de `style`-property
* stijlen van een HTML-element wijzigen via `classList`

#### functionele analyse

De opmaak van twee alinea's wordt vanuit JavaScript aangepast: eerst rechtstreeks via `style`, daarna via een class.

#### technische analyse

Voeg in jouw HTML twee `p`-elementen toe met elk een andere tekst en een andere class.

**deel a: rechtstreeks via `style`**

Selecteer de twee `p`-elementen op basis van hun class en geef ze elk een andere tekstkleur. Kies voor hex- of rgb-notatie.

**deel b: via `classList`**

Maak in jouw `style.css` een class `highlight` die een achtergrondkleur en een vette tekst instelt.

Voeg die class vanuit JavaScript aan beide alinea's toe met `classList.add()`. Haal ze daarna bij de tweede alinea weer weg met `classList.remove()`. Log telkens de `classList` van het element in de console, zodat je ziet wat er verandert.

> Tip: vergelijk beide manieren. `classList` is de manier die we in de rest van de cursus gebruiken, want dan blijft de opmaak in jouw CSS-bestand staan en bepaalt JavaScript enkel *wanneer* die opmaak geldt.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-stijl-aanpassen.png)

### oefening 5: elementen verwijderen

#### leerdoelen

* één element uit een NodeList selecteren via zijn index
* een bestaand HTML-element verwijderen met `remove()`

#### functionele analyse

Een item verdwijnt uit een lijst zodra de pagina geladen is.

#### technische analyse

Maak in jouw HTML een ongeordende lijst (`ul`) met enkele lijstitems (`li`).

Selecteer alle lijstitems met `querySelectorAll()` en haal er één uit via zijn index. Verwijder dat item met `remove()`. Je hebt de parent daar niet voor nodig: een element kan zichzelf uit de DOM halen.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-element-verwijderen.png)

### oefening 6: stijlen lezen

#### leerdoelen

* een HTML-element selecteren op basis van id
* stijlinformatie van een HTML-element lezen

#### functionele analyse

De achtergrondkleur van een element wordt in de console getoond.

#### technische analyse

Voeg in jouw HTML een `div`-element toe met een id, bijvoorbeeld `bg-grey`, en geef dat element in jouw CSS een achtergrondkleur.

Selecteer de `div` op basis van zijn id, lees de achtergrondkleur uit en toon die in de console.

> Tip: opmaak die uit een extern CSS-bestand komt, kan je niet via de `style`-property uitlezen. Gebruik daarvoor `window.getComputedStyle()`.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-stijlen-lezen.png)

### oefening 7: een lijst doorlopen

#### leerdoelen

* meerdere HTML-elementen selecteren met `querySelectorAll()`
* een NodeList doorlopen met `forEach()`
* de children van een parent-element opvragen

#### functionele analyse

Elk item in een lijst krijgt een nummer, en de console toont hoeveel items de lijst bevat.

#### technische analyse

Maak in jouw HTML een ongeordende lijst (`ul`) met een id en vier lijstitems (`li`), bijvoorbeeld "Item 1" tot "Item 4".

Selecteer eerst de `ul` en vraag haar `children` op. Log in de console hoeveel children de lijst heeft.

Selecteer daarna alle `li`-elementen met `querySelectorAll()` en loop er met `forEach()` over. Zet voor elk item een nummer vóór de bestaande tekst, zodat je "1. Item 1", "2. Item 2", enzovoort krijgt. Gebruik hiervoor de index die `forEach()` je als tweede parameter meegeeft.

> Tip: `querySelectorAll()` geeft je een NodeList, en daarop bestaat `forEach()`. De `children`-eigenschap geeft je een HTMLCollection, en die heeft géén `forEach()`. Wil je daar toch over loopen, dan moet je er eerst een array van maken.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-lijst-doorlopen.png)

### oefening 8: elementen toevoegen

#### leerdoelen

* nieuwe HTML-elementen maken
* een element achteraan toevoegen met `appendChild()`
* een element op een specifieke plaats in de DOM invoegen met `insertBefore()`

#### functionele analyse

Er komt een nieuw item bovenaan een bestaande lijst, en een tweede nieuw item onderaan.

#### technische analyse

Maak in jouw HTML een ongeordende lijst (`ul`) met een id en enkele lijstitems (`li`).

Maak in jouw JavaScript een nieuw `li`-element met de tekst "Nieuw bovenaan" en voeg dit als eerste child toe aan de `ul`. Gebruik hiervoor `insertBefore()` in combinatie met de `firstChild` van de lijst.

Voeg daarna een tweede nieuw `li`-element "Nieuw onderaan" toe met `appendChild()`, zodat je het verschil tussen beide methodes op het scherm ziet.

#### voorbeeldinteractie

![voorbeeldinteractie](./voorbeeldinteractie-item-vooraan.png)

## Oefening DOM manipulatie met startbestanden

- De nodige bestanden staan reeds klaar in deze repository (startbestanden-9)
- In je browser zou je het volgende moeten zien als je de pagina opent: ![startbestand](./startbestand.png)

### oefening 9: social media icons

#### functionele analyse

* Plaats de social media icons op het scherm vanuit JavaScript
* Voeg HTML toe zoals visueel weergegeven in de voorbeeldinteractie.
* Elk social media icon bestaat uit:
  * een li-element
  * een a-element met een juiste link
  * een img-element met een juist icoon

#### technische analyse

* Maak een `socials.js`-bestand aan en plaats hierin de volgende array:
```javascript
const socials = [
  { platform: "youtube", link: "https://www.youtube.com" },
  { platform: "instagram", link: "https://www.instagram.com/" },
  { platform: "facebook", link: "https://www.facebook.com/" },
  { platform: "twitter", link: "https://twitter.com/" },
];
```

* Selecteer het `ul`-element met ID `socials` en voeg hier met behulp van JavaScript per social media platform de nodige elementen aan toe, bijvoorbeeld:
```html
<li>
 <a href="https://www.youtube.com" target="_blank">
    <img src="assets/iconyoutube.png" alt="youtube icoon"/>
 </a>
</li>
 ```

* Vergeet de `alt`-tekst van elk icoon niet: ook elementen die je vanuit JavaScript maakt, moeten toegankelijk zijn.

**alternatief: `insertAdjacentHTML()`**

Maak daarna in een tweede bestand, bijvoorbeeld `socials-html.js`, een versie die exact dezelfde HTML opbouwt, maar met `insertAdjacentHTML()` in plaats van `createElement()` en `appendChild()`. Zo voeg je per platform in één keer de volledige `li` toe als string:

```javascript
listEl.insertAdjacentHTML("beforeend", `<li>...</li>`);
```

Beide versies geven hetzelfde resultaat op het scherm. Wissel in je `index.html` de `script`-tag om als je de andere versie wil zien, en vergelijk: welke vind je leesbaarder, en welke is riskanter als de inhoud van een gebruiker zou komen?

#### voorbeeldinteractie

![voorbeeldinteractie](./socials.png)
