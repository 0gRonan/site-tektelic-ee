---
layout: post
title: "Temperatuuri seire ilma pilveta: süsteem teie enda serveris"
description: "Miks ettevõtted hoiavad LoRaWAN-temperatuuri ja niiskuse seiret oma serveris: arhitektuur, häired ja juurutamine ilma püsitasuta."
date: 2026-12-09 10:00:00 +0200
slug: temperatuuri-seire-ilma-pilveta
lang: et
category: "Juhend"
image: /assets/img/posts/temperature-monitoring-on-premise.webp
image_alt: "TEKTELIC KONA Micro lüüs, TUNDRA- ja COMFORT-andurid"
translations:
  lt: https://blog.tektelic.lt/temperaturos-stebejimas-be-debesijos/
  lv: https://blog.tektelic.lv/temperaturas-monitorings-bez-makona/
  et: https://tektelic.ee/blogi/temperatuuri-seire-ilma-pilveta/
  fi: https://tektelic.fi/blogi/lampotilan-valvonta-ilman-pilvea/
---
Toidu-, ravimi- ja logistikaettevõtetele ei ole temperatuuri seire valikuline. Iga külmkamber, külmik ja sügavkülmik peab püsima lubatud piirides ning andmed peavad olema järgmiseks auditiks valmis. Enamik tänaseid juhtmevabu seirepakkumisi on kuutasuga pilveteenused. Kui IT-osakond soovib, et tootmisandmed jääksid kohalikku võrku, on olemas teine võimalus: privaatne LoRaWAN-võrk ja ettevõtte enda serverisse paigaldatud seireplatvorm.

## Miks hoida seiret oma serveris

- **Andmed jäävad teie juurde.** Mõõtmised, häired ja ajalugu salvestatakse teie serverisse ning neid vaadatakse brauseris kohalikus võrgus.
- **Püsitasu puudub.** Platvormil on ühekordne litsents; pilve kuutasu anduri või kasutaja kohta ei ole.
- **Sobib rangete IT-reeglitega.** Väliseid kontosid pole, andmed ei lahku ettevõttest ning teie IT-meeskond hoiab kontrolli serveri ja varukoopiate üle.
- **Sõltumatus välisteenusest.** Võrguserver ja platvorm töötavad kohapeal, seega andmete salvestamine ei sõltu kolmanda osapoole pilvest.

## Kuidas arhitektuur välja näeb

**Andurid.** [TEKTELIC COMFORT](https://tektelic.ee/tooted/comfort/) andurid mõõdavad jahedaid ja mõõduka temperatuuriga ruume. Tööstuslikud [TEKTELIC TUNDRA](https://tektelic.ee/tooted/tundra/) andurid (IP67) katavad külmkambrid, külmikud, sügavkülmikud ja konteinerid. Vaikimisi mõõdetakse iga 30 minuti järel (kaugseadistusega kuni iga 5 minuti järel) ja piirväärtuse ületamine saadetakse kohe. TUNDRA hoiab mõõtmisi kohalikus mälus ja saadab need pärast sidekatkestust uuesti, nii et ajalukku ei teki lünki.

**Lüüsid.** Etherneti ja LTE-varuühendusega [KONA Micro](https://tektelic.ee/tooted/kona-micro/) siselüüsid võtavad raadiosignaalid vastu. Tavaliselt katavad mõned siselüüsid kogu objekti; kui mõni punkt jääb levist välja, saab lisada täiendava või välilüüsi.

**Server.** LoRaWAN-võrguserver, MQTT-maakler ja seireplatvorm töötavad Docker-rakendustena ühes virtuaalmasinas (2 vCPU-d, 4 GB muutmälu, 50 GB kettaruumi, Ubuntu 22.04 LTS või uuem).

## Mida platvorm peab oskama

- töölauad tsoonide ja mõõtepunktide kaupa;
- piirväärtused ja häireviivitus iga punkti jaoks, et ukse avamine ei tekitaks valehäiret;
- eskaleerimine e-posti ja SMS-iga mitmel tasemel, näiteks vahetuse meister, tootmisjuht ja seejärel direktor;
- igapäevane Exceli aruanne e-postiga kvaliteedimeeskonnale;
- rollipõhiste õigustega kasutajakontod;
- auditilogi häiretest, kinnitamistest ja seadistuse muudatustest;
- piiramatu andmeajalugu.

## Kuidas projekt kulgeb

1. **Punktide nimekiri.** Lepime koos kokku mõõtepunktid ja nende piirväärtused.
2. **Seadmed.** Andurid ja lüüsid tarnitakse paigaldusvalmis koos paigaldusjuhendiga. Teie meeskond paigaldab need; soovi korral teeb paigalduse kohapeal kohalik paigaldaja.
3. **Kaugkasutuselevõtt.** Seadistame lüüsid, võrguserveri ja MQTT-andmevoo, paigaldame ja turvame platvormi teie serveris, seadistame varunduse ja kontrollime iga punkti.
4. **Üleandmine.** Kaugkoolitus, kasutusjuhend ja kasutuselevõtu aruanne.

Enne kasutuselevõttu valmistage ette administraatori ligipääsuga virtuaalmasin, SMTP-relee e-posti jaoks, ettevõtte nimel SMS API konto ja LTE SIM-kaardid lüüside jaoks.

## Ülimadalad temperatuurid ja taatlus

Sügavkülmikud, mis töötavad tavalisest sügavkülmiku temperatuurist palju madalamal, vajavad sellele vahemikule sobiva välise sondiga saatjat; mudel kinnitatakse iga projekti jaoks koos tootjaga. Andurid tarnitakse tootja kalibreerimisandmete ja ELi vastavusdeklaratsioonidega. Ametliku metroloogilise taatluse teeb akrediteeritud labor ja vajadusel aitame kontaktiga.

## Üks tarnija algusest lõpuni

Punktide nimekirjast töötava süsteemini — andurid, lüüsid, võrk, platvorm ja koolitus ühelt meeskonnalt. Vaadake kogu [lahenduse lehte](https://tektelic.ee/lahendused/temperatuuri-ja-niiskuse-seire-ilma-pilveta/) või küsige oma objekti jaoks pakkumist.

TEKTELIC tooteid müüb Eestis E2Technologies OÜ.
