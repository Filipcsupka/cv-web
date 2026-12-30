import React from "react";
import { company, privacyRetention } from "./company";

export function Privacy() {
  const email = <a href={`mailto:${company.email}`}>{company.email}</a>;

  return (
    <main className="privacy-page">
      <a href="/">← Späť na úvod</a>
      <h1>Ochrana osobných údajov</h1>
      <h2>Prevádzkovateľ</h2>
      <p>{company.name}, {company.address}, IČO {company.registrationNumber}. Kontakt {email}.</p>

      <h2>Aké údaje spracúvame</h2>
      <ul>
        <li><strong>AI chat:</strong> pri otvorení portfólia sa služba overí na adrese ai.filipcsupka.online. Keď odošlete otázku, prehliadač ju pošle na túto adresu na vytvorenie odpovede. Do technického logu sa zapisuje prvých 120 znakov otázky.</li>
        <li><strong>LobbyAI:</strong> prehliadač načítava skript a vnorený rámec z lobby-api.filipcsupka.online. Pri odoslaní sa otázka spracuje na vytvorenie odpovede. Do databázy sa ukladá najviac 1 000 znakov otázky a do technického logu jej prvých 120 znakov.</li>
        <li><strong>Google Fonts:</strong> prehliadač načítava písma z fonts.googleapis.com a fonts.gstatic.com. Google pri týchto požiadavkách dostáva vašu IP adresu.</li>
        <li><strong>Prístupové logy webového servera:</strong> pri návšteve sa zaznamenáva IP adresa, čas a požiadavka, stav a veľkosť odpovede, odkazujúca adresa a identifikácia prehliadača. Logy slúžia na prevádzku a diagnostiku webu.</li>
      </ul>

      <h2>Právny základ</h2>
      <p>Údaje v prístupových logoch a údaje pri načítavaní písiem cez Google Fonts spracúvame na základe oprávneného záujmu prevádzkovateľa na prevádzke a bezpečnosti webu podľa čl. 6 ods. 1 písm. f) GDPR. Na rovnakom právnom základe spracúvame otázky v AI chate a LobbyAI, aby sme na ne mohli odpovedať a zabezpečiť prevádzku oboch služieb.</p>

      <h2>Príjemca údajov</h2>
      <p>Príjemcom údajov je poskytovateľ hostingu Hetzner Online GmbH v Nemecku. Backend AI chatu beží na vlastnom hardvéri prevádzkovateľa.</p>
      {privacyRetention && <p>Údaje uchovávame {privacyRetention}.</p>}

      <h2>Vaše práva</h2>
      <p>Máte právo požiadať o prístup k svojim osobným údajom a o ich opravu. Za podmienok GDPR môžete požiadať aj o ich vymazanie, obmedzenie spracúvania alebo prenos údajov a môžete namietať proti spracúvaniu.</p>
      <p>Svoje práva môžete uplatniť na adrese {email}. Môžete sa obrátiť aj na <a href="https://dataprotection.gov.sk/sk/dotknute-osoby/prava-dotknutych-osob-slovensko/">Úrad na ochranu osobných údajov Slovenskej republiky</a> s návrhom na začatie konania.</p>
    </main>
  );
}
