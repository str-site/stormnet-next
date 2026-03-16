"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function DownloadPage() {
  const [downloadHover, setDownloadHover] = useState(false);
  const [backHover, setBackHover] = useState(false);
  const [communityHover, setCommunityHover] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") === "en" ? "en" : "ru";

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);
const handleDownload = () => {
  window.location.href =
    "https://download.stormnetapp.org/app/windows/stormnet-installer.exe";
};
  const t = {
    ru: {
      back: "Назад",
      title: "Скачать приложение StormNet для ПК",
      subtitle:
        "Быстрый доступ к платформе StormNet на Windows с удобным запуском, стабильной работой и современным интерфейсом.",
      platform: "Windows",
      support: "Поддержка Windows 10 и выше",
      feature1Title: "Быстрый запуск",
      feature1Text: "Мгновенный доступ к платформе без лишних шагов.",
      feature2Title: "Стабильная работа",
      feature2Text: "Оптимизировано для комфортного использования на ПК.",
      download: "Скачать",
      hint: "Безопасная загрузка с официального сайта",
      bottomCardTitle: "Готово к установке",
      bottomCardText:
        "Скачайте приложение и начните использовать StormNet на ПК за пару минут.",
      community: "Сообщество",
      communityLink: "https://t.me/stormnetcommunityRU",
    },
    en: {
      back: "Back",
      title: "Download StormNet for PC",
      subtitle:
        "Fast access to the StormNet platform on Windows with convenient launch, stable performance, and a modern interface.",
      platform: "Windows",
      support: "Supports Windows 10 and above",
      feature1Title: "Fast launch",
      feature1Text: "Instant access to the platform without extra steps.",
      feature2Title: "Stable performance",
      feature2Text: "Optimized for a smooth desktop experience.",
      download: "Download",
      hint: "Secure download from the official website",
      bottomCardTitle: "Ready to install",
      bottomCardText:
        "Download the app and start using StormNet on your PC in just a few minutes.",
      community: "Community",
      communityLink: "https://t.me/stormnetcommunityEN",
    },
  } as const;

  const text = t[lang];
  const isRu = lang === "ru";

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
          opacity: isMobile ? 0.14 : 0.2,
          filter: "brightness(0.38) contrast(1.08)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isMobile
            ? "radial-gradient(circle at 78% 10%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 18%, transparent 42%), linear-gradient(90deg, rgba(1,4,10,0.99) 0%, rgba(6,10,18,0.86) 46%, rgba(74,80,94,0.58) 100%)"
            : "radial-gradient(circle at 72% 14%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.07) 18%, transparent 42%), linear-gradient(90deg, rgba(1,4,10,0.98) 0%, rgba(4,10,20,0.78) 42%, rgba(78,84,98,0.72) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <header
        style={{
          position: "absolute",
          top: isMobile ? "18px" : "30px",
          left: isMobile ? "16px" : "40px",
          right: isMobile ? "16px" : "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 20,
          gap: "12px",
        }}
      >
        <Link
          href={`/?lang=${lang}`}
          style={{ display: "inline-flex", alignItems: "center" }}
        >
          <img
            src="/logo.png"
            alt="StormNet"
            style={{
              height: isMobile ? "24px" : "30px",
              width: "auto",
              display: "block",
            }}
          />
        </Link>

        <div
          style={{
            display: "flex",
            gap: isMobile ? "8px" : "12px",
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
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
                padding: isMobile ? "10px 14px" : "12px 22px",
                borderRadius: "999px",
                border: communityHover
                  ? "1px solid rgba(255,255,255,0.20)"
                  : "1px solid rgba(255,255,255,0.12)",
                background: communityHover
                  ? "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.05) 100%)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                color: "white",
                cursor: "pointer",
                fontSize: isMobile ? "14px" : "15px",
                transition: "all 0.25s ease",
                transform: communityHover ? "translateY(-1px)" : "translateY(0)",
                boxShadow: communityHover
                  ? "inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 22px rgba(0,0,0,0.22)"
                  : "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.18)",
                whiteSpace: "nowrap",
              }}
            >
              {text.community}
            </button>
          </a>

          <Link href={`/?lang=${lang}`} style={{ textDecoration: "none" }}>
            <button
              onMouseEnter={() => setBackHover(true)}
              onMouseLeave={() => setBackHover(false)}
              style={{
                padding: isMobile ? "10px 16px" : "12px 22px",
                borderRadius: "999px",
                border: backHover
                  ? "1px solid rgba(255,255,255,0.20)"
                  : "1px solid rgba(255,255,255,0.12)",
                background: backHover
                  ? "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.05) 100%)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                color: "white",
                cursor: "pointer",
                fontSize: isMobile ? "14px" : "15px",
                transition: "all 0.25s ease",
                transform: backHover ? "translateY(-1px)" : "translateY(0)",
                boxShadow: backHover
                  ? "inset 0 1px 0 rgba(255,255,255,0.16), 0 10px 22px rgba(0,0,0,0.22)"
                  : "inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 18px rgba(0,0,0,0.18)",
                whiteSpace: "nowrap",
              }}
            >
              {text.back}
            </button>
          </Link>
        </div>
      </header>

      {!isMobile ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "120px 24px 40px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "1120px",
              borderRadius: "38px",
              border: "1px solid rgba(255,255,255,0.10)",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.10), 0 30px 90px rgba(0,0,0,0.34)",
              padding: "56px 56px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-120px",
                right: "-80px",
                width: "320px",
                height: "320px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
                filter: "blur(60px)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1.05fr) minmax(280px, 0.75fr)",
                gap: "30px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  maxWidth: isRu ? "600px" : "650px",
                }}
              >
                <h1
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: isRu
                      ? "clamp(34px, 4.8vw, 68px)"
                      : "clamp(40px, 6vw, 78px)",
                    fontWeight: 300,
                    lineHeight: isRu ? 1.03 : 1.01,
                    letterSpacing: isRu ? "-0.03em" : "-0.05em",
                  }}
                >
                  {text.title}
                </h1>

                <p
                  style={{
                    margin: "0 0 28px 0",
                    maxWidth: isRu ? "560px" : "620px",
                    fontSize: isRu ? "17px" : "18px",
                    lineHeight: 1.55,
                    color: "rgba(255,255,255,0.64)",
                  }}
                >
                  {text.subtitle}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "14px",
                    marginBottom: "28px",
                  }}
                >
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: "18px",
                      border: "1px solid rgba(255,255,255,0.10)",
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.82)",
                      fontSize: "15px",
                    }}
                  >
                    {text.platform}
                  </div>

                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: "18px",
                      border: "1px solid rgba(255,255,255,0.10)",
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.60)",
                      fontSize: "15px",
                    }}
                  >
                    {text.support}
                  </div>
                </div>

                <button
                  onClick={handleDownload}
                  onMouseEnter={() => setDownloadHover(true)}
                  onMouseLeave={() => setDownloadHover(false)}
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    padding: "18px 42px",
                    borderRadius: "999px",
                    border: downloadHover
                      ? "1px solid rgba(255,255,255,0.22)"
                      : "1px solid rgba(255,255,255,0.14)",
                    background: downloadHover
                      ? "linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.05) 100%)"
                      : "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.07) 45%, rgba(255,255,255,0.04) 100%)",
                    backdropFilter: "blur(22px)",
                    WebkitBackdropFilter: "blur(22px)",
                    color: "white",
                    fontSize: "18px",
                    fontWeight: 500,
                    cursor: "pointer",
                    minWidth: "280px",
                    transform: downloadHover
                      ? "translateY(-2px)"
                      : "translateY(0)",
                    transition: "all 0.35s ease",
                    boxShadow: downloadHover
                      ? "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(255,255,255,0.04), 0 16px 40px rgba(0,0,0,0.32)"
                      : "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(255,255,255,0.03), 0 10px 30px rgba(0,0,0,0.22)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "-120%",
                      left: downloadHover ? "120%" : "-60%",
                      width: "40%",
                      height: "320%",
                      transform: "rotate(25deg)",
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 100%)",
                      transition: "left 0.8s ease",
                      pointerEvents: "none",
                    }}
                  />

                  <span style={{ position: "relative", zIndex: 1 }}>
                    {text.download}
                  </span>
                </button>

                <div
                  style={{
                    marginTop: "16px",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.42)",
                  }}
                >
                  {text.hint}
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "16px",
                  alignSelf: "center",
                }}
              >
                <div
                  style={{
                    borderRadius: "28px",
                    border: "1px solid rgba(255,255,255,0.10)",
                    background: "rgba(255,255,255,0.04)",
                    padding: isRu ? "22px" : "24px",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                >
                  <div
                    style={{
                      fontSize: isRu ? "16px" : "17px",
                      fontWeight: 500,
                      marginBottom: "10px",
                    }}
                  >
                    {text.feature1Title}
                  </div>
                  <div
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.55,
                      color: "rgba(255,255,255,0.60)",
                    }}
                  >
                    {text.feature1Text}
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: "28px",
                    border: "1px solid rgba(255,255,255,0.10)",
                    background: "rgba(255,255,255,0.04)",
                    padding: isRu ? "22px" : "24px",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                >
                  <div
                    style={{
                      fontSize: isRu ? "16px" : "17px",
                      fontWeight: 500,
                      marginBottom: "10px",
                    }}
                  >
                    {text.feature2Title}
                  </div>
                  <div
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.55,
                      color: "rgba(255,255,255,0.60)",
                    }}
                  >
                    {text.feature2Text}
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: "28px",
                    border: "1px solid rgba(255,255,255,0.10)",
                    background: "rgba(255,255,255,0.04)",
                    padding: "24px",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "17px",
                      fontWeight: 500,
                      marginBottom: "10px",
                    }}
                  >
                    {text.bottomCardTitle}
                  </div>
                  <div
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.55,
                      color: "rgba(255,255,255,0.60)",
                    }}
                  >
                    {text.bottomCardText}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 5,
            padding: "86px 14px 18px",
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: "26px",
              border: "1px solid rgba(255,255,255,0.10)",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.10), 0 24px 70px rgba(0,0,0,0.30)",
              padding: "22px 18px 20px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-100px",
                right: "-120px",
                width: "220px",
                height: "220px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
                filter: "blur(60px)",
                pointerEvents: "none",
              }}
            />

            <h1
              style={{
                margin: "0 0 14px 0",
                fontSize: isRu
                  ? "clamp(30px, 10vw, 44px)"
                  : "clamp(32px, 10vw, 46px)",
                fontWeight: 300,
                lineHeight: 1.01,
                letterSpacing: "-0.04em",
              }}
            >
              {text.title}
            </h1>

            <p
              style={{
                margin: "0 0 20px 0",
                fontSize: "14px",
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.64)",
              }}
            >
              {text.subtitle}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  color: "rgba(255,255,255,0.82)",
                  fontSize: "14px",
                }}
              >
                {text.platform}
              </div>

              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: "16px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  color: "rgba(255,255,255,0.60)",
                  fontSize: "14px",
                }}
              >
                {text.support}
              </div>
            </div>

            <button
              onClick={handleDownload}
              onMouseEnter={() => setDownloadHover(true)}
              onMouseLeave={() => setDownloadHover(false)}
              style={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                padding: "16px 24px",
                borderRadius: "999px",
                border: downloadHover
                  ? "1px solid rgba(255,255,255,0.22)"
                  : "1px solid rgba(255,255,255,0.14)",
                background: downloadHover
                  ? "linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.05) 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.07) 45%, rgba(255,255,255,0.04) 100%)",
                backdropFilter: "blur(22px)",
                WebkitBackdropFilter: "blur(22px)",
                color: "white",
                fontSize: "17px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.35s ease",
                boxShadow: "0 10px 30px rgba(0,0,0,0.22)",
              }}
            >
              {text.download}
            </button>

            <div
              style={{
                marginTop: "12px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.42)",
                textAlign: "center",
              }}
            >
              {text.hint}
            </div>

            <div
              style={{
                display: "grid",
                gap: "12px",
                marginTop: "18px",
              }}
            >
              <div
                style={{
                  borderRadius: "20px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  padding: "16px",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    marginBottom: "8px",
                  }}
                >
                  {text.feature1Title}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.5,
                    color: "rgba(255,255,255,0.60)",
                  }}
                >
                  {text.feature1Text}
                </div>
              </div>

              <div
                style={{
                  borderRadius: "20px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  padding: "16px",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    marginBottom: "8px",
                  }}
                >
                  {text.feature2Title}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.5,
                    color: "rgba(255,255,255,0.60)",
                  }}
                >
                  {text.feature2Text}
                </div>
              </div>

              <div
                style={{
                  borderRadius: "20px",
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  padding: "16px",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    marginBottom: "8px",
                  }}
                >
                  {text.bottomCardTitle}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.5,
                    color: "rgba(255,255,255,0.60)",
                  }}
                >
                  {text.bottomCardText}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}