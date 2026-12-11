import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";
import SiteFooter from "@/components/SiteFooter";
import ActivityContactForm from "@/components/ActivityContactForm";

const BASE_URL = "https://addioalcelibato-barcellona.it";
const CANONICAL = `${BASE_URL}/attivita/notturne/night-club-di-barcellona/`;
const HERO_IMG = "/images/2017-discotecas-barcelona-L-rLf7ov.jpeg";
const ACTIVITY_NAME = "Night Club di Barcellona";

export const metadata: Metadata = {
  title: "Lap Dance e Night Club Barcellona: i migliori locali | Addio al Celibato",
  description:
    "Scopri i migliori lap dance, strip club e night club di Barcellona per un addio al celibato. Ecco anche le migliori discoteche per continuare la serata.",
  keywords:
    "night club Barcellona, lap dance Barcellona, strip club Barcellona, discoteche Barcellona, migliori discoteche Barcellona, locali notturni Barcellona, club Barcellona, vita notturna Barcellona, night club addio al celibato, discoteche addio al celibato Barcellona",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Lap Dance e Night Club Barcellona: i migliori locali | Addio al Celibato",
    description:
      "Scopri i migliori lap dance, strip club e night club di Barcellona per un addio al celibato. Ecco anche le migliori discoteche per continuare la serata.",
    url: CANONICAL,
    siteName: "Addio al Celibato Barcellona",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: `${BASE_URL}${HERO_IMG}`,
        width: 1200,
        height: 630,
        alt: "Night club e discoteche a Barcellona per addio al celibato",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lap Dance e Night Club Barcellona: i migliori locali | Addio al Celibato",
    description:
      "Scopri i migliori lap dance, strip club e night club di Barcellona per un addio al celibato. Ecco anche le migliori discoteche per continuare la serata.",
    images: [`${BASE_URL}${HERO_IMG}`],
  },
};

// ── Schema.org ────────────────────────────────────────────────────────────────

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
    { "@type": "ListItem", "position": 2, "name": "Attività", "item": `${BASE_URL}/attivita/` },
    { "@type": "ListItem", "position": 3, "name": "Notturne", "item": `${BASE_URL}/attivita/notturne/` },
    { "@type": "ListItem", "position": 4, "name": "Night Club di Barcellona", "item": CANONICAL },
  ],
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "I migliori Night Club e Discoteche di Barcellona per Addio al Celibato",
  "url": CANONICAL,
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Dollhouse Lounge Barcelona" },
    { "@type": "ListItem", "position": 2, "name": "Pussy Cat Strip Club Barcelona" },
    { "@type": "ListItem", "position": 3, "name": "Darling Strip Club Barcelona" },
    { "@type": "ListItem", "position": 4, "name": "Opium Barcelona" },
    { "@type": "ListItem", "position": 5, "name": "City Hall Barcelona" },
    { "@type": "ListItem", "position": 6, "name": "KU Barcelona" },
    { "@type": "ListItem", "position": 7, "name": "La Fira Villarroel" },
    { "@type": "ListItem", "position": 8, "name": "Otto Zutz Barcelona" },
    { "@type": "ListItem", "position": 9, "name": "Macarena Club Barcelona" },
    { "@type": "ListItem", "position": 10, "name": "M7 Club Barcelona" },
  ],
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "I migliori Night Club e Discoteche di Barcellona",
  "description":
    "Scopri i migliori lap dance, strip club e night club di Barcellona per un addio al celibato. Ecco anche le migliori discoteche per continuare la serata.",
  "url": CANONICAL,
  "inLanguage": "it",
  "isPartOf": { "@id": `${BASE_URL}/#website` },
};

// ── Local components ──────────────────────────────────────────────────────────

