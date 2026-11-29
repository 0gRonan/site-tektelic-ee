---
layout: post
title: "LoRaWAN-lüüsi piksekaitse: sisseehitatud või lisatud"
description: "Miks kaks välist lüüsi võivad mõlemad olla „pikse eest kaitstud“, ent tormis käituda erinevalt, ja mida enne ostu küsida."
date: 2026-11-29 09:00:00 +0200
slug: valispaigalduse-lorawan-luusi-piksekaitse
lang: et
category: "Juhend"
image: /assets/img/posts/lorawan-gateway-lightning-protection.webp
image_alt: "Välispaigalduse LoRaWAN-lüüs katusel, kus piksekaitse on oluline"
image_source: https://tektelic.com/expertise/lorawan-gateway-lightning-and-esd-protection-built-in-vs-external/
translations:
  lt: https://blog.tektelic.lt/lorawan-sliuzu-zaibosauga/
  lv: https://blog.tektelic.lv/lorawan-vartejas-zibensaizsardziba/
  et: https://tektelic.ee/blogi/valispaigalduse-lorawan-luusi-piksekaitse/
  fi: https://tektelic.fi/blogi/lorawan-yhdyskaytavan-ukkossuojaus/
---
Kahel välitingimuste LoRaWAN-lüüsil võib andmelehel olla sama märge — „pikse eest kaitstud“ —, ent tugeva tormi ajal käituvad nad väga erinevalt. Üks jätkab tööd, teine võib seiskuda ja vajada remonti. Erinevus ei ole niivõrd loosungis, kuivõrd selles, kuidas kaitse on projekteeritud ja mitu eraldi maandust paigaldaja peab objektile tegema.

## Miks pikne, ESD ja liigpinge on katusel tavaline töökeskkond

Katusele või mastile paigaldatud seadme jaoks ei ole välk, elektrostaatiline lahendus ega toite- ja andmeliinide müra erand, vaid tavapärane koormus. Avatud ja kõrgetel objektidel on antennid ja kandekonstruktsioonid eriti avatud. Lüüsantenn, mis on kinnitatud objekti kõrgeimasse punkti, muutub üheks atraktiivsemaks teeks maasse.

Seadet ei pea tabama otsene löök. Lähedal olev välk võib kaablitesse ja juhtidesse indutseerida märkimisväärseid pingeid ja voolusid. Kaitse ülesanne on anda sellele energiale väikese takistusega tee maasse, eemale tundlikust elektroonikast. See toimib ainult siis, kui see tee on voolule tõepoolest kerge võtta — ja kui iga väline liides (antenn, toide, andmeside) pakub sama teed. Kui mõni liides jääb kaitseta, liigub risk kõige nõrgemasse punkti.

Sama loogika kehtib hoone piksekaitses: kui piksevarras on seotud omaette maandusega, mitte hoone peamise maandusega, võivad kaks maandust löögi hetkel olla erineval potentsiaalil. Elekter üritab seda vahet tasandada ja hüppab nende vahel — seda nimetatakse külglöögiks (side flash). Seetõttu nõuavad eeskirjad üht ühist tugipunkti. Kui sama idee kahaneb lüüsi mõõtu — eraldi liigpingepiirik antennil, toitel ja andmesidel, igaüks oma maandusega — kehtivad samad füüsikaseadused väiksemas mastaabis.

## Kaks lähenemist, mida objektidel tegelikult kohtab

Lisatud ehk „külge keeratud“ kaitse tähendab, et paljudel lüüsidel puudub seadme sees pikse- ja ESD-kaitse. Andmeleht soovitab osta eraldi liigpingepiirikud antennile, toitele ja mõnikord ka andmesidele ning maandada need kohapeal. Seda valitakse sageli madalama baashinna või paindlikkuse tõttu. Madala riskiga, varjatud või siseruumide paigaldistel võib see olla piisav.

