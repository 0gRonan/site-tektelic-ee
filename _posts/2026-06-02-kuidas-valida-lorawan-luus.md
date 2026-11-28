---
layout: post
title: "Kuidas valida LoRaWAN-lüüs projekti jaoks Eestis"
description: "Praktiline juhend LoRaWAN-lüüsi valikuks: siseruumid või õu, kanalite arv, kaitseklass ja ühendus võrguserveriga."
date: 2026-06-02 09:00:00 +0000
slug: kuidas-valida-lorawan-luus
lang: et
image: /assets/img/posts/kuidas-valida-lorawan-luus.jpg
image_alt: "LoRaWAN-lüüs hoone katusel linna kaetuse tagamiseks"
category: "Juhend"
---

LoRaWAN-lüüs on võrgu alustala: see kogub andurite andmed kokku ja edastab need võrguserverile ning rakendusele. Õige lüüsi valik määrab kaetuse, töökindluse ja projekti skaleeritavuse. Selles juhendis on kokku võetud peamised kriteeriumid TEKTELIC KONA-seeria lüüsi valimisel.

## Siseruumid või väliskeskkond

Esimene küsimus on paigalduskeskkond. KONA Micro on mõeldud siseruumidesse (IP30) – kontoritesse ja kergetööstuse objektidele. Välitingimustes kasutamiseks pakub TEKTELIC IP67 klassi lüüse – KONA Enterprise, Macro ja Mega –, mis taluvad niiskust ja tolmu. KONA Macro töötab laias temperatuurivahemikus –40 °C kuni +60 °C, mis on oluline just välitingimustes, kus ilmastik võib olla karm.

## Kanalite arv ja võimsus

Kanalite arv määrab, kui palju seadmeid ja sõnumeid lüüs suudab töödelda. KONA Micro ja Enterprise on 8-kanalised lüüsid, mis sobivad väiksematele ja keskmistele objektidele. KONA Macro on 16-kanaliline operaatoriklassi lüüs suurematele objektidele ja linnavõrkudele, 64-kanaliline KONA Mega aga on ette nähtud suuremahulistele võrkudele, kus on palju seadmeid.

## Ühendus ja toide

Hinnake saadaolevat andmeside kanalit (backhaul) ja toidet. Sõltuvalt mudelist toetavad KONA lüüsid Ethernetti, PoE-d ja mobiilset (cellular) ühendust ning GPS-i ajasünkroonimist võrgu vajaduste jaoks. Objektidel, kus puudub stabiilne internet, on abiks mobiilne ühendus; välimastides ja postidel kasutatakse sageli PoE-d.

## Võrguserver ja integratsioon

Lüüs üksi ei ole terviklik lahendus – vaja on LoRaWAN-i võrguserverit, mis haldab seadmeid, turvalisust ja andmevoogu teie rakendusse või hoone juhtimissüsteemi. Planeerimisel valitakse võrguserver ja integratsiooniviis (nt API või MQTT). See on osa privaatse LoRaWAN-võrgu lahendusest.

## Kuidas õigesti valida

Alustage objekti kaardist ja kaetusnõuetest, seejärel hinnake seadmete arvu ja keskkonda. Väikeste siseruumide projektide jaoks piisab KONA Micro lüüsist; välis- ja tööstusobjektidele valige Enterprise või Macro; suuremahulistele võrkudele – Mega. Kui te pole kindel, arutage projekti meiega – aitame valida sobivaima konfiguratsiooni.

## Allikad

- [KONA Micro](https://tektelic.com/products/gateways/kona-micro-iot-gateway/)
- [KONA Enterprise](https://tektelic.com/products/gateways/kona-enterprise-gateway/)
- [KONA Macro](https://tektelic.com/products/gateways/kona-macro-iot-gateway/)
- [KONA Mega](https://tektelic.com/products/gateways/kona-mega-iot-gateway/)

## Seotud sisu

- Toode: [KONA Micro Gen 2](/tooted/kona-micro/) – siseruumide LoRaWAN-lüüs Etherneti, kahe SIM-kaardiga mobiilse ühenduse ja varuakuga.
- Toode: [KONA Macro](/tooted/kona-macro/) – IP67 korpusega LoRaWAN-lüüs ulatuslikele andurivõrkudele.
- Lahendus: [Privaatne LoRaWAN-võrk](/lahendused/#privaatne-lorawan) – looge oma LoRaWAN-võrk KONA lüüsidega.
