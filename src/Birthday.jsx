import { useState, useEffect } from "react";

const WISHES = [
  { icon: "✦", text: "May every single thing you've been working toward finally fall into place this year." },
  { icon: "◈", text: "You deserve mornings that feel easy, nights that feel peaceful, and every day in between to be yours." },
  { icon: "◇", text: "The world genuinely gets better with you in it — and today is proof of that." },
  { icon: "✦", text: "Wishing you the kind of year that makes for incredible stories later." },
  { icon: "◈", text: "Here's to the person who shows up — for everyone, every time. Today, the universe shows up for you." },
];

const MEMORIES = [
  { num: "∞", label: "Memories made" },
  { num: "24/7", label: "There for each other" },
  { num: "100%", label: "Real & unfiltered" },
  { num: "01", label: "Friend like you" },
];

function StarField() {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 4,
    dur: 2 + Math.random() * 3,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {stars.map(s => (
        <div key={s.id} style={{
          position: "absolute",
          left: `${s.x}%`,
          top: `${s.y}%`,
          width: `${s.size}px`,
          height: `${s.size}px`,
          borderRadius: "50%",
          background: s.id % 3 === 0 ? "#f5c842" : s.id % 3 === 1 ? "#f0a060" : "#fff8e8",
          opacity: 0,
          animation: `twinkle ${s.dur}s ${s.delay}s infinite ease-in-out`,
        }} />
      ))}
    </div>
  );
}

