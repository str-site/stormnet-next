"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialLang = searchParams.get("lang") === "en" ? "en" : "ru";

  const [lang, setLang] = useState<"ru" | "en">(initialLang);
  const [joinHover, setJoinHover] = useState(false);
  const [vpnHover, setVpnHover] = useState(false);
  const [communityHover, setCommunityHover] = useState(false);
  const [langHover, setLangHover] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const urlLang = searchParams.get("lang") === "en" ? "en" : "ru";
    setLang(urlLang);
  }, [searchParams]);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const changeLang = () => {
    const nextLang = lang === "ru" ? "en" : "ru";
    setLang(nextLang);
    router.push(`/?lang=${nextLang}`);
  };

  const t = {
    ru: {
      join: "Присоединиться",
      title: "Decentralized Compute Power",
      rightTextTop:
        "Сервис, где вычислительные мощности превращаются в доход.",
      rightTextBottom:
        "Подключите оборудование и зарабатывайте на его использовании!",
      leftInfo:
        "StormNet использует защищённые сетевые протоколы и шифрование.",
      vpn: "Storm VPN",
      community: "Сообщество",
      langButton: "RU",
      communityLink: "https://t.me/stormnetcommunityRU",
    },
    en: {
      join: "Join",
      title: "Decentralized Compute Power",
      rightTextTop: "A service where computing power turns into income.",
      rightTextBottom: "Connect your equipment and earn from its usage!",
      leftInfo: "StormNet uses secure network protocols and encryption.",
      vpn: "Storm VPN",
      community: "Community",
      langButton: "ENG",
      communityLink: "https://t.me/stormnetcommunityEN",
    },
  } as const;

  const text = t[lang];

  return (
    <main
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
        background: "#03060b",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <header
        style={{
          position: "absolute",
          top: isMobile ? "18px" : "30px",
          left: isMobile ? "16px" : "40px",
          right: isMobile ? "16px" : "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
          gap: isMobile ? "10px" : "16px",
        }}
      >
        <img
          src="/logo.png"
          alt="logo"
          style={{
            height: isMobile ? "24px" : "30px",
            width: "auto",
            display: "block",
            flexShrink: 0,
          }}
        />

        <div
          style={{
            display: "flex",
            gap: isMobile ? "8px" : "12px",
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          <a
            href="https://t.me/vpnstormnet_bot"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <button
              onMouseEnter={() => setVpnHover(true)}
              onMouseLeave={() => setVpnHover(false)}
              style={{
                position: "relative",
                overflow: "hidden",
                padding: isMobile ? "10px 14px" : "12px 22px",
                borderRadius: "999px",
                border: vpnHover
                  ? "1px solid rgba(255,255,255,0.18)"
                  : "1px solid rgba(255,255,255,0.12)",
                background: vpnHover
                  ? "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.05) 100%)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                color: "white",
                cursor: "pointer",
                fontSize: isMobile ? "14px" : "16px",
                transform: vpnHover ? "translateY(-1px)" : "translateY(0)",
                transition: "all 0.25s ease",
                boxShadow: vpnHover
                  ? "inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 22px rgba(0,0,0,0.22)"
                  : "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.18)",
                whiteSpace: "nowrap",
              }}
            >
              {text.vpn}
            </button>
          </a>

          <a
            href={text.communityLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <button
              onMouseEnter={() => setCommunityHover(true)}
              onMouseLeave={() => setCommunityHover(false)}
              style={{
                position: "relative",
                overflow: "hidden",
                padding: isMobile ? "10px 14px" : "12px 22px",
                borderRadius: "999px",
                border: communityHover
                  ? "1px solid rgba(255,255,255,0.18)"
                  : "1px solid rgba(255,255,255,0.12)",
                background: communityHover
                  ? "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.05) 100%)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                color: "white",
                cursor: "pointer",
                fontSize: isMobile ? "14px" : "16px",
                transform: communityHover ? "translateY(-1px)" : "translateY(0)",
                transition: "all 0.25s ease",
                boxShadow: communityHover
                  ? "inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 22px rgba(0,0,0,0.22)"
                  : "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.18)",
                whiteSpace: "nowrap",
              }}
            >
              {text.community}
            </button>
          </a>

          <button
            onClick={changeLang}
            onMouseEnter={() => setLangHover(true)}
            onMouseLeave={() => setLangHover(false)}
            style={{
              position: "relative",
              overflow: "hidden",
              padding: isMobile ? "10px 14px" : "12px 22px",
              borderRadius: "999px",
              border: langHover
                ? "1px solid rgba(255,255,255,0.18)"
                : "1px solid rgba(255,255,255,0.12)",
              background: langHover
                ? "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.05) 100%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              color: "white",
              cursor: "pointer",
              fontSize: isMobile ? "14px" : "16px",
              transform: langHover ? "translateY(-1px)" : "translateY(0)",
              transition: "all 0.25s ease",
              boxShadow: langHover
                ? "inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 22px rgba(0,0,0,0.22)"
                : "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.18)",
              minWidth: isMobile ? "64px" : "78px",
            }}
          >
            {text.langButton}
          </button>
        </div>
      </header>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#03060b",
          zIndex: 0,
        }}
      />

      <img
        src="/mountains.png"
        alt="mountains"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: isMobile ? 0.18 : 0.24,
          filter: "brightness(0.45) contrast(1.05)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 74% 14%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 18%, transparent 40%), linear-gradient(90deg, rgba(2,4,9,0.97) 0%, rgba(5,12,22,0.64) 42%, rgba(76,82,95,0.72) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <img
        src="/statue.png"
        alt="poseidon"
        style={{
          position: "absolute",
          bottom: isMobile ? "78px" : "-30px",
          left: "50%",
          transform: "translateX(-50%)",
          height: isMobile ? "44vh" : "105vh",
          objectFit: "contain",
          zIndex: 3,
          filter: "grayscale(100%) contrast(1.05)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: isMobile ? "130px" : "50%",
          left: "50%",
          transform: isMobile
            ? "translateX(-50%)"
            : "translate(-50%, -18%)",
          textAlign: "center",
          zIndex: 5,
          width: isMobile ? "90%" : "min(90%, 760px)",
          maxWidth: isMobile ? "360px" : undefined,
        }}
      >
        <Link
          href={`/download?lang=${lang}`}
          style={{ textDecoration: "none" }}
        >
          <button
            onMouseEnter={() => setJoinHover(true)}
            onMouseLeave={() => setJoinHover(false)}
            style={{
              position: "relative",
              overflow: "hidden",
              padding: isMobile ? "14px 24px" : "18px 40px",
              borderRadius: "999px",
              border: joinHover
                ? "1px solid rgba(255,255,255,0.22)"
                : "1px solid rgba(255,255,255,0.14)",
              background: joinHover
                ? "linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.05) 100%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.07) 45%, rgba(255,255,255,0.04) 100%)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              color: "white",
              fontSize: isMobile ? "16px" : "18px",
              fontWeight: 500,
              marginBottom: isMobile ? "18px" : "24px",
              cursor: "pointer",
              minWidth: isMobile ? "220px" : "300px",
              transform: joinHover ? "translateY(-2px)" : "translateY(0)",
              transition: "all 0.35s ease",
              boxShadow: joinHover
                ? "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(255,255,255,0.04), 0 16px 40px rgba(0,0,0,0.32)"
                : "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(255,255,255,0.03), 0 10px 30px rgba(0,0,0,0.22)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-120%",
                left: joinHover ? "120%" : "-60%",
                width: "40%",
                height: "320%",
                transform: "rotate(25deg)",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0) 100%)",
                transition: "left 0.8s ease",
                pointerEvents: "none",
              }}
            />

            <span
              style={{
                position: "relative",
                zIndex: 1,
              }}
            >
              {text.join}
            </span>
          </button>
        </Link>

        <h1
          style={{
            margin: 0,
            fontSize: isMobile
              ? "clamp(30px, 8.5vw, 42px)"
              : "clamp(22px, 2.8vw, 36px)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            maxWidth: isMobile ? "320px" : "100%",
            marginInline: "auto",
          }}
        >
          {text.title}
        </h1>
      </div>

      {!isMobile && (
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            left: "40px",
            maxWidth: "250px",
            padding: "14px 16px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            fontSize: "13px",
            lineHeight: 1.45,
            color: "rgba(255,255,255,0.45)",
            zIndex: 5,
            boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
          }}
        >
          {text.leftInfo}
        </div>
      )}

      {isMobile ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "18px",
            transform: "translateX(-50%)",
            width: "calc(100% - 24px)",
            maxWidth: "390px",
            padding: "18px 18px 20px",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            zIndex: 6,
            textAlign: "center",
            boxShadow: "0 16px 40px rgba(0,0,0,0.24)",
          }}
        >
          <p
            style={{
              margin: "0 0 10px 0",
              fontSize: "13px",
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.48)",
            }}
          >
            {text.rightTextTop}
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "16px",
              lineHeight: 1.35,
              fontWeight: 500,
            }}
          >
            {text.rightTextBottom}
          </h2>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            right: "40px",
            bottom: "60px",
            textAlign: "right",
            maxWidth: "360px",
            zIndex: 5,
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.35)",
              margin: "0 0 10px 0",
              fontSize: "16px",
              lineHeight: 1.35,
            }}
          >
            {text.rightTextTop}
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: 400,
              lineHeight: 1.2,
            }}
          >
            {text.rightTextBottom}
          </h2>
        </div>
      )}
    </main>
  );
}