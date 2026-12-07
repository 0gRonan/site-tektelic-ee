---
layout: post
title: "Hoonete energiasääst: LoRaWAN-andurid, mis täiendavad olemasolevat BMS-i"
description: "Kuidas CO2-, kohaloleku- ja temperatuuriandurid LoRaWAN-iga aitavad vähendada kütte-, ventilatsiooni- ja valgustuskulusid ilma BMS-i vahetamata."
date: 2026-12-07 08:00:00 +0200
slug: hoonete-energiasaast-lorawan-bms
lang: et
category: "Juhend"
image: /assets/img/posts/building-energy-efficiency-lorawan-bms.webp
image_alt: "Käsi hoiab lambipirni CO2, vee ja energia ikoonidega — hoonete energiasääst"
image_source: https://tektelic.com/expertise/energy-efficiency-with-iot-solutions/
translations:
  lt: https://blog.tektelic.lt/energijos-taupymas-pastatuose-lorawan-bms/
  lv: https://blog.tektelic.lv/energijas-taupisana-ekas-lorawan-bms/
  et: https://tektelic.ee/blogi/hoonete-energiasaast-lorawan-bms/
  fi: https://tektelic.fi/blogi/rakennusten-energiansaasto-lorawan-bms/
---

Küttekulud ja elektriarved ei ole hoonete haldajatele ammu enam lihtsalt üks kulurida. Energiast on saanud hoob, millest sõltuvad kasumlikkus, jätkusuutlikkuse eesmärgid ja töökeskkonna kvaliteet. Enamikul organisatsioonidel on juba hoone automaatikasüsteem (BMS), kuid see ei näe sageli seal, kus energiat tegelikult raisatakse — üksikutes ruumides. Selles artiklis selgitame TEKTELICu kogemusele toetudes, kuidas juhtmevabad LoRaWAN-andurid täiendavad olemasolevat BMS-i ja kust energiasääst tekib.

## Miks BMS on ruumide tasandil „pime“

TEKTELICu andmetel, mis viitavad IEA-le, tarbivad hooned umbes 30% maailma lõppenergiast ja üle poole maailma elektrist. Hoonetes kulub suurim osa tavaliselt kütmisele, ventilatsioonile ja jahutusele (HVAC) — sageli umbes 35%. Seetõttu mõjutab isegi väike tõhususe kasv tegevuskulusid märgatavalt.

Traditsiooniline BMS loodi tsentraalseks juhtimiseks korruste ja tsoonide kaupa, mitte pidevaks mõõtmiseks igas ruumis. Levinumad lüngad:

- puudub kohalolekul põhinev juhtimine ruumi või tsooni tasandil;
- napib CO2- ja sisekliimaandmeid nõudluspõhise ventilatsiooni jaoks;
- vähe kasutatud ruume köetakse või jahutatakse üle;
- hooldus reageerib riketele, selle asemel et neid ennetada.

Uute juhtmega punktide paigaldamine juba sisustatud ruumidesse on kallis, häirib tööd ja vanemates hoonetes on see mõnikord võimatu. Seepärast jäävad paljud projektid pilootfaasi.

## Miks LoRaWAN sobib hoonetesse

LoRaWAN on loodud pika leviulatuse ja väikese energiatarbe jaoks. See töötab alla 1 GHz sagedustel, mistõttu signaal läbib seinu ja vahelagesid. Mõni lüüs katab sageli mitmekorruselise hoone ja tähttopoloogia ei vaja keerulise võrgusilma (mesh) hooldust. Tüüpilised LoRaWAN-andurid töötavad patareiga 5–10 ja rohkem aastat, side on krüpteeritud AES-128-ga ning standard ei seo sind ühe tarnijaga.

## Andmed otse sinu BMS-i

TEKTELICu lüüsides on sisseehitatud LoRaWAN-võrguserver (LNS). Andurite andmed — temperatuur, CO2, kohalolek, lekked, vibratsioon, energiatarve — jõuavad BMS-i BACnet/IP, Modbus TCP (Node-RED kaudu), MQTT/HTTP või REST API kaudu. Need paistavad nagu tavalised BACnet- või Modbus-objektid ning ilmuvad samadesse skeemidesse, trendidesse ja häiretesse näiteks Niagara, Honeywelli, Schneideri või Siemensi platvormidel. Vaata ka meie [lahendusi](https://tektelic.ee/lahendused/).

## Kust sääst tuleb

- **Nõudluspõhine ventilatsioon (DCV) CO2 järgi.** TEKTELICu viidatud väli- ja simulatsiooniuuringute põhjal säästetakse ventilatsioonienergiat ligikaudu 9–33%, sõltuvalt kliimast ja lähteolukorrast.
- **Kohalolekupõhine juhtimine.** Valgustuse juhtimise metaanalüüsid näitavad keskmiselt umbes 24–30% säästu; HVAC-i kohalolekustrateegiad annavad paljudes uuringutes lisaefekti.
- **Mõõtmine igas ruumis** aitab lõpetada vähe kasutatud tsoonide ülekütmise ja ülejahutamise ning viia õhuvahetuse vastavusse tegeliku vajadusega.
- **Väiksem risk:** lekketuvastus ning mootorite ja pumpade vibratsiooni või temperatuuri seire aitavad hooldust planeerida.

TEKTELIC soovitab alustada sisekliima seirest: CO2-, kohaloleku- ning temperatuuri- ja niiskusandurid võimaldavad kohe kasutusele võtta DCV, seadepunktide alandamise väljaspool kasutusaega ning mugavusnäitajad. CO2-seire põhitõdesid käsitlesime ka artiklis [CO2-seirest koolides ja kontorites](/blogi/co2-seire-koolides-ja-kontorites/).

## Praktiline näide ja seadmed

Prantsusmaa BACS-määrus nõuab, et suurtes ärihoonetes oleksid automaatsed juhtimissüsteemid, mis jälgivad energiatarvet ning reguleerivad automaatselt kütet, jahutust ja valgustust. TEKTELIC pakub selliste projektide jaoks varuakuga [KONA Micro](https://tektelic.ee/tooted/kona-micro/) lüüsi ja andureid: [BREEZE-V](https://tektelic.ee/tooted/breeze-v/) (CO2, temperatuur, niiskus, valgus, õhurõhk, kohalolek), [COMFORT](https://tektelic.ee/tooted/comfort/) (temperatuur, niiskus, valgus, leke), VIVID (kohalolek, temperatuur ja niiskus) ning [TUNDRA](https://tektelic.ee/tooted/tundra/) (–40 °C kuni +70 °C).

## Juurutamine 90 päevaga

1. **Päevad 1–30:** piloot suurima potentsiaaliga korrustel — lüüsid ning CO2-, kohaloleku- ja temperatuuriandurid, punktide sidumine BMS-iga.
2. **Päevad 31–60:** DCV ja kohalolekupõhised graafikud, lekkeandurid riskikohtades, baasnäitajate (kWh/m², õhuvahetus vs CO2, kaebused) määramine.
3. **Päevad 61–90:** samade profiilide kordamine teistel korrustel ja hoonetes, igakuised energia- ja sisekliimaaruanded.

Järeldus on lihtne: energiasäästuks ei pea BMS-i välja vahetama — vaja on paremaid andmeid süsteemis, mida juba kasutad.

TEKTELIC tooteid müüb Eestis E2Technologies OÜ.

Allikas ja foto: [TEKTELIC](https://tektelic.com/expertise/energy-efficiency-with-iot-solutions/)
