# Digitale contactkaart — concept

De branch `feature/contact-qr` is bedoeld voor lokale beoordeling en mag niet worden gepubliceerd. Cloudflare Builds stopt voordat de build wordt uitgevoerd op deze branch. De productiebranch `main` blijft onaangeroerd.

## Lokaal beoordelen

`npm run build`, daarna `python -m http.server 8080 --directory dist`. Open `http://localhost:8080/contact.html` voor de contactkaart.

De bestaande QR verwijst naar de huidige homepage met `#contact`; het contactgedeelte linkt na publicatie naar de nieuwe kaart. De kaart bevat de naam, bedrijfsnaam, website, LinkedIn en het opgegeven zakelijke e-mailadres GertusBuilds@gmail.com. Het telefoonnummer ontbreekt bewust. Voeg na ontvangst van een zakelijk nummer uitsluitend een WhatsApp-link toe; geen belknop, tel:-link of TEL-veld in de vCard. Vermeld het nummer niet afzonderlijk op de website. Let op: een WhatsApp-link bevat het nummer en maakt het zichtbaar voor de ontvanger.

## Publicatie (alleen na akkoord)

Controleer contactgegevens, de QR en het importeren van de vCard op iOS en Android. Controleer het verschil met main, en voeg de branch pas na akkoord samen met main. De build-blokkade geldt alleen op de conceptbranch; op main is normale deployment mogelijk.