function Wave({ from, to }: { from: string; to: string }) {
  return (
    <div style={{ background: from, lineHeight: 0 }}>
      <svg
        viewBox="0 0 1440 70"
        height="60"
        style={{ display: "block", width: "100%" }}
        preserveAspectRatio="none"
      >
        <path
          d="M0,10 C200,70 400,0 600,40 C800,70 1000,10 1200,50 C1320,70 1380,30 1440,20 L1440,70 L0,70 Z"
          fill={to}
        />
      </svg>
    </div>
  );
}

function Para({ children, muted }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <p
      style={{
        fontSize: "0.92rem",
        lineHeight: 1.85,
        color: muted ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.82)",
        fontWeight: 400,
        marginBottom: "1rem",
        maxWidth: "72ch",
      }}
    >
      {children}
    </p>
  );
}

function SectionH2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-bebas)",
        fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
        letterSpacing: "0.03em",
        lineHeight: 1,
        color: "#fff",
        marginBottom: "1.25rem",
        marginTop: "3.5rem",
      }}
    >
      {children}
    </h2>
  );
}

function VenueSection({
  h3,
  ideale,
  children,
  last,
}: {
  h3: string;
  ideale: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div
      style={{
        marginBottom: last ? 0 : "2.5rem",
        paddingBottom: last ? 0 : "2.5rem",
        borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)",
          letterSpacing: "0.04em",
          color: "#fff",
          marginBottom: "0.85rem",
        }}
      >
        {h3}
      </h3>
      {children}
      <p
        style={{
          display: "inline-block",
          fontSize: "0.72rem",
          background: "rgba(58,117,255,0.08)",
          border: "1px solid rgba(58,117,255,0.2)",
          color: "var(--blue)",
          padding: "0.3rem 0.85rem",
          marginTop: "0.5rem",
          lineHeight: 1.5,
        }}
      >
        <strong style={{ color: "var(--blue)" }}>Ideale per:</strong> {ideale}
      </p>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function NightClubBarcellonaPage() {
  const c = await getContent();

  const tableRows = [
    { locale: "Dollhouse Lounge Barcelona", tipo: "Lap Dance / Night Club", zona: "Barcellona", ideale: "Addii al celibato e gruppi" },
    { locale: "Pussy Cat Strip Club Barcelona", tipo: "Strip Club", zona: "Barcellona", ideale: "Gruppi di amici" },
    { locale: "Darling Strip Club Barcelona", tipo: "Strip Club", zona: "Eixample", ideale: "Gruppi in centro" },
    { locale: "Opium Barcelona", tipo: "Discoteca", zona: "Barceloneta", ideale: "Grandi gruppi e feste" },
    { locale: "City Hall Barcelona", tipo: "Discoteca", zona: "Centro", ideale: "Gruppi" },
    { locale: "KU Barcelona", tipo: "Discoteca", zona: "Centro", ideale: "Gruppi di amici" },
    { locale: "La Fira Villarroel", tipo: "Discoteca", zona: "Eixample", ideale: "Gruppi e addii al celibato" },
    { locale: "Otto Zutz Barcelona", tipo: "Discoteca", zona: "Gràcia", ideale: "Gruppi e addii al celibato" },
    { locale: "Macarena Club Barcelona", tipo: "Club", zona: "Centro storico", ideale: "Piccoli gruppi" },
    { locale: "M7 Club Barcelona", tipo: "Discoteca", zona: "Montjuïc", ideale: "Gruppi" },
  ];

  const thStyle: React.CSSProperties = {
    padding: "0.75rem 1rem",
    textAlign: "left",
    fontFamily: "var(--font-bebas)",
    fontSize: "0.85rem",
    letterSpacing: "0.1em",
    color: "rgba(255,255,255,0.9)",
    fontWeight: 400,
    whiteSpace: "nowrap",
  };

  const tdStyle: React.CSSProperties = {
    padding: "0.7rem 1rem",
    fontSize: "0.8rem",
    color: "rgba(255,255,255,0.75)",
    lineHeight: 1.5,
    verticalAlign: "top",
  };

  return (
    <div style={{ background: "#000", color: "#fff", overflowX: "hidden" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      {/* ════════════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════════════ */}
      <section
        className="activity-hero"
        style={{
          minHeight: "65svh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "8rem 6vw 5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Image
          src={HERO_IMG}
          alt="Discoteche e night club a Barcellona per addio al celibato"
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0.92) 100%)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <p
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(0.75rem, 1.4vw, 0.95rem)",
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.45)",
              marginBottom: "0.5rem",
            }}
          >
            — ATTIVITÀ NOTTURNE
          </p>
          <h1
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              letterSpacing: "-0.02em",
              lineHeight: 0.9,
              color: "#fff",
              margin: "0 0 1.5rem",
              maxWidth: "20ch",
            }}
          >
            I migliori Night Club e Discoteche di Barcellona
          </h1>
        </div>
      </section>

      <div style={{ height: "2px", background: "rgba(255,255,255,0.04)" }} />

      {/* ════════════════════════════════════════════════════════════════
          MAIN CONTENT
      ════════════════════════════════════════════════════════════════ */}
      <section style={{ padding: "5rem 6vw 6rem" }}>
        <div
          className="activity-detail-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 360px",
            gap: "5rem",
            alignItems: "start",
          }}
        >
          {/* ── Left: content ─────────────────────────────────────────── */}
          <div>
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb" style={{ marginBottom: "2.5rem" }}>
              <ol
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.25rem 0.4rem",
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  fontSize: "0.72rem",
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                <li>
                  <a
                    href="/"
                    style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
                  >
                    Home
                  </a>
                </li>
                <li aria-hidden>›</li>
                <li>
                  <a
                    href="/attivita/"
                    style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
                  >
                    Attività
                  </a>
                </li>
                <li aria-hidden>›</li>
                <li>
                  <a
                    href="/attivita/notturne/"
                    style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
                  >
                    Notturne
                  </a>
                </li>
                <li aria-hidden>›</li>
                <li
                  style={{ color: "rgba(255,255,255,0.85)" }}
                  aria-current="page"
                >
                  Night Club di Barcellona
                </li>
              </ol>
            </nav>

            {/* ── INTRODUZIONE ─────────────────────────────────────────── */}
            <Para>
              Se stai organizzando un{" "}
              <strong>
                <a href="/" style={{ color: "#fff", textDecoration: "none" }}>
                  addio al celibato a Barcellona
                </a>
              </strong>{" "}
              e vuoi vivere una vera serata di festa, scegliere il locale giusto è
              fondamentale.
            </Para>
            <Para>
              Barcellona offre tantissime possibilità per la vita notturna: dai{" "}
              <strong>lap dance e strip club</strong>, dove trovare intrattenimento per
              adulti, alle grandi <strong>discoteche di Barcellona</strong>, dove
              continuare la serata fino a tarda notte.
            </Para>
            <Para>
              Abbiamo selezionato alcune delle migliori opzioni per una serata di addio
              al celibato, distinguendo tra <strong>lap dance night club</strong> e{" "}
              <strong>discoteche</strong>. In questo modo puoi scegliere facilmente il
              tipo di serata più adatto al tuo gruppo.
            </Para>

            {/* ════════════════════════════════════════════════════════
                SEZIONE 1 — LAP DANCE / NIGHT CLUB
            ════════════════════════════════════════════════════════ */}

            {/* Section label */}
            <div
              style={{
                display: "inline-block",
                fontFamily: "var(--font-bebas)",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                color: "var(--blue)",
                border: "1px solid rgba(58,117,255,0.35)",
                padding: "0.25rem 0.75rem",
                marginTop: "2rem",
                marginBottom: "0.5rem",
              }}
            >
              SEZIONE 1
            </div>

            <SectionH2>I migliori Lap Dance Night Club di Barcellona</SectionH2>

            <Para>
              Se per il vostro addio al celibato cercate un&apos;atmosfera più esclusiva
              e un locale dedicato al{" "}
              <strong>lap dance e all&apos;intrattenimento per adulti</strong>, Barcellona
              offre diverse alternative.
            </Para>
            <Para>Tra i locali più interessanti per una serata di questo tipo troviamo:</Para>

            <div style={{ marginTop: "2rem" }}>
              {/* Dollhouse */}
              <VenueSection
                h3="Dollhouse Lounge Barcelona"
                ideale="addii al celibato, gruppi di amici, serate VIP e chi cerca un ambiente più esclusivo"
              >
                <Para>
                  Il <strong>Dollhouse Lounge Barcelona</strong> è una delle opzioni che
                  consigliamo per chi cerca un ambiente elegante e un&apos;esperienza più
                  esclusiva.
                </Para>
                <Para>
                  Il locale combina l&apos;atmosfera di un lounge bar con
                  l&apos;intrattenimento e la presenza di hostess, creando un ambiente
                  particolarmente adatto a gruppi che vogliono festeggiare un{" "}
                  <strong>addio al celibato a Barcellona</strong>.
                </Para>
                <Para>
                  È una buona scelta se preferite un locale più raccolto rispetto alle
                  grandi discoteche e volete iniziare la serata con drink, musica e
                  intrattenimento.
                </Para>
              </VenueSection>

              {/* Pussy Cat */}
              <VenueSection
                h3="Pussy Cat Strip Club Barcelona"
                ideale="gruppi di amici e addii al celibato che cercano uno strip club tradizionale"
              >
                <Para>
                  Il <strong>Pussy Cat Strip Club Barcelona</strong> è un&apos;altra
                  alternativa per chi cerca un vero e proprio strip club a Barcellona.
                </Para>
                <Para>
                  Il locale propone un&apos;atmosfera dedicata all&apos;intrattenimento per
                  adulti ed è particolarmente indicato per gruppi di amici che vogliono
                  inserire uno spettacolo di lap dance nel programma della serata.
                </Para>
              </VenueSection>

              {/* Darling */}
              <VenueSection
                h3="Darling Strip Club Barcelona"
                ideale="gruppi che vogliono rimanere nel centro di Barcellona e combinare più locali durante la stessa serata"
                last
              >
                <Para>
                  Il <strong>Darling Strip Club Barcelona</strong>, nel quartiere
                  dell&apos;Eixample, è un&apos;altra possibilità per chi vuole trascorrere
                  una parte della serata in uno strip club.
                </Para>
                <Para>
                  La posizione centrale lo rende interessante anche per organizzare una
                  serata combinando cena, cocktail, spettacolo e successivamente una
                  discoteca.
                </Para>
              </VenueSection>
            </div>

            {/* ════════════════════════════════════════════════════════
                SEZIONE 2 — DISCOTECHE
            ════════════════════════════════════════════════════════ */}

            {/* Section label */}
            <div
              style={{
                display: "inline-block",
                fontFamily: "var(--font-bebas)",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                color: "var(--blue)",
                border: "1px solid rgba(58,117,255,0.35)",
                padding: "0.25rem 0.75rem",
                marginTop: "3.5rem",
                marginBottom: "0.5rem",
              }}
            >
              SEZIONE 2
            </div>

            <SectionH2 >Le migliori Discoteche di Barcellona</SectionH2>

            <Para>
              Dopo il lap dance o semplicemente per chi preferisce una serata di festa
              tradizionale, Barcellona offre una scelta enorme di discoteche. Puoi
              trovare una panoramica completa anche nella nostra sezione dedicata alle{" "}
              <a
                href="/addio-al-nubilato/migliori-discoteche-barcellona/"
                style={{ color: "var(--blue)", textDecoration: "none" }}
              >
                migliori discoteche di Barcellona
              </a>
              .
            </Para>
            <Para>
              Ecco alcune delle opzioni più interessanti per continuare la notte.
            </Para>

            <div style={{ marginTop: "2rem" }}>
              {/* Opium */}
              <VenueSection
                h3="Opium Barcelona"
                ideale="gruppi, feste, musica commerciale e serate sul mare"
              >
                <Para>
                  Situato direttamente sul lungomare della Barceloneta,{" "}
                  <strong>Opium Barcelona</strong> è uno dei locali più conosciuti della
                  città.
                </Para>
                <Para>
                  La posizione vicino alla spiaggia, l&apos;ambiente elegante e la
                  programmazione musicale lo rendono una delle alternative più interessanti
                  per chi vuole vivere una notte in stile club internazionale.
                </Para>
                <Para>
                  È particolarmente indicato per gruppi che vogliono concludere un{" "}
                  <strong>addio al celibato a Barcellona</strong> in una grande discoteca.
                </Para>
              </VenueSection>

              {/* City Hall */}
              <VenueSection
                h3="City Hall Barcelona"
                ideale="gruppi che vogliono una discoteca centrale e una serata all'insegna della musica e del ballo"
              >
                <Para>
                  <strong>City Hall Barcelona</strong> si trova in pieno centro, sulla
                  Rambla de Catalunya, e occupa uno storico edificio teatrale.
                </Para>
                <Para>
                  La sua posizione centrale è uno dei principali vantaggi: è facile
                  inserirlo all&apos;interno di un itinerario serale con cena e altri locali
                  dell&apos;Eixample.
                </Para>
              </VenueSection>

              {/* KU */}
              <VenueSection
                h3="KU Barcelona"
                ideale="gruppi di amici e serate all'insegna della musica e del ballo"
              >
                <Para>
                  <strong>KU Barcelona</strong> è una delle alternative da prendere in
                  considerazione per chi vuole continuare la serata in una discoteca nel
                  centro della città.
                </Para>
                <Para>
                  Il locale è particolarmente interessante per gruppi di amici e per chi
                  vuole inserire una discoteca all&apos;interno di un programma completo di{" "}
                  <strong>addio al celibato a Barcellona</strong>.
                </Para>
              </VenueSection>

              {/* La Fira */}
              <VenueSection
                h3="La Fira Villarroel"
                ideale="gruppi di amici e addii al celibato"
              >
                <Para>
                  <strong>La Fira Villarroel</strong> è un&apos;altra opzione per chi cerca
                  una serata di musica e ballo a Barcellona.
                </Para>
                <Para>
                  Il locale può essere interessante per gruppi che vogliono inserire una
                  discoteca all&apos;interno del programma di un{" "}
                  <strong>addio al celibato</strong>, soprattutto dopo cena o dopo aver
                  trascorso la prima parte della serata in un night club.
                </Para>
              </VenueSection>

              {/* Otto Zutz */}
              <VenueSection
                h3="Otto Zutz Barcelona"
                ideale="gruppi di amici, addii al celibato e serate di festa"
              >
                <Para>
                  <strong>Otto Zutz Barcelona</strong> è uno dei locali storici della vita
                  notturna della città e rappresenta un&apos;altra alternativa per chi vuole
                  ballare e continuare la festa fino a tarda notte.
                </Para>
                <Para>
                  Il locale è particolarmente interessante per gruppi di amici che cercano
                  una serata in discoteca durante il loro{" "}
                  <strong>addio al celibato a Barcellona</strong>.
                </Para>
              </VenueSection>

              {/* Macarena */}
              <VenueSection
                h3="Macarena Club Barcelona"
                ideale="piccoli gruppi e chi vuole continuare la serata nel centro di Barcellona"
              >
                <Para>
                  Il <strong>Macarena Club Barcelona</strong>, nel cuore del centro
                  storico, è un locale più piccolo rispetto alle grandi discoteche del
                  lungomare.
                </Para>
                <Para>
                  È interessante soprattutto per chi preferisce un ambiente più raccolto e
                  una serata in un club nel centro della città.
                </Para>
              </VenueSection>

              {/* M7 */}
              <VenueSection
                h3="M7 Club Barcelona"
                ideale="gruppi che cercano una discoteca dove ballare fino a tarda notte"
                last
              >
                <Para>
                  Un&apos;altra alternativa è <strong>M7 Club Barcelona</strong>, situato
                  nella zona di Montjuïc.
                </Para>
                <Para>
                  È una soluzione interessante per gruppi che cercano una discoteca dove
                  ballare fino a tarda notte e vogliono inserire il club all&apos;interno di
                  un programma completo di addio al celibato.
                </Para>
              </VenueSection>
            </div>

            {/* ── TABELLA COMPARATIVA ─────────────────────────────────── */}
            <div style={{ marginTop: "3rem" }}>
              <p
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.22em",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: "1rem",
                  textTransform: "uppercase",
                }}
              >
                — RIEPILOGO
              </p>
              <div
                style={{
                  overflowX: "auto",
                  WebkitOverflowScrolling: "touch",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    minWidth: "560px",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        background: "rgba(58,117,255,0.1)",
                        borderBottom: "1px solid rgba(58,117,255,0.2)",
                      }}
                    >
                      <th style={thStyle}>Locale</th>
                      <th style={thStyle}>Tipo</th>
                      <th style={thStyle}>Zona</th>
                      <th style={thStyle}>Ideale per</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row, i) => (
                      <tr
                        key={i}
                        style={{
                          borderBottom: "1px solid rgba(255,255,255,0.04)",
                          background:
                            i % 2 === 0
                              ? "rgba(255,255,255,0.01)"
                              : "transparent",
                        }}
                      >
                        <td style={{ ...tdStyle, fontWeight: 600, color: "rgba(255,255,255,0.88)" }}>
                          {row.locale}
                        </td>
                        <td style={tdStyle}>{row.tipo}</td>
                        <td style={tdStyle}>{row.zona}</td>
                        <td style={tdStyle}>{row.ideale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── LAP DANCE O DISCOTECA ───────────────────────────────── */}
            <SectionH2>Lap Dance o discoteca: quale scegliere?</SectionH2>

            <Para>Dipende dal tipo di serata che avete in mente.</Para>
            <Para>
              Un <strong>lap dance club di Barcellona</strong> è più indicato se cercate
              un&apos;atmosfera dedicata all&apos;intrattenimento per adulti e volete
              trascorrere qualche ora in un ambiente più raccolto.
            </Para>
            <Para>
              Una <strong>discoteca</strong>, invece, è la scelta migliore se il vostro
              obiettivo principale è ballare, ascoltare musica e fare festa insieme a un
              pubblico più numeroso.
            </Para>
            <Para>
              Per un <strong>addio al celibato a Barcellona</strong>, una soluzione molto
              popolare è combinare le due esperienze: prima cena e lap dance, poi
              discoteca fino a tarda notte.
            </Para>

            {/* ── COME ORGANIZZARE ────────────────────────────────────── */}
            <SectionH2>Come organizzare una serata perfetta a Barcellona</SectionH2>

            <Para>
              Se siete a Barcellona per un <strong>addio al celibato</strong>, non è
              necessario scegliere un solo locale per tutta la notte.
            </Para>
            <Para>Un programma molto più divertente può essere:</Para>
            <p
              style={{
                fontSize: "0.92rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.92)",
                fontWeight: 600,
                margin: "0.5rem 0 1rem",
                padding: "0.85rem 1.25rem",
                background: "rgba(58,117,255,0.08)",
                borderLeft: "3px solid var(--blue)",
              }}
            >
              Cena → cocktail → lap dance / night club → discoteca
            </p>
            <Para>
              In questo modo potete iniziare la serata con una buona cena, passare
              qualche ora in un <strong>lap dance club di Barcellona</strong> e concludere
              la notte ballando in una delle grandi discoteche della città.
            </Para>
            <Para>
              Se invece preferite una serata più semplice, possiamo aiutarvi a scegliere
              direttamente il locale più adatto al vostro gruppo. Scopri anche le{" "}
              <a
                href="/attivita/notturne/"
                style={{ color: "var(--blue)", textDecoration: "none" }}
              >
                altre attività notturne a Barcellona
              </a>{" "}
              disponibili per il tuo addio al celibato.
            </Para>

            {/* ── CTA FINALE ──────────────────────────────────────────── */}
            <SectionH2>Vuoi organizzare il tuo addio al celibato a Barcellona?</SectionH2>

            <Para>
              Se non vuoi perdere tempo a confrontare locali, orari, prezzi e modalità di
              ingresso, contattaci.
            </Para>
            <Para>
              Possiamo consigliarti il{" "}
              <strong>night club o la discoteca più adatta al tuo gruppo</strong> e
              aiutarti a organizzare una serata completa di addio al celibato a Barcellona.
            </Para>
            <Para>
              <strong>Richiedi un preventivo gratuito</strong> e raccontaci quanti siete,
              quando arrivate e che tipo di serata state cercando.
            </Para>
            <Para muted>La festa può iniziare!</Para>

            <a
              href="/addio-al-celibato-barcellona-contatti/"
              className="neon-cta"
              style={{ display: "inline-flex", marginTop: "0.5rem" }}
            >
              RICHIEDI PREVENTIVO GRATUITO <ArrowUpRight size={16} />
            </a>
          </div>

          {/* ── Right: sticky contact form ────────────────────────────── */}
          <div style={{ position: "sticky", top: "6rem" }}>
            <div
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "2rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "clamp(1.3rem, 2vw, 1.8rem)",
                  letterSpacing: "0.04em",
                  color: "#fff",
                  marginBottom: "0.4rem",
                }}
              >
                RICHIEDI PREVENTIVO
              </h3>
              <p
                style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.5,
                  marginBottom: "1.5rem",
                }}
              >
                Per <strong style={{ color: "#fff" }}>{ACTIVITY_NAME}</strong>. Risposta
                entro poche ore, nessun impegno.
              </p>
              <ActivityContactForm activityName={ACTIVITY_NAME} />
              <div
                style={{
                  marginTop: "1.5rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.72rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: "0.75rem",
                  }}
                >
                  O contattaci direttamente
                </p>
                <a
                  href={`https://wa.me/${c.site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.88)",
                    textDecoration: "none",
                    fontWeight: 500,
                    marginBottom: "0.4rem",
                  }}
                >
                  <span style={{ color: "var(--blue)" }}>WhatsApp</span>
                  <span>{c.site.phone}</span>
                </a>
                <a
                  href={`mailto:${c.site.email}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    fontSize: "0.82rem",
                    color: "rgba(255,255,255,0.75)",
                    textDecoration: "none",
                    fontWeight: 400,
                  }}
                >
                  <span style={{ color: "var(--blue)" }}>Email</span>
                  <span>{c.site.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "0 6vw 6rem" }}>
        <p
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
            marginBottom: "1.25rem",
            fontWeight: 600,
          }}
        >
          — GALLERY
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "2px",
          }}
        >
          {[
            { src: "/images/2017-discotecas-barcelona-L-rLf7ov.jpeg", alt: "Discoteca a Barcellona per addio al celibato" },
            { src: "/images/2017-migliori-discoteche-di-barcellona-2.jpg", alt: "Migliori discoteche di Barcellona" },
          ].map(({ src, alt }) => (
            <div
              key={src}
              style={{ aspectRatio: "4/3", overflow: "hidden", background: "#0c0c0c" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} className="gallery-img" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
