---
layout: post
title: "WBGT andur: miks õhutemperatuurist üksi ei piisa kuumastressi hindamiseks"
description: "Mis on WBGT, kuidas seda mõõdetakse ja miks temperatuuriandurist üksi ei piisa kuumastressi hindamiseks. TEKTELICu LoRaWAN WBGT andur."
date: 2026-11-30 08:00:00 +0200
slug: wbgt-andur-kuumastress
lang: et
category: "Juhend"
image: /assets/img/posts/wbgt-heat-stress-sensor.webp
image_alt: "TEKTELICu WBGT andur musta keraga kuumastressi mõõtmiseks"
image_source: https://tektelic.com/expertise/wbgt-explained-heat-stress/
translations:
  lt: https://blog.tektelic.lt/wbgt-karscio-streso-daviklis/
  lv: https://blog.tektelic.lv/wbgt-sensors-karstuma-stress/
  et: https://tektelic.ee/blogi/wbgt-andur-kuumastress/
  fi: https://tektelic.fi/blogi/wbgt-anturi-lampostressi/
---

Sama õhutemperatuur võib kuivas ja tuulises pargis olla täiesti talutav, kuid niiskel, päikesepaistelisel spordiväljakul ohtlik. Tavaline termomeeter või temperatuuriandur seda vahet ei näita. Seda suudab näidata WBGT (ingl Wet Bulb Globe Temperature — märja termomeetri ja musta kera temperatuur). Selles artiklis selgitame, mida WBGT mõõdab, kuidas seda arvutatakse ja kuidas pidev kohalik mõõtmine aitab organisatsioonidel varem tegutseda.

## Mis on WBGT

WBGT on keskkonna kuumastressi indeks, mida väljendatakse Celsiuse kraadides. See ühendab ühte väärtusesse õhutemperatuuri, niiskuse, kiirgussoojuse ja õhu liikumise. Rahvusvaheline standard ISO 7243 kirjeldab WBGT-d kui kuumastressi sõelmeetodit.

Seetõttu erineb WBGT tavaliselt räägitavatest temperatuuridest. Õhu (kuiva termomeetri) temperatuur näitab, kui kuum on õhk. Märja termomeetri temperatuur peegeldab õhutemperatuuri ja niiskust aurumisjahutuse kaudu. Kehatemperatuur on inimese sisemine temperatuur. WBGT 31 °C ei tähenda, et õhk on 31 °C — see väljendab keskkonnategurite koosmõju.

## Miks niiskus, päike ja õhuvool muudavad ohtu

Kuumuses jahtub keha peamiselt higistades, kuid higi jahutab ainult siis, kui see aurustub. Kõrge niiskus aeglustab aurumist. Päike ja kuumad pinnad lisavad kiirgussoojust. Piiratud õhuvool vähendab jahutust. Füüsiline töö või sport tekitab kehas lisasoojust, mistõttu samad tingimused on töö ajal riskantsemad. Risk ei ole kõigile ühesugune: eakad, lapsed ja kliimaga harjumata inimesed võivad vajada rohkem kaitset. Seepärast on üks väärtus, mis hõlmab kõiki neid tingimusi, parem otsuste alus kui õhutemperatuur üksi.

## Kuidas WBGT-d mõõdetakse

Klassikaline meetod kasutab kolme termomeetrit. Märja tahiga kaetud loomulik märg termomeeter mõõdab aurumisjahutust, mis sõltub niiskusest ja õhu liikumisest. Musta kera termomeeter mõõdab päikese ja kuumade pindade kiirgussoojust. Kuiv termomeeter mõõdab õhutemperatuuri.

Näidud ühendatakse kaalutud valemitega. Väljas päikese käes: WBGT = 0,7 × märg + 0,2 × kera + 0,1 × õhutemperatuur. Siseruumis või ilma päikeseta: WBGT = 0,7 × märg + 0,3 × kera temperatuur. Mõlemas valemis moodustab märja termomeetri näit 70 % kaalust — see näitab, kui tugevalt määrab kuumastressi niiskus.

