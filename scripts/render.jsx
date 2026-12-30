import React from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { Root } from "../static/app";
import { pages, siteOrigin } from "../static/copy";
import { Privacy } from "../static/privacy";
import { privacyPath } from "../static/company";

function renderDocument(template, fields) {
  return template.replace(/{{(lang|metadata|body|scripts)}}/g, (_, field) => fields[field]);
}

function Metadata({ title, description, keywords, locale, path, alternate = false }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={locale} />
      <meta property="og:url" content={siteOrigin + path} />
      {alternate && (
        <>
          <link rel="alternate" hrefLang="sk" href={siteOrigin + pages.sk.path} />
          <link rel="alternate" hrefLang="en" href={siteOrigin + pages.en.path} />
          <link rel="alternate" hrefLang="x-default" href={siteOrigin + pages.sk.path} />
        </>
      )}
    </>
  );
}

export function renderPages(template) {
  const localized = Object.entries(pages).map(([lang, { title, description, keywords, locale, path }]) => ({
    path,
    html: renderDocument(template, {
      lang,
      metadata: renderToStaticMarkup(<Metadata {...{ title, description, keywords, locale, path }} alternate />)
        .replaceAll(" hrefLang=", " hreflang="),
      body: renderToString(<Root lang={lang} />),
      scripts: renderToStaticMarkup(
        <>
          <script src="/site.js" defer />
          <script async src="https://lobby-api.filipcsupka.online/widget/widget.js"
            data-hotel="lobby_7hDss6jT521xMwLBp-juIwjQ5fLt2wt_" data-lang={lang} />
        </>,
      ),
    }),
  }));
  const privacy = {
    path: privacyPath,
    html: renderDocument(template, {
      lang: "sk",
      metadata: renderToStaticMarkup(
        <Metadata title="Ochrana osobných údajov | DevOps s. r. o."
          description="Ako DevOps s. r. o. spracúva údaje návštevníkov webu a ako môžete uplatniť svoje práva."
          locale={pages.sk.locale} path={privacyPath} />,
      ),
      body: renderToStaticMarkup(<Privacy />),
      scripts: "",
    }),
  };
  return [...localized, privacy];
}
