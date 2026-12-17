export const links = [
  { href: '/obchodni-podminky/', label: 'Obchodní podmínky' },
  { href: '/ochrana-osobnich-udaju/', label: 'Ochrana osobních údajů' },
  { href: '/cookies/', label: 'Informace o cookies' },
  { href: '/reklamace/', label: 'Reklamace' },
  { href: '/odstoupeni-od-smlouvy/', label: 'Odstoupit od smlouvy online' },
  { href: '/adr/', label: 'Mimosoudní řešení sporů' },
  { href: '/pristupnost/', label: 'Přístupnost' },
];

export interface Section { title: string; text: string; items?: string[]; link?: { href: string; label: string } }
export interface InfoPage { title: string; description: string; draft?: boolean; sections: Section[] }
export const infoPages: Record<string, InfoPage> = {
  '/o-nas/': {
    title: 'O Vymalujsi', description: 'Místo pro omalovánky podle čísel a chvíle, které patří jen tobě.',
    sections: [{ title: 'Malý rituál. Velký příběh.', text: 'Vymalujsi připravujeme pro všechny, kdo mají rádi barvy, objevování obrázků a klidné tvoření. V nabídce počítáme s knihami Hachette a fixy POSCA.' }, { title: 'Obchod právě připravujeme', text: 'Prohlížíš si demonstrační verzi. Produktové obálky a ceny jsou ilustrační a objednávky zatím nepřijímáme.' }],
  },
  '/kontakt/': {
    title: 'Kontakt a provozovatel', description: 'Kontaktní a identifikační údaje obchodu Vymalujsi.', draft: true,
    sections: [{ title: 'Kdo obchod provozuje', text: 'Identifikační údaje zatím nebyly dodány.', items: ['Název nebo jméno provozovatele — doplnit.', 'IČO, případně DIČ a rejstříkový zápis — doplnit.', 'Sídlo a kontaktní adresa — doplnit.', 'E-mail a telefon — doplnit.', 'Adresa pro reklamace a vrácení zboží — doplnit.'] }, { title: 'Spojení se zákaznickou podporou', text: 'Kontaktní kanály zveřejníme před otevřením obchodu. Tato ukázka neodesílá zprávy a nesbírá kontaktní údaje.' }],
  },
  '/doprava-a-platba/': {
    title: 'Doprava a platba', description: 'Přehled dopravy, plateb a dodacích podmínek Vymalujsi.', draft: true,
    sections: [{ title: 'Doručení', text: 'Konkrétní způsoby doručení, ceny a dodací lhůty budou zveřejněny před spuštěním prodeje.', items: ['Dopravci, cílové země a výdejní místa — doplnit.', 'Cena dopravy a případné podmínky dopravy zdarma — doplnit.', 'Obvyklá doba expedice a doručení — doplnit.'] }, { title: 'Platba', text: 'Dostupné platební metody a případné poplatky zatím nejsou stanovené. Ukázka nepřijímá platby ani objednávky.' }],
  },
  '/obchodni-podminky/': {
    title: 'Obchodní podmínky', description: 'Podmínky nákupu v obchodě Vymalujsi a informace pro spotřebitele.', draft: true,
    sections: [{ title: 'Stav dokumentu', text: 'Toto je připravená struktura podmínek pro český spotřebitelský e-shop. Finální podmínky se doplní podle skutečného provozovatele a způsobu prodeje.' }, { title: 'Údaje a uzavření smlouvy', text: 'Je potřeba doplnit identifikaci prodávajícího, způsob objednání, okamžik uzavření smlouvy, jazyk smlouvy, uchovávání smlouvy a opravu chyb před odesláním objednávky.' }, { title: 'Cena, dodání a platba', text: 'Je potřeba doplnit konečné ceny včetně daní a poplatků, náklady na dodání, platební metody, splatnost a podmínky doručení.' }, { title: 'Práva spotřebitele', text: 'Podmínky musí popsat zákonná práva z vadného plnění, reklamační postup, odstoupení od smlouvy, náklady na vrácení a dostupnou online funkci pro odstoupení.', link: { href: '/odstoupeni-od-smlouvy/', label: 'Odstoupení od smlouvy a formulář' } }, { title: 'Řešení sporů', text: 'Informace o příslušném subjektu mimosoudního řešení spotřebitelských sporů jsou připravené na samostatné stránce.', link: { href: '/adr/', label: 'Informace o ADR' } }],
  },
  '/ochrana-osobnich-udaju/': {
    title: 'Ochrana osobních údajů', description: 'Informace o ochraně osobních údajů a soukromí na Vymalujsi.', draft: true,
    sections: [{ title: 'Správce osobních údajů', text: 'Jméno nebo název správce, jeho sídlo a kontaktní údaje budou doplněny společně s identifikací provozovatele.' }, { title: 'Co dělá tato ukázka', text: 'Stránka nemá zákaznické účty, newsletter, platební bránu, analytiku ani reklamní nástroje. Vyhledávání a vybarvování probíhá pouze ve tvém prohlížeči. Formulář pro odstoupení nic neodesílá. Font i obrázky se načítají ze stejného webu.' }, { title: 'Provozní údaje serveru', text: 'Při návštěvě server technicky obdrží údaje potřebné k doručení stránky, například IP adresu a údaje o požadavku. Zda a jak dlouho je ukládá, závisí na zvoleném hostingu, který zatím není stanoven.' }, { title: 'Co doplníme pro ostrý obchod', text: 'U každého účelu zpracování je potřeba uvést právní základ, kategorie údajů, příjemce a zpracovatele, dobu uchování, případné předávání mimo EU a informace o právech zákazníků.' }, { title: 'Tvoje práva', text: 'Podle okolností máš právo požadovat přístup k údajům, opravu, výmaz, omezení zpracování nebo přenositelnost, vznést námitku a odvolat souhlas. Stížnost lze podat Úřadu pro ochranu osobních údajů.', link: { href: 'https://uoou.gov.cz/', label: 'Úřad pro ochranu osobních údajů' } }],
  },
  '/cookies/': {
    title: 'Informace o cookies', description: 'Jak Vymalujsi používá cookies a místní úložiště.',
    sections: [{ title: 'Ukázka bez sledování', text: 'Tato verze nepoužívá cookies, localStorage ani podobné trvalé úložiště. Neobsahuje analytické ani marketingové nástroje. Rozehraný obrázek a hledaný výraz zůstávají pouze v paměti stránky a po obnovení se smažou.' }, { title: 'Souhlas s cookies', text: 'V této verzi proto nezobrazujeme cookie lištu. Případné budoucí analytické nebo marketingové nástroje budou vyžadovat odpovídající nastavení souhlasu před jejich spuštěním.', link: { href: 'https://uoou.gov.cz/verejnost/qa-otazky-a-odpovedi/cookies', label: 'Informace ÚOOÚ o cookies' } }],
  },
  '/reklamace/': {
    title: 'Reklamace', description: 'Jak uplatnit reklamaci v obchodě Vymalujsi.', draft: true,
    sections: [{ title: 'Kam se obrátit', text: 'Před otevřením obchodu doplníme kontaktní e-mail a adresu pro uplatnění reklamace. Tato demonstrační verze reklamace nepřijímá.' }, { title: 'Co k reklamaci připravit', text: 'Pomůže identifikace nákupu, popis vady a požadovaný způsob vyřízení. Zákonná práva kupujícího nelze podmiňovat například uchováním původního obalu.' }, { title: 'Postup a lhůty', text: 'Pro skutečný prodej se doplní informace o právech z vadného plnění, potvrzení přijetí reklamace a zákonných lhůtách. Spotřebitelská reklamace se obecně vyřizuje nejpozději do 30 dnů, pokud se strany nedohodnou na delší lhůtě.', link: { href: 'https://coi.gov.cz/pro-podnikatele/informace-pro-prodejce-zbozi-a-sluzeb/reklamace-zbozi-a-sluzeb/', label: 'Informace České obchodní inspekce' } }],
  },
  '/odstoupeni-od-smlouvy/': {
    title: 'Odstoupit od smlouvy online', description: 'Informace a ukázka online odstoupení od smlouvy pro Vymalujsi.', draft: true,
    sections: [{ title: 'Vrácení zboží', text: 'U běžného nákupu zboží přes internet má spotřebitel zpravidla právo odstoupit od smlouvy do 14 dnů od převzetí. Výjimky, přesné poučení, náklady na vrácení a adresu příjemce doplníme podle skutečné nabídky a provozovatele.' }, { title: 'Online odstoupení', text: 'Pro ostrý prodej je potřeba zajistit snadno dostupnou online funkci pro odstoupení, přehled před potvrzením a následné potvrzení přijetí včetně obsahu a času. Samotná statická stránka odeslání ani potvrzovací e-mail nezajišťuje.' }, { title: 'Vzorové prohlášení', text: 'Níže si lze připravit místní textovou ukázku. Neodesílá se prodávajícímu a nejedná se o skutečné podání odstoupení. Doplnit je nutné identifikaci a adresu příjemce.' }],
  },
  '/adr/': {
    title: 'Mimosoudní řešení sporů', description: 'Informace o mimosoudním řešení spotřebitelských sporů.',
    sections: [{ title: 'Česká obchodní inspekce', text: 'Pokud se spotřebitelský spor nepodaří vyřešit přímo s prodávajícím, je u běžného prodeje tohoto zboží příslušným subjektem mimosoudního řešení sporů Česká obchodní inspekce.', link: { href: 'https://coi.gov.cz/informace-o-adr/', label: 'ČOI — informace a postup ADR' } }, { title: 'Evropská platforma ODR', text: 'Evropská platforma ODR ukončila činnost 20. července 2025. Odkaz na tuto ukončenou platformu proto nepoužíváme.', link: { href: 'https://mpo.gov.cz/cz/ochrana-spotrebitele/mimosoudni-reseni-spotrebitelskych-sporu-adr/skoncila-informacni-povinnost-obchodniku-o-platforme-odr--288708/', label: 'Informace Ministerstva průmyslu a obchodu' } }],
  },
  '/pristupnost/': {
    title: 'Přístupnost webu', description: 'Ovládání stránky, pohybu a vybarvování na Vymalujsi.',
    sections: [{ title: 'Ovládání klávesnicí', text: 'Na začátku stránky je odkaz pro přeskočení na hlavní obsah. Ovládací prvky mají viditelný stav zaměření. Mobilní menu, vyhledávání, dialogy i omalovánku lze ovládat klávesnicí.' }, { title: 'Animace pod tvojí kontrolou', text: 'Animaci lze pozastavit nebo znovu spustit. Pokud máš v systému zapnuté omezení pohybu, obrázek se zobrazí hotový a automaticky se nerozpohybuje. Stejnou volbu můžeš kdykoli změnit tlačítkem na stránce.' }, { title: 'Čtení a zobrazení', text: 'Běžný text má výchozí velikost 16 px a lze jej zvětšovat nastavením prohlížeče. Web se přizpůsobuje šířce obrazovky. Nákupní informace nejsou vyjádřeny jen barvou.' }, { title: 'Stav ověření', text: 'Přístupnost je součástí návrhu a technického testování. Tato informace nepředstavuje nezávislou certifikaci shody. Kontaktní údaj pro hlášení problémů doplníme před spuštěním obchodu.' }],
  },
  '/jak-zacit/': {
    title: 'Jak začít s vybarvováním', description: 'První kroky s omalovánkami podle čísel.',
    sections: [{ title: 'Vyber si příběh', text: 'Začni motivem, který tě baví. Čísla na omalovánce odkazují na přiloženou barevnou legendu.' }, { title: 'Připrav si barvy', text: 'Řiď se doporučením konkrétní knihy a pomůcek. Novou barvu nejprve vyzkoušej na zkušebním místě a podle použitého materiálu si podlož stránku.' }, { title: 'Nech obrázek vzniknout', text: 'Vybarvuj odpovídající políčka a sleduj, jak se motiv postupně odhaluje. Pro první vyzkoušení poslouží interaktivní sova na naší hlavní stránce.', link: { href: '/#omalovanka', label: 'Vyzkoušet omalovánku' } }],
  },
};

export const products = [
  { id: 'klasika', name: 'Grands classiques', brand: 'Hachette', note: 'Coloriages mystères', price: '449 Kč', image: '/assets/images/grands-classiques-maketa.webp', width: 500, height: 677, beginner: false },
  { id: 'zacatecnici', name: 'Spécial débutants', brand: 'Hachette', note: 'Pro první barevný příběh', price: '449 Kč', image: '/assets/images/debutants-maketa.webp', width: 500, height: 637, beginner: true },
];