Paljud elektroonilised seadmed arvutavad osa komponente välja, selle asemel et mõõta märja tahiga, seega on oluline teada arvutusmeetodit ja selle valideerimist. Ainult õhutemperatuurist ja niiskusest tehtud arvutus ei suuda iseseisvalt kajastada muutuvat päikesekiirgust ja õhuvoolu. Seade tuleb paigutada sinna, kus inimesed tegelikult viibivad, ning oodata ära ettenähtud stabiliseerumisaeg.

## Milline WBGT tase on ohtlik

Universaalset piiri, mille juures kõik peavad igasuguse tegevuse lõpetama, ei ole. Õige reageering sõltub töökoormusest, riietusest, kohanemisest, kokkupuute kestusest ja tervisest. Riiklikud juhised annavad siiski võrdluspunkte: näiteks Jaapani spordijuhised soovitavad üldjuhul treeningu lõpetada, kui WBGT on 31 °C või rohkem, ning Singapur liigitab 33 °C ja enam kõrgeks kuumastressiks. Need on konkreetsete riikide meetmed, mitte universaalsed ohutud piirid; välitöödel järgige alati oma riigi töötervishoiu ja tööohutuse nõudeid.

## Kuidas aitab TEKTELICu WBGT LoRaWAN-andur

TEKTELICu WBGT LoRaWAN-andur muudab kuumastressi piirkondlikust hinnangust kohalikuks, pidevalt uuenevaks näiduks. See saadab arvutatud WBGT väärtuse kohtadest, kus inimesed kuumusega kokku puutuvad — varjulises puhkealas ja päikeselisel väljakul võib riskitase erineda. Aku kestab kuni 10 aastat, sõltuvalt seadistusest ja kasutustingimustest.

Andur saadab näidud LoRaWAN-i kaudu lüüsi, lüüs edastab need võrguserveri kaudu rakendusse, mis võib juhtida töölaudu, avalikke ekraane ja teavitusi. Mõõtepunktides pole vaja ei Wi-Fi-t ega SIM-kaarti. TEKTELIC toodab ka LoRaWAN-lüüse, näiteks välitingimustesse sobivaid [KONA Macro](https://tektelic.ee/tooted/kona-macro/) ja [KONA Enterprise](https://tektelic.ee/tooted/kona-enterprise/) lüüse, nii et anduri ja võrgu saab ühelt tarnijalt; vaata ka meie [lahendusi](https://tektelic.ee/lahendused/).

Linnad ja pargihaldurid saavad näidata kuumatingimusi mängu- ja spordiväljakutel, koolid kohandada õuetunde ja vahetunde, tööandjad lisada objekti andmed oma kuumariski juhtimise programmi. Andur annab keskkonnateavet: see ei mõõda inimese kehatemperatuuri ega diagnoosi kuumarabandust.

## Paigalduse kontrollnimekiri

- Paigaldage andurid sinna, kus inimesed kuumusega kokku puutuvad, järgides TEKTELICu paigaldusjuhiseid.
- Enne näitude kasutamist ametlikeks vastavusotsusteks kontrollige WBGT arvutusmeetodit, täpsust ja sobivust keskkonda.
- Määrake saatmisintervallid, piirväärtused ja vastutus, et kõik teaksid, kes ja millal tegutseb.
- Koostage selged teated: asukoht, uuendamise aeg, riskitase ja konkreetne tegevus.
- Hoidke alus paigas: vari, jahutus, joogivesi ja hädaolukorra tegevuskord.

Temperatuuriseire põhitõdesid käsitlesime ka artiklis [temperatuuri ja külmaahela seirest](/blogi/temperatuuri-ja-kulmaahela-seire/).

TEKTELIC tooteid müüb Eestis E2Technologies OÜ.

Allikas ja foto: [TEKTELIC](https://tektelic.com/expertise/wbgt-explained-heat-stress/)
