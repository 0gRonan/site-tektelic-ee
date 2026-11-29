---
layout: post
title: "AMR või AMI: kuidas valida nutikat arvestust"
description: "Kuidas erineb sõiduga lugemine (AMR) püsivast AMI-võrgust, mida see tähendab lekete jaoks ja kuidas LoRaWAN ühendab arvestid."
date: 2026-11-29 09:00:00 +0200
slug: amr-voi-ami-nutikas-arvestus
lang: et
category: "Juhend"
image: /assets/img/posts/amr-ami-smart-metering.webp
image_alt: "Veearvestite lugemine ja nutika arvestuse võrk"
image_source: https://tektelic.com/expertise/amr-or-ami-which-to-choose-for-smart-metering/
translations:
  lt: https://blog.tektelic.lt/amr-ar-ami-ismanieji-skaitikliai/
  lv: https://blog.tektelic.lv/amr-vai-ami-vieda-skaititaju-nolasissana/
  et: https://tektelic.ee/blogi/amr-voi-ami-nutikas-arvestus/
  fi: https://tektelic.fi/blogi/amr-vai-ami-alykas-mittarointi/
---

Igal vee-, gaasi-, elektri- või soojusettevõttel on vaja usaldusväärseid tarbimisandmeid arvete, nõudluse, kõrvalekallete ja võrgu planeerimise jaoks. Kui arvestid on hajutatud hoonete, maa-aluste kaevude ja kaugete punktide vahel, tekib küsimus, kuidas neid andmeid koguda. Kaks levinud arhitektuuri on automatiseeritud arvestite lugemine (AMR) ja arenenud mõõtmisinfrastruktuur (AMI). Mõlemad vähendavad vajadust lugeda näitu igas punktis silmaga. Peamine erinevus on tee, millel andmed ettevõtteni jõuavad.

## AMR: automatiseeritakse lugemine, mitte marsruut

AMR on tavaliselt ühesuunaline sidesüsteem. Iga arvesti juurde lisatakse raadiomoodul. Töötaja sõidab või kõnnib teeninduspiirkonnas mobiilse vastuvõtjaga ning kui see jõuab levialasse, kogutakse arvesti tunnus, kogunenud tarbimine, olek ja piiratud häireteave. Andmed jäävad esmalt käesihitisesse või sõidukisse ja kantakse hiljem arveldusplatvormile. Mõned süsteemid saadavad andmed juba teel, teised alles marsruudi lõpus.

Võrreldes täiesti käsitsi lugemisega parandab AMR tõhusust ja ohutust: igasse kinnistusse ei pea sisenema ega iga numbrilauda vaatama. Ometi peab sõiduk või jalakäija ikkagi teekonna läbima. See on AMR-i piir: lugemine on automatiseeritud, marsruut jääb.

AMR võib sobida, kui ettevõte on väike, arvestite tihedus madal, näite vajatakse ainult kord kuus, olemasolevaid arvesteid saab mooduliga täiendada või kapital fikseeritud võrgu jaoks on praegu piiratud. Seda võib kasutada ka vaheetapina AMI suunas. Kuid töö- ja transpordikulud korduvad. Vahele jäänud edastus võib nõuda uut väljasõitu ning ilm või juurdepääsupiirangud võivad kogumise katkestada. Hõredad andmed piiravad ka seda, mida näha saab: leke, mis algab kohe pärast kuunäitu, võib kesta nädalaid, kuni ilmub järgmisel arvel. Katkendlik leke, ebatavaline öine tarbimine, vastuvool või järsud muutused jäävad raskesti märgatavaks.

## AMI: püsivalt ühendatud mõõtevõrk

AMI kasutab fikseeritud sidevõrku. Nutiarvestid saadavad andmed ise lüüsidele või kollektoritele ning need edastavad need mobiilside, Etherneti, valguskaabli või muu tagasiühenduse kaudu võrguserverisse ja rakendustesse. Tüüpilisse süsteemi kuuluvad arvestid või liidesed, raadiomoodulid, fikseeritud lüüsid, tagasiühendus, võrguhaldustarkvara, mõõteandmete süsteem ning arveldus- või analüüsirakendused.