function Sparks() {
  const sparks = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${5 + i * 8}%`,
    delay: `${i * 0.4}s`,
    dur: `${3 + (i % 3)}s`,
    size: i % 2 === 0 ? "8px" : "5px",
    color: i % 2 === 0 ? "#f5c842" : "#f0a060",
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {sparks.map(s => (
        <div key={s.id} style={{
          position: "absolute",
          left: s.left,
          bottom: "-20px",
          width: s.size,
          height: s.size,
          borderRadius: "50%",
          background: s.color,
          boxShadow: `0 0 6px ${s.color}`,
          animation: `riseUp ${s.dur} ${s.delay} infinite ease-in`,
        }} />
      ))}
    </div>
  );
}

export default function Birthday() {
  const [wishIdx, setWishIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [candleOn, setCandleOn] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setWishIdx(p => (p + 1) % WISHES.length), 4500);
    return () => clearInterval(iv);
  }, []);

  const handleCandle = () => {
    setCandleOn(true);
    setBurstKey(k => k + 1);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300;1,600&family=Outfit:wght@300;400;500&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        @keyframes twinkle {
          0%,100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 0.9; transform: scale(1.2); }
        }
        @keyframes riseUp {
          0% { transform: translateY(0) scale(1); opacity: 0.9; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-100vh) scale(0.3); opacity: 0; }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes subtleFloat {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes goldShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes wishSlide {
          0% { opacity: 0; transform: translateY(14px); }
          15%,80% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-14px); }
        }
        @keyframes burst {
          0% { transform: scale(0.6); opacity: 1; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes flameDance {
          0%,100% { transform: scaleX(1) scaleY(1) rotate(-2deg); }
          33% { transform: scaleX(0.85) scaleY(1.15) rotate(3deg); }
          66% { transform: scaleX(1.1) scaleY(0.9) rotate(-1deg); }
        }
        @keyframes pulseGlow {
          0%,100% { box-shadow: 0 0 20px #f5c84244; }
          50% { box-shadow: 0 0 50px #f5c84288, 0 0 100px #f0a06033; }
        }
        @keyframes scanLine {
          0% { top: -4px; }
          100% { top: 100%; }
        }
        @keyframes borderPulse {
          0%,100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        .gold-text {
          background: linear-gradient(135deg, #f5c842, #f0a060, #f5c842, #e8913a);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: goldShimmer 4s ease infinite;
        }
        .wish-animate {
          animation: wishSlide 4.5s ease-in-out infinite;
        }
      `}</style>

      <StarField />
      <Sparks />

      {/* Burst overlay on candle light */}
      {burstKey > 0 && (
        <div key={burstKey} style={{
          position: "fixed", inset: 0, pointerEvents: "none", zIndex: 99,
          background: "radial-gradient(circle at 50% 60%, #f5c84266 0%, transparent 60%)",
          animation: "burst 0.6s ease-out forwards",
        }} />
      )}

      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #0e0a00 0%, #1a1000 25%, #0f0c02 55%, #120800 100%)",
        fontFamily: "'Outfit', sans-serif",
        position: "relative",
        zIndex: 1,
        overflowX: "hidden",
      }}>

        {/* Top decorative line */}
        <div style={{
          height: "2px",
          background: "linear-gradient(90deg, transparent, #f5c842, #f0a060, #f5c842, transparent)",
          animation: "borderPulse 3s ease-in-out infinite",
        }} />

        {/* HERO */}
        <div style={{
          padding: "48px 28px 36px",
          textAlign: "center",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s ease both" : "none",
        }}>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "10px",
            letterSpacing: "6px",
            color: "#a07830",
            fontWeight: 500,
            marginBottom: "20px",
            textTransform: "uppercase",
          }}>— A Celebration —</p>

          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "56px",
            lineHeight: 0.95,
            color: "#fdf0d0",
            marginBottom: "6px",
            letterSpacing: "-1px",
          }}>
            Happy<br />
            <span className="gold-text" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: "72px",
              display: "block",
              lineHeight: 1.05,
            }}>Birthday</span>
          </h1>

          <div style={{
            width: "48px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #f5c842, transparent)",
            margin: "16px auto",
          }} />

          <p style={{
            fontSize: "14px",
            color: "#c09050",
            letterSpacing: "3px",
            fontWeight: 300,
            textTransform: "uppercase",
          }}>To My Best Friend</p>
        </div>

        {/* PHOTOS */}
        <div style={{
          padding: "0 20px 40px",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s 0.25s ease both" : "none",
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "14px",
            maxWidth: "400px",
            margin: "0 auto",
          }}>

            {/* Photo 1 — taller, left */}
            <div style={{ position: "relative" }}>
              <div style={{
                position: "absolute",
                inset: "-2px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, #f5c842, #8a5500, #f5c842)",
                backgroundSize: "200% 200%",
                animation: "goldShimmer 5s ease infinite",
                zIndex: 0,
              }} />
              <div style={{
                position: "relative",
                zIndex: 1,
                borderRadius: "16px",
                overflow: "hidden",
                aspectRatio: "2/3",
                background: "linear-gradient(160deg, #1a1000, #2a1800)",
              }}>
                <img
                  src="/bhuvana.jpeg"
                  alt="Photo 1"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  onError={e => {
                    e.target.style.display = "none";
                    const ph = document.createElement("div");
                    ph.style.cssText = "width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:linear-gradient(160deg,#1a1000,#2a1800)";
                    ph.innerHTML = `<div style="font-size:36px">📷</div><p style="color:#a07830;font-size:11px;letter-spacing:2px;text-transform:uppercase">Photo 1</p>`;
                    e.target.parentNode.appendChild(ph);
                  }}
                />
                {/* Scan line effect */}
                <div style={{
                  position: "absolute",
                  left: 0, right: 0,
                  height: "60px",
                  background: "linear-gradient(180deg, transparent, #f5c84210, transparent)",
                  animation: "scanLine 3s linear infinite",
                  pointerEvents: "none",
                }} />
              </div>
              <div style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                zIndex: 2,
                background: "rgba(10,8,0,0.8)",
                backdropFilter: "blur(8px)",
                border: "1px solid #f5c84244",
                borderRadius: "8px",
                padding: "5px 10px",
              }}>
                <p style={{ color: "#f5c842", fontSize: "10px", letterSpacing: "2px" }}>PHOTO 01</p>
              </div>
            </div>

            {/* Photo 2 — shorter, right, offset down */}
            <div style={{ position: "relative", marginTop: "32px" }}>
              <div style={{
                position: "absolute",
                inset: "-2px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, #f0a060, #6a3a00, #f0a060)",
                backgroundSize: "200% 200%",
                animation: "goldShimmer 5s 1.5s ease infinite",
                zIndex: 0,
              }} />
              <div style={{
                position: "relative",
                zIndex: 1,
                borderRadius: "16px",
                overflow: "hidden",
                aspectRatio: "2/3",
                background: "linear-gradient(160deg, #1a1000, #2a1800)",
              }}>
                <img
                  src="/WhatsApp Image 2026-06-01 at 1.31.55 AM.jpeg"
                  alt="Photo 2"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  onError={e => {
                    e.target.style.display = "none";
                    const ph = document.createElement("div");
                    ph.style.cssText = "width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:linear-gradient(160deg,#1a1000,#2a1800)";
                    ph.innerHTML = `<div style="font-size:36px">📷</div><p style="color:#a07830;font-size:11px;letter-spacing:2px;text-transform:uppercase">Photo 2</p>`;
                    e.target.parentNode.appendChild(ph);
                  }}
                />
                <div style={{
                  position: "absolute",
                  left: 0, right: 0,
                  height: "60px",
                  background: "linear-gradient(180deg, transparent, #f0a06010, transparent)",
                  animation: "scanLine 3.5s 1s linear infinite",
                  pointerEvents: "none",
                }} />
              </div>
              <div style={{
                position: "absolute",
                bottom: "12px",
                right: "12px",
                zIndex: 2,
                background: "rgba(10,8,0,0.8)",
                backdropFilter: "blur(8px)",
                border: "1px solid #f0a06044",
                borderRadius: "8px",
                padding: "5px 10px",
              }}>
                <p style={{ color: "#f0a060", fontSize: "10px", letterSpacing: "2px" }}>PHOTO 02</p>
              </div>
            </div>
          </div>
        </div>

        {/* CANDLE / CAKE SECTION */}
        <div style={{
          padding: "0 28px 40px",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s 0.45s ease both" : "none",
        }}>
          <div
            onClick={handleCandle}
            style={{
              background: "linear-gradient(135deg, #1a1200, #241600)",
              border: "1px solid #f5c84230",
              borderRadius: "20px",
              padding: "28px 20px",
              textAlign: "center",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              animation: candleOn ? "pulseGlow 2s ease-in-out infinite" : "none",
              transition: "border-color 0.4s",
              borderColor: candleOn ? "#f5c84260" : "#f5c84220",
            }}
          >
            {/* Corner ornaments */}
            {["top:12px;left:12px", "top:12px;right:12px", "bottom:12px;left:12px", "bottom:12px;right:12px"].map((pos, i) => (
              <div key={i} style={{
                position: "absolute",
                ...(Object.fromEntries(pos.split(";").map(s => s.split(":")))),
                width: "18px", height: "18px",
                borderTop: i < 2 ? "1.5px solid #f5c84260" : "none",
                borderBottom: i >= 2 ? "1.5px solid #f5c84260" : "none",
                borderLeft: i % 2 === 0 ? "1.5px solid #f5c84260" : "none",
                borderRight: i % 2 === 1 ? "1.5px solid #f5c84260" : "none",
              }} />
            ))}

            {candleOn && (
              <div style={{ display: "flex", justifyContent: "center", gap: "14px", marginBottom: "12px" }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                    <div style={{
                      width: "12px",
                      height: "16px",
                      background: "linear-gradient(180deg, #fff4a0, #f5c842, #ff8c00)",
                      borderRadius: "50% 50% 30% 30%",
                      animation: `flameDance ${0.4 + i * 0.1}s ease-in-out infinite alternate`,
                      boxShadow: "0 0 12px #f5c842cc",
                      animationDelay: `${i * 0.15}s`,
                    }} />
                    <div style={{
                      width: "4px",
                      height: "24px",
                      background: `linear-gradient(180deg, ${["#fff8d0","#ffe0a0","#ffd080"][i]}, #c09050)`,
                      borderRadius: "2px",
                    }} />
                  </div>
                ))}
              </div>
            )}

            <div style={{ fontSize: "52px", display: "block", marginBottom: "10px", lineHeight: 1 }}>🎂</div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px",
              fontStyle: "italic",
              color: candleOn ? "#f5c842" : "#a07830",
              transition: "color 0.5s",
            }}>
              {candleOn ? "Make a wish ✦" : "Tap to light the candles"}
            </p>
            <p style={{ fontSize: "11px", color: "#604020", marginTop: "6px", letterSpacing: "1px" }}>
              {candleOn ? "The universe is listening" : "Tap · Touch · Celebrate"}
            </p>
          </div>
        </div>

        {/* ROTATING WISHES */}
        <div style={{
          padding: "0 28px 40px",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s 0.6s ease both" : "none",
        }}>
          <p style={{
            fontSize: "9px",
            letterSpacing: "5px",
            color: "#806030",
            textAlign: "center",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}>✦ Birthday Wishes ✦</p>

          <div style={{
            background: "linear-gradient(160deg, #141000, #1c1400)",
            borderRadius: "20px",
            border: "1px solid #f5c84222",
            padding: "32px 24px",
            minHeight: "130px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #f5c84208, transparent 70%)",
              pointerEvents: "none",
            }} />

            <span key={wishIdx} style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "10px",
              color: "#f5c842",
              letterSpacing: "3px",
              marginBottom: "14px",
              animation: "wishSlide 4.5s ease-in-out infinite",
            }}>
              {WISHES[wishIdx].icon} {String(wishIdx + 1).padStart(2, "0")} / {String(WISHES.length).padStart(2, "0")} {WISHES[wishIdx].icon}
            </span>

            <p key={`w${wishIdx}`} className="wish-animate" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "19px",
              lineHeight: 1.65,
              color: "#f0e0b0",
              textAlign: "center",
              position: "relative",
              zIndex: 1,
            }}>
              "{WISHES[wishIdx].text}"
            </p>
          </div>

          {/* Dot nav */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "16px" }}>
            {WISHES.map((_, i) => (
              <button
                key={i}
                onClick={() => setWishIdx(i)}
                style={{
                  width: i === wishIdx ? "22px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  background: i === wishIdx ? "#f5c842" : "#3a2800",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* PERSONAL NOTE */}
        <div style={{
          padding: "0 28px 40px",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s 0.75s ease both" : "none",
        }}>
          <div style={{
            position: "relative",
            borderLeft: "2px solid #f5c842",
            paddingLeft: "20px",
          }}>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "28px",
              fontStyle: "italic",
              color: "#f5c842",
              marginBottom: "14px",
              lineHeight: 1,
              fontWeight: 300,
            }}>A note for you</p>

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "17px",
              color: "#d4b880",
              lineHeight: 1.85,
              fontWeight: 300,
            }}>
              You have this rare ability to make people feel seen — truly seen. Not just noticed, but understood.
              That's not something you learn. That's just who you are.
            </p>

            <div style={{
              width: "100%",
              height: "1px",
              background: "linear-gradient(90deg, #f5c84244, transparent)",
              margin: "18px 0",
            }} />

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "17px",
              color: "#d4b880",
              lineHeight: 1.85,
              fontWeight: 300,
            }}>
              On your birthday, I hope you stop, breathe, and feel the weight of how much
              you mean to the people around you. You've earned every good thing headed your way.
            </p>

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "16px",
              color: "#a07030",
              marginTop: "18px",
            }}>— Your best friend ✦</p>
          </div>
        </div>

        {/* STATS GRID */}
        <div style={{
          padding: "0 28px 40px",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s 0.9s ease both" : "none",
        }}>
          <p style={{
            fontSize: "9px",
            letterSpacing: "5px",
            color: "#806030",
            textAlign: "center",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}>✦ Us, by the numbers ✦</p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
          }}>
            {MEMORIES.map((m, i) => (
              <div key={i} style={{
                background: "linear-gradient(160deg, #141000, #1e1600)",
                border: "1px solid #f5c84220",
                borderRadius: "16px",
                padding: "22px 16px",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute",
                  bottom: "-10px",
                  right: "-10px",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, #f5c84210, transparent)",
                }} />
                <p className="gold-text" style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "32px",
                  fontWeight: 600,
                  lineHeight: 1,
                  marginBottom: "8px",
                }}>{m.num}</p>
                <p style={{
                  fontSize: "11px",
                  color: "#806040",
                  letterSpacing: "1px",
                  fontWeight: 400,
                }}>{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FINAL BANNER */}
        <div style={{
          padding: "0 28px 80px",
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeSlideUp 1s 1.05s ease both" : "none",
        }}>
          <div style={{
            background: "linear-gradient(135deg, #1a1200, #241a00)",
            border: "1px solid #f5c84240",
            borderRadius: "24px",
            padding: "40px 28px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            animation: "pulseGlow 4s ease-in-out infinite",
          }}>
            {/* Decorative rings */}
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: "280px",
              height: "280px",
              borderRadius: "50%",
              border: "1px solid #f5c84215",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              border: "1px solid #f5c84210",
              pointerEvents: "none",
            }} />

            <p style={{
              fontSize: "10px",
              letterSpacing: "5px",
              color: "#806030",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>This Year Belongs To You</p>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "44px",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}>
              <span className="gold-text">Shine<br />Brighter<br />Than Ever</span>
            </h2>

            <div style={{
              width: "40px",
              height: "1px",
              background: "#f5c842",
              margin: "20px auto",
              opacity: 0.5,
            }} />

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16px",
              color: "#c09050",
              fontStyle: "italic",
              fontWeight: 300,
              lineHeight: 1.7,
            }}>
              "The world is better because<br />you were born into it."
            </p>

            <div style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              marginTop: "24px",
              flexWrap: "wrap",
            }}>
              {["✦", "✧", "◈", "✦", "✧"].map((s, i) => (
                <span key={i} style={{
                  color: i % 2 === 0 ? "#f5c842" : "#a07030",
                  fontSize: "18px",
                  animation: `subtleFloat ${2 + i * 0.3}s ${i * 0.4}s ease-in-out infinite`,
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div style={{
          height: "2px",
          background: "linear-gradient(90deg, transparent, #f5c842, #f0a060, #f5c842, transparent)",
          animation: "borderPulse 3s 1.5s ease-in-out infinite",
        }} />
      </div>
    </>
  );
}