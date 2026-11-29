---
layout: post
title: "Kuidas valida mullaniiskuse andurit"
description: "Mille poolest erinevad mahuline veesisaldus ja mulla veepinge, millisesse sügavusse andur paigaldada ja kuidas LoRaWAN edastab andmeid põllult."
date: 2026-11-29 09:00:00 +0200
slug: mullaniiskuse-andurid-kuidas-valida
lang: et
category: "Juhend"
image: /assets/img/posts/soil-moisture-sensors.webp
image_alt: "Mullaniiskuse andur juuretsoonis, niisutusotsuste jaoks"
image_source: https://tektelic.com/expertise/soil-moisture-sensors/
translations:
  lt: https://blog.tektelic.lt/dirvozemio-dregmes-jutikliai-kaip-pasirinkti/
  lv: https://blog.tektelic.lv/augsnes-mitruma-sensori-ka-izveleties/
  et: https://tektelic.ee/blogi/mullaniiskuse-andurid-kuidas-valida/
  fi: https://tektelic.fi/blogi/maankosteusanturit-kuinka-valita/
---

Kastmine kalendri või maapinna välimuse järgi jätab sageli olulised küsimused vastuseta: kas vesi jõudis sügavamate juurteni, kas see on juba juuretsoonist läbi voolanud ja kas taimed suudavad veel kätte saada seda vett, mis mulda jäi. Mullaniiskuse andur asendab need oletused juuretsoonist pärit arvuga, kui valitud on õige mõõtmine, sügavus ja andmeedastus.

## Kaks suurust: kui palju vett ja kui tugevalt muld seda hoiab

Iga selline andur mõõdab ühte kahest asjast. Mahuline veesisaldus (VWC) näitab, kui suure osa mulla mahust vesi hõivab, ja esitatakse tavaliselt protsentides. See ütleb, kui palju vett on, kuid mitte seda, kas taim saab seda kätte: sama VWC liivas ja savis tähendab taime jaoks täiesti erinevat olukorda, sest savi hoiab vett tunduvalt tugevamini.

Mullavee pinge (soil water tension ehk matric potential) mõõdab jõudu, mida juured peavad rakendama, et vesi kätte saada. Ühikud on kilopaskalid (kPa) või sentibaarid — arvuliselt need ühtivad. Küllastunud mullas on pinge lähedal 0 kPa ja tõuseb mulla kuivades. Kuna see suurus kirjeldab seda, mida taim ise kogeb, tähendab sama vahemik paljudes tekstuurides sarnast olukorda ja sobib kastmisaja valikuks paremini kui protsendid.

## Tehnoloogiad põllul

Ärilises praktikas jääb tavaliselt kaks teed. Mahtuvuslikud (FDR) ja ajadomeeni reflektomeetria (TDR) andurid annavad VWC: esimesed on kiired pidevaks salvestuseks, kuid tundlikud kontaktile, soolsusele ja kalibreerimisele; TDR on tavaliselt täpsem, ent kallim. Tensomeetrid loevad pinget otse ja ei vaja kalibreerimist, kuid töötavad ainult niiskemas vahemikus ja nõuavad hooldust. Granulaarmaatriksi andurid (näiteks Watermarki tüüpi) annavad samuti pinget: need on vastupidavad, katavad laiemat vahemikku ja vajavad vähem hooldust, kuid reageerivad aeglasemalt. Paljaste elektroodide takistusandurid sobivad peamiselt lühiajaliseks kasutuseks, sest elektroodid korrodeeruvad. Käsitsi mõõdik on kasulik ühe punkti kontrolliks, kuid ei näita suundumusi sügavamal pärast kastmist.

## Kuidas valida: küsimus, muld ja sügavus

Parim andur vastab teie kastmisküsimusele teie mullas ja nendel sügavustel, mida kultuur kasutab. Kui on vaja teada, millal kasta ja kas vesi jõudis juuretsooni põhja, mõõtke pinget rohkem kui ühel sügavusel. Kui piisab kontrollida, kas pealmine kiht püsib vahemikus, piisab veesisaldusest pinna lähedal.

Erineva tekstuuriga aladele on vaja eraldi mõõtekohti. Sügavate juurtega kultuuridel — viinapuudel, viljapuudel — peavad sondid ulatuma sügavamale kui madalate juurtega köögiviljadel. Kaks või enam sügavust näitavad, kuidas vesi juuretsoonis liigub. Lisaparameetrid — mulla- ja õhutemperatuur, suhteline niiskus, valgustatus — aitavad mõista, miks üks ala kuivab kiiremini. Põlluseade peab taluma päikest, vihma, külma ja tehnikat; otsige IP67 korpust ja mitmeaastast aku tööiga. Hinnake kogu süsteemi, mitte ainult sondi hinda.

TEKTELIC on nende kriteeriumide järgi välja töötanud kaks LoRaWAN-andurit. [KIWI](https://tektelic.ee/tooted/kiwi/) mõõdab mullavee pinget ja mullatemperatuuri kahel sügavusel ning lisaks õhutemperatuuri, suhtelist niiskust ja valgustatust; see on mõeldud viinamarjaaedadele, viljapuuaedadele, köögiviljadele ja kasvuhoonetele. [CLOVER](https://tektelic.ee/tooted/clover/) paigaldatakse pinna lähedale: sisseehitatud harud surutakse mulda ning mõõdavad niiskusesisaldust ja temperatuuri murul ja golfiväljakutel.

## Kuidas näite lugeda ja otsustada, millal kasta

Ühte „õiget“ niiskuse protsenti ei ole. VWC peab jääma konkreetse mulla põllumahutavuse ja täiendamispunkti vahele, ja need piirid erinevad liivas ja savis. Pingevahemikud kanduvad kergemini üle. Allikas toodud orienteerivate piiride järgi on põllumahutavus umbes 10 kPa kergetes muldades ja umbes 33 kPa rasketes; paljudel kultuuridel paljudes muldades alustatakse kastmist umbes 20–40 kPa juures. Püsiv närbumispunkt — umbes 1500 kPa — jääb juba põlluandurite vahemikust välja. Need on lähtemärgid, mida tuleb hooajal kultuuri järgi kinnitada.

Kahe sügavuse võrdlus näitab, kuhu vesi läks. Alustage kastmist, kui peamise juuretsooni pinge jõuab teie kultuuri ja mulla läveni. Kastmise kestuse määrab sügavam sond: kui see reageerib, on vesi jõudnud juuretsooni põhja; kui hilisematel kastmistel muutub see järjest niiskemaks, lühendage tsüklit.

Kui andurid on hajutatud paljudele põldudele, kasutatakse ärilistes paigaldistes sageli juhtmevabu LoRaWAN-andureid ja [KONA-seeria lüüse](https://tektelic.ee/tooted/kona-macro/). Sama võrk võib pärast saagikoristust jätkata seiret külmaahelas: [TUNDRA](https://tektelic.ee/tooted/tundra/) jälgib temperatuuri ja suhtelist niiskust külmkambrites ja transpordis ning salvestab umbes 3000 näitu sidekatkestuste ajaks. Ülevaate [mulla ja põllumajanduse seirest](https://tektelic.ee/lahendused/) leiate lahenduste lehelt.

TEKTELIC tooteid müüb Eestis E2Technologies OÜ. Kui planeerite andurivõrku põldudele, aitame valida mõõtmise, sügavused ja lüüsid.

Allikas ja foto: [TEKTELIC](https://tektelic.com/expertise/soil-moisture-sensors/)