Sisseehitatud kaitse tähendab, et iga väline liides on kaitstud juba tehases ja kogu kaitse on seotud ühe ühise metallist maandustasandiga seadme sees. Operaatoriklassi konstruktsioonide puhul on see tasand sageli sama šassii, mis toimib ka jahutusradiaatorina. Mõlemad variandid lubavad kirjutada andmelehele „kaitstud“, kuid pikaajaline käitumine välitingimustes erineb oluliselt.

Lisatud kaitse kogu kulu ilmneb alles objektil. Iga liidese jaoks tuleb kinnitada, juhtmestada ja maandada eraldi seade; iga lisatud piirik tähendab tavaliselt ka uut kaabliläbiviiku korpuses, millest aastatega võib niiskus sisse pääseda. Tulemus sõltub paigaldaja oskusest. Kui maandused on erineval pingel, võib lähedal olev löök tekitada maandussilmuse: vool liigub kaitse seadmetest mööda elektroonikani. Kaitse halvenemist (korrosioon, lõdvenenud ühendus) on hiljem raske märgata — sageli alles järgmise tormi ajal.

Kui kaitse on osa algkonstruktsioonist, on kaetud kõik liidesed, mitte ainult antennipistik; maandusi on üks, mitte mitu; süsteem on tehases testitud tervikuna; paigaldus on lihtsam ja korpusesse tuleb vähem avasid. Avatud allikas märgib, et tehasekatsetus tagab sageli kaitse, mis ületab miinimumstandardit mitmekordselt, ja et sidepraktikas peetakse heaks maandustakistuseks alla 5 oomi — seda on ühe seotud šassii peal tehases lihtsam kinnitada kui mitme eraldi objektimaanduse puhul.

## Millal kumbki lähenemine sobib — ja mida küsida

Lisatud kaitse võib olla mõistlik väikese, vähe avatud paigaldise korral: siseruumides või varjualuses, vähese äikesega piirkonnas, lühikese eluea puhul või kui kogenud oma meeskond kontrollib iga paigaldust. Sisseehitatud kaitse on tugevam valik, kui lüüs on tõepoolest avatud: mastil või katusel, äikeseohtlikus piirkonnas, hajutatud võrgus, mida paigaldavad kolmandad osapooled, või seal, kus objektikülastus on kallis.

Enne ostu tasub küsida konkreetselt, mitte üldist „kaitstud“ märget: millistel liidestel (raadio, toide, andmeside) on liigpingekaitse ja millisel tasemel; mitu maandusühendust peab paigaldaja tegema; kas kõik ahelad on seotud ühe ühise, madala takistusega punktiga; millise standardi järgi on tase kinnitatud; kas testiti terviklikku lüüsi; kas korpusesse lisanduvad avad; kuidas teada, millal kaitse on ajas halvenenud. Paluge sidumisskeemi ja tehasetesti tulemusi kogu seadme, mitte üksikosade kohta.

Kui lüüsil on sisseehitatud kaitse, ei ole enamikus paigaldistes vaja lüüsi külge eraldi liigpingepiirikuid juurde panna; hoone või masti objekti tasandi piksekaitse on eraldi teema ja peab järgima kohalikke eeskirju. Sama konstruktsioon, mis juhib liigpingeid, aitab ka igapäevase elektrilise müra ja ESD vastu.

Neid küsimusi tasub esitada ka siis, kui võrdlete välitingimuste lüüse, nagu [KONA Macro](https://tektelic.ee/tooted/kona-macro/), [KONA Enterprise](https://tektelic.ee/tooted/kona-enterprise/) või tihedama võrgu jaoks [KONA Mega](https://tektelic.ee/tooted/kona-mega/). Tootelehel olev üldine kaitseväljend ei asenda vastuseid maanduste arvu, testistandardi ja tehasekatsetuse kohta. Ülevaate lüüsidest leiate ka [privaatse LoRaWAN-võrgu](https://tektelic.ee/lahendused/) lahenduste lehelt.

TEKTELIC tooteid müüb Eestis E2Technologies OÜ. Kui planeerite katusele või mastile paigaldatavat võrku, aitame valida lüüsi.

Allikas ja foto: [TEKTELIC](https://tektelic.com/expertise/lorawan-gateway-lightning-and-esd-protection-built-in-vs-external/)