Patareitoitel vee- ja gaasiarvestitel ei pea raadio olema pidevalt sees. Arvesti võib mõõta sageli, salvestada näidud ja saata kokkulepitud ajavahemike järel kompaktsed sõnumid. Näiteks võib veearvesti anda teada neli korda päevas, mitte kord kuus. Nii muutuvad tarbimisandmed perioodilisest arve sisendist operatiivseks teabeks.

## Kuidas siin töötab LoRaWAN

Nutikat arvestust saab ehitada LoRaWAN-iga: arvestid ja andurid koguvad tarbimist ning vajaduse korral niiskust või seadme olekut. Seadmed saadavad väikseid raadiosõnumeid pikale vahemaale väikese energiakuluga. TEKTELIC lüüsid, näiteks [KONA Macro](https://tektelic.ee/tooted/kona-macro/) välisvõrkudele ja [KONA Micro](https://tektelic.ee/tooted/kona-micro/) siseruumide kaetuseks, võtavad need sõnumid vastu ja edastavad need turvaliselt võrguserverile. Sama saadetise võib vastu võtta mitu lüüsi, mis parandab kaetust ja töökindlust. Võrguserver saadab andmed arveldus-, analüüsi- või kliendirakendustesse. Välisobjektidel sobib ka [KONA Enterprise](https://tektelic.ee/tooted/kona-enterprise/). Ülevaate [privaatsest LoRaWAN-võrgust](https://tektelic.ee/lahendused/) leiate lahenduste lehelt.

Tarbimisandmed võivad viidata võimalikule lekkele, kuid see on järeldus, mitte tõend. [COMFORT v2](https://tektelic.ee/tooted/comfort/) aitab lisada otsesemat tunnistust: impulsssisend võib lugeda ühilduvat veearvestit ning lekkenöörid või sondid saab paigutada torude, paakide või pumpade juurde. Sobimatu niiskuse tuvastamisel võib süsteem anda hoiatuse; kui on paigaldatud automaatne sulgemine, võib reaktsioon minna teatisest kaugemale. See haakub [veelekete tuvastamisega](https://tektelic.ee/lahendused/) hoonetes.

## Mida AMI annab lisaks arvele — ja millal piisab AMR-ist

Hästi loodud AMI-võrk võimaldab saada mitu uuendust päevas, märgata pidevat voolu, lekkeid ja niiskushäireid, vastuvoolu või sekkumist, lugeda sisse- ja väljakolijaid ilma väljasõiduta ning toetada kliendiportaale. Tähtis on, et sama lüüside võrk võib hiljem kanda ka gaasiarvesteid, rõhu- ja vooluandureid, veekvaliteedi mõõtmisi või hoonete keskkonnaseiret. Taristu muutub ühiseks platvormiks, mitte ühe ülesande lugemissüsteemiks.

Lühidalt: AMR kogub andmeid marsruudil, tavaliselt kord kuus, ja sõidukid jäävad vajalikuks; AMI kasutab püsivaid lüüse ja võib anda andmeid mitu korda päevas, tavaliselt ilma igapäevaste väljasõitudeta. AMR-i esialgne võrguinvesteering on madalam, kuid tööjõukulu jääb kõrgemaks; AMI nõuab suuremat alginvesteeringut, kuid võimaldab olemasolevasse võrku lihtsamini uusi seadmeid lisada. Lekked võivad AMI puhul muutuda nähtavaks tundide, mitte nädalate jooksul. Need on allikas kirjeldatud tööpõhimõtted, mitte projekti kuluarvutus.

TEKTELIC tooteid müüb Eestis E2Technologies OÜ. Kui kaalute üleminekut sõiduga lugemiselt fikseeritud võrgule, aitame valida lüüsid ja andurid teie piirkonnale.

Allikas ja foto: [TEKTELIC](https://tektelic.com/expertise/amr-or-ami-which-to-choose-for-smart-metering/)
