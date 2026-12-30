import React from "react";
import { Backdrop, Hero, useIsMobile } from "./core";
import {
  ServicesSection, ReferencesSection, CompanyDetails, StackSection, ExperienceSection, AboutSection, ContactSection,
} from "./sections";
import { gsap, ScrollTrigger, initSmoothScroll, ClickSpark, VelocityMarquee } from "./fx";
import { ChatWidget } from "./chat-widget";
import { pages } from "./copy";
import { privacyPath } from "./company";

export function Root({ lang }) {
  const isMobile = useIsMobile();
  const [active, setActive] = React.useState("hero");
  const [scrolled, setScrolled] = React.useState(false);
  const barRef = React.useRef(null);

  const { data } = pages[lang];
  const alternateLang = lang === "sk" ? "en" : "sk";
  const navItems = Object.entries(data.ui.nav).map(([id, label]) => ({ id, label }));

  React.useEffect(() => {
    initSmoothScroll();

    // scroll progress + nav state, all through ScrollTrigger
    const triggers = [
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (self) => {
          if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          setScrolled((s) => { const n = window.scrollY > 40; return s === n ? s : n; });
        },
      }),
      ...navItems.map((n) => ScrollTrigger.create({
        trigger: `#${n.id}`, start: "top 50%", end: "bottom 50%",
        onToggle: (self) => { if (self.isActive) setActive(n.id); },
      })),
    ];
    // late layout shifts (fonts, widget) move trigger positions
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    return () => {
      triggers.forEach((t) => t.kill());
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div style={{
      color: "#edf7ff", minHeight: "100vh",
      fontFamily: "'JetBrains Mono', monospace", position: "relative",
    }}>
      <Backdrop />

      {/* scroll progress bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 2,
        zIndex: 100, background: "rgba(66,224,255,0.08)",
      }}>
        <div ref={barRef} style={{
          height: "100%", width: "100%", transformOrigin: "left", transform: "scaleX(0)",
          background: "linear-gradient(90deg, #42e0ff, #5cffb1)",
          boxShadow: "0 0 12px #42e0ff",
        }} />
      </div>

      {/* Nav */}
      <nav className="site-nav" style={{
        position: "fixed", top: 2, left: 0, right: 0, zIndex: 50,
        padding: isMobile ? "8px 14px" : "10px 22px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "2px 8px", flexWrap: "wrap",
        background: scrolled ? "rgba(2,8,16,0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        borderBottom: scrolled ? "1px solid #24577e" : "1px solid transparent",
        transition: "background 0.3s, border-color 0.3s",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: isMobile ? 11 : 13, flexShrink: 0 }}>
          <span className="fx-pulse-soft" style={{ color: "#5cffb1" }}>●</span>
          <span style={{ color: "#42e0ff", fontWeight: 700 }}>filip</span>
          {!isMobile && (
            <span className="nav-host" style={{ display: "flex", gap: 6 }}>
              <span style={{ color: "#5f7f9e" }}>@</span>
              <span style={{ color: "#a8bfd6" }}>sre-cluster</span>
            </span>
          )}
          <span style={{ color: "#42e0ff" }}>:~$</span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: isMobile ? 2 : 4, flexWrap: "wrap" }}>
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} style={{
              padding: isMobile ? "4px 7px" : "5px 12px",
              borderRadius: 4,
              fontSize: isMobile ? 10 : 11,
              letterSpacing: "0.04em", textDecoration: "none",
              color: active === n.id ? "#42e0ff" : "#a8bfd6",
              background: active === n.id ? "rgba(66,224,255,0.1)" : "transparent",
              border: active === n.id ? "1px solid rgba(66,224,255,0.3)" : "1px solid transparent",
              fontFamily: "'JetBrains Mono', monospace",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}>
              {n.label}
            </a>
          ))}
          <a href={pages[alternateLang].path} hrefLang={alternateLang} lang={alternateLang}
            aria-label={alternateLang === "en" ? "English" : "Slovenčina"} style={{
              alignSelf: "center", padding: "4px 7px", fontSize: 11,
              border: "1px solid rgba(66,224,255,0.3)", borderRadius: 4, textDecoration: "none",
              fontWeight: 700,
            }}>
            {alternateLang.toUpperCase()}
          </a>
        </div>
      </nav>

      {/* Side scroll dots — desktop only */}
      {!isMobile && (
        <div className="scroll-dots" style={{
          position: "fixed", right: 18, top: "50%", transform: "translateY(-50%)",
          zIndex: 40, display: "flex", flexDirection: "column", gap: 8,
        }}>
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-label={n.label} style={{
              display: "block", width: 28, height: 28,
              borderRadius: "50%",
              border: `1px solid ${active === n.id ? "#42e0ff" : "rgba(66,224,255,0.18)"}`,
              background: active === n.id ? "rgba(66,224,255,0.18)" : "rgba(7,27,49,0.5)",
              position: "relative",
              transition: "all 0.2s",
            }} title={n.label}>
              <span style={{
                position: "absolute", inset: 8, borderRadius: "50%",
                background: active === n.id ? "#42e0ff" : "rgba(66,224,255,0.3)",
                boxShadow: active === n.id ? "0 0 10px #42e0ff" : "none",
                transition: "all 0.2s",
              }} />
            </a>
          ))}
        </div>
      )}

      <main>
        <Hero data={data} />
        <VelocityMarquee items={data.roles} style={{
          position: "relative", zIndex: 2,
          borderTop: "1px solid rgba(66,224,255,0.14)", borderBottom: "1px solid rgba(66,224,255,0.14)",
          background: "rgba(3,16,31,0.55)", backdropFilter: "blur(6px)",
          padding: "18px 0",
        }} />
        <ServicesSection labels={data.business} />
        <StackSection data={data} />
        <ExperienceSection data={data} />
        <ReferencesSection labels={data.business} />
        <AboutSection data={data} />
        <ContactSection data={data} />
      </main>
      <ChatWidget copy={data.chat} />
      <ClickSpark />

      <footer style={{
        position: "relative", zIndex: 2,
        borderTop: "1px solid #24577e", padding: 24, textAlign: "center",
        fontSize: 11, color: "#a8bfd6",
        fontFamily: "'JetBrains Mono', monospace",
      }}>
        <CompanyDetails labels={data.business} />
        <p><a href={privacyPath} hrefLang="sk">{data.ui.privacy}</a></p>
        <p>© 2026 Filip Csupka · {data.ui.runningOn} <span style={{ color: "#42e0ff" }}>Kubernetes</span> · <span style={{ color: "#5cffb1" }}>● {data.ui.healthy}</span></p>
      </footer>
    </div>
  );
}
