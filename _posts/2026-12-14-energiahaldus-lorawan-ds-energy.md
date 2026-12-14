---
layout: post
title: "Energiatarbimise haldus LoRaWANiga: ühest arvestist iga masinani"
description: "Kuidas LoRaWAN-võrk ja TEKTELICu lüüsid võimaldavad mõõta elektrit, soojust, vett ja gaasi paljudes punktides ning leida energiasäästu võimalusi."
date: 2026-12-14 08:00:00 +0200
slug: energiahaldus-lorawan-ds-energy
lang: et
category: "Juhend"
image: /assets/img/posts/energy-management-ds-energy.webp
image_alt: "Kõrgepingealajaam päikeseloojangul — energiatarbimise haldus ja energiasääst"
image_source: https://tektelic.com/projects/optimized-energy-management-using-lorawan-iot-networks/
translations:
  lt: https://blog.tektelic.lt/energijos-valdymas-lorawan-ds-energy/
  lv: https://blog.tektelic.lv/energijas-parvaldiba-lorawan-ds-energy/
  et: https://tektelic.ee/blogi/energiahaldus-lorawan-ds-energy/
  fi: https://tektelic.fi/blogi/energianhallinta-lorawan-ds-energy/
---

Energiahinnad sunnivad küsima lihtsat asja: kus täpselt energiat kulub ja mis sellest on üleliigne? Paljud ettevõtted ja hoonehaldurid näevad ainult üldist sisendarvestit, mistõttu jääb energia raiskamine nähtamatuks. Selles artiklis näitame TEKTELICu projektikirjelduse põhjal, kuidas LoRaWAN-mõõtepunktid aitavad leida tegelikke energiasäästu allikaid.

## Probleem: nähtav on ainult üldarvesti

Energiahalduse programm vajab andmeid: need tuleb koguda, korrastada ja üle vaadata, et teha otsuseid tegevusprotsesside kohta. Varem oli DS Energy klientidel tavaliselt ligipääs ainult peaarvesti andmetele. Tüüpilised probleemid on energia raiskamine, planeerimata hooldus, rikkis seadmed, valesti seadistatud süsteemid ja palju käsitsitööd.

## Lahendus: LoRaWAN-mõõtevõrk

DS Energy, energiahalduslahenduste pakkuja, kes haldab allika andmetel üle 20 000 mõõtepunkti, pakub klientidele TEKTELICu lüüsidega ehitatud LoRaWAN-võrku. Juhtmevaba ühendus võimaldab koguda andmeid paljudest seadmetest ja masinatest kliendi ruumides, mitte ainult üldarvestilt. Tavaliselt kogutakse andmeid elektri, gaasi, soojuse ja vee kohta, samuti temperatuuri, niiskuse, õhuvoolu ja muude energiaga seotud näitajate kohta.

Hoonete ja tootmisruumide jaoks kasutati kahte lüüsi:

- [KONA Micro](https://tektelic.ee/tooted/kona-micro/) — siseruumide lüüs väiksematele hoonetele. Sellel on kuni 4 tunni varuaku ja allika andmetel katab see üle saja LoRa-seadme, seega ei ole palju lüüse vaja.
- [KONA Macro](https://tektelic.ee/tooted/kona-macro/) — suurematele aladele, vajadusel paigaldatav ka õue. Sellel on IP67 korpus ja integreeritud ribafilter, mis vähendab häireid mobiil- ja paging-võrkudest.

Laiema valiku leiate meie [toodete lehelt](https://tektelic.ee/tooted/).

## Allika toodud tulemused

Allika sõnul saavutavad kliendid LoRaWAN-ühenduse ja nutikate andurite abil keskmiselt kuni 10–20% energiatarbimise kokkuhoiu kohtades, kus energiahaldussüsteem töötab.

Konkreetne näide: tööstuslikule rasvaeemaldusseadmele oli paigaldatud elektriarvesti ning alles LoRaWAN-seire lisamisel selgus, et seade hoiti pidevalt valmisolekurežiimis, kuigi tootmises kasutati seda harva. Nädalavahetustel lülitati see välja ja kõik protsessid viidi 4-tunnisesse aknasse, mille järel seade lülitatakse välja. Tulemusena vähenes elektritarbimine 90 000 kWh aastas.

## Mida andmetega teha

Allika kohaselt pakub DS Energy lahendus visualiseeringuid, hoiatusi, võrdlusi, analüüsi, aruandeid ja andmeekspordi. LoRa ühendus võimaldab andmeid edastada pikkade vahemaade taha ning lüüside võimekus aitab hoida algse investeeringu mõistlikuna ja kasutuse praktilisena. Teisisõnu saab jälgida rohkem seadmeid ilma suurte lisakaablite ja seadmekuludeta. Seire kasulikkus tuleb sellest, et andmed jõuavad ühte kohta, kus neid saab vaadata ja võrrelda, mitte ei jää iga masina juurde laiali.

## Mida saab Balti riikides üle võtta

1. **Alustage mõõtmisest, mitte suurtest investeeringutest.** Mõned lisamõõtepunktid näitavad sageli, kus energiat kulub tarbetult.
2. **Mõõtke mitut energiakandjat.** Elekter, soojus, vesi ja gaas koos võimaldavad hooneid ja protsesse võrrelda.
3. **Kasutage andmeid otsusteks.** Hoiatused, võrdlused ja aruanded aitavad kõrvalekaldeid kiiresti märgata ja vähendada käsitööd.

Allikas kirjeldatud projekt algas 2022. aastal, kuid põhimõte on sama: mida rohkem usaldusväärseid mõõtepunkte, seda selgemini on näha, kus saab kokku hoida. Kui plaanite energiaseiret oma hoones või tehases, võtke meiega ühendust — aitame valida lüüsid ja andurid.

TEKTELICu tooteid müüb Eestis E2Technologies OÜ.

Allikas ja foto: [TEKTELIC](https://tektelic.com/projects/optimized-energy-management-using-lorawan-iot-networks/)
