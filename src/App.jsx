import { useState, useRef, useEffect, useCallback } from "react";

/* ══════════════════════════════════════════════════
   CSS — ENHANCED UI (zero word changes)
══════════════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=Caveat:wght@400;600;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --hot:#f472b6;--mag:#ec4899;--rose:#f9a8c9;--soft:#fce7f3;
    --blush:#fdf2f8;--cream:#0f0812;--paper:#0f0812;
    --ink:#ffe8f4;--ink2:#ffc0dc;--muted:#d080a8;
    --card-bg:rgba(38,6,22,.8);
    --card-border:rgba(249,168,201,.16);
    --glass:rgba(255,255,255,0.055);
    --glass-border:rgba(249,168,201,0.18);
    --shadow-sm:0 2px 12px rgba(244,114,182,.18);
    --shadow-md:0 8px 36px rgba(244,114,182,.3);
    --shadow-lg:0 20px 70px rgba(244,114,182,.35);
    --shadow-glow:0 0 70px rgba(244,114,182,.5);
    --radius-sm:12px;--radius-md:20px;--radius-lg:28px;--radius-xl:40px;
    --blur:blur(28px);
    --bg-base:#0d0610;
    --bg-mid:#180a1a;
    --bg-top:#220c20;
  }
  html,body{
    background:var(--bg-base);
    font-family:'Lora',serif;
    color:var(--ink);
    -webkit-font-smoothing:antialiased;
    overscroll-behavior:none;
  }

  /* ── KEYFRAMES ── */
  @keyframes fadeUp    {from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn    {from{opacity:0}to{opacity:1}}
  @keyframes float     {0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-16px) rotate(3deg)}}
  @keyframes floatB    {0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  @keyframes hbeat     {0%,100%{transform:scale(1)}15%{transform:scale(1.42)}30%{transform:scale(1)}45%{transform:scale(1.18)}60%{transform:scale(1)}}
  @keyframes shimmer   {0%{background-position:-300% center}100%{background-position:300% center}}
  @keyframes sparkle   {0%,100%{opacity:0;transform:scale(0) rotate(0deg)}50%{opacity:1;transform:scale(1) rotate(180deg)}}
  @keyframes gradShift {0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
  @keyframes bounceIn  {0%{transform:scale(0) rotate(-12deg)}60%{transform:scale(1.18) rotate(4deg)}80%{transform:scale(0.94)}100%{transform:scale(1) rotate(0)}}
  @keyframes petalFall {0%{opacity:0;transform:translateY(-30px) rotate(0deg)}8%{opacity:1}92%{opacity:.6}100%{opacity:0;transform:translateY(110vh) rotate(620deg) translateX(60px)}}
  @keyframes slideUp   {from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes glowP     {0%,100%{box-shadow:0 0 24px rgba(244,114,182,.35),0 8px 32px rgba(244,114,182,.28)}50%{box-shadow:0 0 60px rgba(244,114,182,.85),0 0 110px rgba(249,168,201,.4),0 8px 40px rgba(244,114,182,.5)}}
  @keyframes popIn     {0%{transform:scale(0)}70%{transform:scale(1.15)}100%{transform:scale(1)}}
  @keyframes confettiFall{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(120vh) rotate(720deg);opacity:0}}
  @keyframes musicB    {0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
  @keyframes orb       {0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(22px,-18px) scale(1.12)}66%{transform:translate(-12px,12px) scale(.94)}}
  @keyframes floatUp   {0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-90px) scale(.5)}}
  @keyframes wrongShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
  @keyframes heartGlow {0%,100%{transform:scale(1);filter:drop-shadow(0 0 14px rgba(244,114,182,.55))}50%{transform:scale(1.14);filter:drop-shadow(0 0 36px rgba(244,114,182,.95))}}
  @keyframes slideLeft {from{opacity:0;transform:translateX(44px)}to{opacity:1;transform:translateX(0)}}
  @keyframes slideRight{from{opacity:0;transform:translateX(-44px)}to{opacity:1;transform:translateX(0)}}
  @keyframes heartPop  {0%{transform:scale(0) rotate(-20deg);opacity:0}70%{transform:scale(1.3) rotate(5deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
  @keyframes zaineGlow {0%,100%{text-shadow:0 0 20px rgba(244,114,182,.4),0 0 40px rgba(249,168,201,.2)}50%{text-shadow:0 0 40px rgba(244,114,182,.8),0 0 80px rgba(249,168,201,.5),0 0 120px rgba(236,72,153,.3)}}
  @keyframes inkReveal {from{opacity:0;letter-spacing:.5em}to{opacity:1;letter-spacing:normal}}
  @keyframes pulseRing {0%{transform:scale(.9);opacity:.7}50%{transform:scale(1.06);opacity:.3}100%{transform:scale(.9);opacity:.7}}
  @keyframes gradBorder{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
  @keyframes slideInTab{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  @keyframes navPop    {0%{transform:scale(.8) translateY(4px)}70%{transform:scale(1.12) translateY(-2px)}100%{transform:scale(1) translateY(0)}}
  /* NEW */
  @keyframes aurora1   {0%,100%{transform:rotate(0deg) scale(1) translateX(0)}50%{transform:rotate(12deg) scale(1.18) translateX(30px)}}
  @keyframes aurora2   {0%,100%{transform:rotate(0deg) scale(1) translateY(0)}50%{transform:rotate(-10deg) scale(1.14) translateY(-25px)}}
  @keyframes aurora3   {0%,100%{transform:skewX(0deg) scale(1)}50%{transform:skewX(6deg) scale(1.08) translateX(-15px)}}
  @keyframes blobMorph {0%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%}25%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%}50%{border-radius:50% 50% 30% 60%/40% 60% 60% 50%}75%{border-radius:40% 60% 50% 40%/60% 40% 50% 60%}100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%}}
  @keyframes cursorHeart{0%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.4)}100%{transform:translate(-50%,-50%) scale(1)}}
  @keyframes ripple    {0%{transform:translate(-50%,-50%) scale(0);opacity:.9}100%{transform:translate(-50%,-50%) scale(3.5);opacity:0}}
  @keyframes letterDrop{0%{opacity:0;transform:translateY(-40px) rotate(-8deg)}60%{transform:translateY(4px) rotate(2deg)}80%{transform:translateY(-2px) rotate(-1deg)}100%{opacity:1;transform:translateY(0) rotate(0)}}
  @keyframes magnetPull{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.02)}}
  @keyframes holoShift {0%{background-position:0% 50%,0 0}50%{background-position:100% 50%,100% 100%}100%{background-position:0% 50%,0 0}}
  @keyframes scanline  {0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
  @keyframes twinkle   {0%,100%{opacity:0;transform:scale(0.5)}50%{opacity:1;transform:scale(1.2)}}
  @keyframes nameGlow  {0%,100%{filter:drop-shadow(0 0 20px rgba(244,114,182,.5)) drop-shadow(0 0 60px rgba(249,168,201,.2))}50%{filter:drop-shadow(0 0 50px rgba(244,114,182,1)) drop-shadow(0 0 100px rgba(249,168,201,.6)) drop-shadow(0 0 150px rgba(236,72,153,.3))}}
  @keyframes borderRot {0%{--angle:0deg}100%{--angle:360deg}}
  @keyframes slideChap {from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:translateX(0)}}

  /* ── SCREEN — deep immersive bg ── */
  .screen{
    max-width:430px;margin:0 auto;
    min-height:100dvh;
    background:
      radial-gradient(ellipse 140% 55% at 8% 0%,rgba(244,114,182,.32) 0%,transparent 52%),
      radial-gradient(ellipse 110% 50% at 92% 100%,rgba(236,72,153,.26) 0%,transparent 52%),
      radial-gradient(ellipse 90% 90% at 50% 50%,rgba(170,70,140,.16) 0%,transparent 68%),
      linear-gradient(168deg,#0d0610 0%,#180a1a 35%,#220c20 65%,#0d0610 100%);
    background-attachment:fixed;
    position:relative;overflow-x:hidden;
  }
  /* animated glow orbs fixed behind everything */
  .screen::before{
    content:'';position:fixed;inset:0;z-index:0;pointer-events:none;
    background:
      radial-gradient(circle 280px at 85% 12%,rgba(244,114,182,.16) 0%,transparent 72%),
      radial-gradient(circle 240px at 18% 88%,rgba(236,72,153,.13) 0%,transparent 72%),
      radial-gradient(circle 180px at 50% 50%,rgba(249,168,201,.07) 0%,transparent 70%);
    animation:screenOrb 14s ease-in-out infinite alternate;
  }
  @keyframes screenOrb{
    0%{opacity:.55;transform:scale(1) translate(0,0)}
    50%{opacity:.85;transform:scale(1.08) translate(12px,-10px)}
    100%{opacity:.65;transform:scale(1.04) translate(-8px,14px)}
  }
  /* film grain overlay */
  .screen::after{
    content:'';position:fixed;inset:0;z-index:1;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
    background-size:200px;opacity:.5;mix-blend-mode:overlay;
  }
  .page{padding-bottom:96px;animation:fadeUp .45s cubic-bezier(.22,1,.36,1) both;position:relative;z-index:2}

  /* ── AURORA LAYER ── */
  .aurora{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  .aurora-band{position:absolute;left:-20%;width:140%;height:35%;border-radius:50%;filter:blur(80px);mix-blend-mode:screen;opacity:.18}
  .aurora-band:nth-child(1){top:5%;background:conic-gradient(from 200deg at 50% 50%,#f472b6,#ec4899,#f9a8c9,#c026a0,transparent);animation:aurora1 18s ease-in-out infinite}
  .aurora-band:nth-child(2){top:18%;background:conic-gradient(from 100deg at 60% 50%,transparent,#f9a8c9,#fce7f3,#f472b6,transparent);animation:aurora2 24s ease-in-out infinite;opacity:.12}
  .aurora-band:nth-child(3){top:30%;background:conic-gradient(from 280deg at 40% 50%,#ec4899,transparent,#f472b6,#c026a0,transparent);animation:aurora3 15s ease-in-out infinite;opacity:.1}

  /* ── MORPHING BLOBS ── */
  .blobs{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  .blob{position:absolute;filter:blur(90px);opacity:.12;animation:blobMorph linear infinite}
  .blob:nth-child(1){width:380px;height:320px;top:-80px;left:-80px;background:radial-gradient(circle,#f472b6,#ec4899);animation-duration:20s}
  .blob:nth-child(2){width:300px;height:350px;bottom:-100px;right:-60px;background:radial-gradient(circle,#f9a8c9,#c026a0);animation-duration:26s;animation-delay:-8s}
  .blob:nth-child(3){width:250px;height:250px;top:40%;left:50%;background:radial-gradient(circle,#ec4899,#f472b6);animation-duration:18s;animation-delay:-4s;opacity:.08}

  /* ── STAR CANVAS ── */
  .star-canvas{position:fixed;inset:0;pointer-events:none;z-index:0}

  /* ── CUSTOM CURSOR ── */
  *{cursor:none!important}
  .cursor-heart{
    position:fixed;pointer-events:none;z-index:9999;
    width:22px;height:22px;margin-left:-11px;margin-top:-11px;
    font-size:16px;line-height:22px;text-align:center;
    transition:transform .1s ease;
    animation:cursorHeart 1.4s ease-in-out infinite;
    will-change:transform;
  }
  .cursor-ring{
    position:fixed;pointer-events:none;z-index:9998;
    width:40px;height:40px;margin-left:-20px;margin-top:-20px;
    border-radius:50%;border:1.5px solid rgba(249,168,201,.5);
    transition:transform .18s ease,left .12s ease,top .12s ease;
    will-change:transform;
  }
  .tap-ripple{
    position:fixed;pointer-events:none;z-index:9997;
    width:60px;height:60px;border-radius:50%;
    border:2px solid rgba(244,114,182,.7);
    animation:ripple .6s ease-out forwards;
  }

  /* ── PETALS ── */
  .petals{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}
  .petal{position:absolute;top:-30px;opacity:0;animation:petalFall linear infinite;user-select:none;filter:drop-shadow(0 2px 6px rgba(244,114,182,.25))}

  /* ══════════════════════════════
     NAV — glassmorphism elevated
  ══════════════════════════════ */
  .bot-nav{
    position:fixed;bottom:0;left:50%;transform:translateX(-50%);
    width:100%;max-width:430px;
    background:rgba(14,2,16,.82);
    backdrop-filter:blur(36px) saturate(2);
    -webkit-backdrop-filter:blur(36px) saturate(2);
    border-top:1.5px solid rgba(249,168,201,.18);
    padding:10px 8px 24px;
    display:flex;z-index:300;
    box-shadow:0 -12px 50px rgba(244,114,182,.18),0 -1px 0 rgba(249,168,201,.12);
  }
  .nb{
    flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;
    background:none;border:none;cursor:none;
    padding:7px 4px;border-radius:18px;
    transition:all .22s cubic-bezier(.34,1.56,.64,1);
    -webkit-tap-highlight-color:transparent;
    position:relative;
  }
  .nb:active{transform:scale(.84)}
  .nb.on{
    background:linear-gradient(150deg,rgba(244,114,182,.2),rgba(236,72,153,.12));
    box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 2px 14px rgba(244,114,182,.25);
  }
  .nb.on::after{
    content:'';position:absolute;bottom:-2px;left:50%;transform:translateX(-50%);
    width:24px;height:3px;border-radius:2px;
    background:linear-gradient(90deg,var(--hot),var(--rose));
    box-shadow:0 0 12px rgba(244,114,182,.8),0 0 24px rgba(244,114,182,.4);
  }
  .nb .ni{font-size:21px;line-height:1;transition:transform .25s cubic-bezier(.34,1.56,.64,1)}
  .nb.on .ni{transform:scale(1.28) translateY(-2px);animation:navPop .35s cubic-bezier(.34,1.56,.64,1);filter:drop-shadow(0 0 8px rgba(244,114,182,.7))}
  .nb .nl{font-family:'Caveat',cursive;font-size:10.5px;color:rgba(249,168,201,.5);transition:color .2s}
  .nb.on .nl{color:var(--rose);font-weight:700;text-shadow:0 0 10px rgba(249,168,201,.5)}

  /* ══════════════════════════════
     COVER PAGE
  ══════════════════════════════ */
  .cover{
    min-height:100dvh;display:flex;flex-direction:column;
    align-items:center;justify-content:center;
    text-align:center;padding:48px 32px 80px;
    position:relative;overflow:hidden;
    background:
      radial-gradient(ellipse 150% 60% at 10% 5%,rgba(244,114,182,.45) 0%,transparent 50%),
      radial-gradient(ellipse 130% 60% at 90% 95%,rgba(236,72,153,.38) 0%,transparent 50%),
      radial-gradient(ellipse 100% 80% at 50% 50%,rgba(130,50,110,.3) 0%,transparent 65%),
      linear-gradient(160deg,#0a0610 0%,#130a18 30%,#1a0c1e 60%,#0a0610 100%);
    background-size:400% 400%;animation:gradShift 10s ease infinite;
  }
  .cover::before{
    content:'';position:absolute;inset:0;z-index:0;
    background:
      radial-gradient(circle 200px at 20% 20%,rgba(244,114,182,.35) 0%,transparent 70%),
      radial-gradient(circle 180px at 80% 80%,rgba(236,72,153,.3) 0%,transparent 70%),
      radial-gradient(circle 260px at 50% 45%,rgba(249,168,201,.1) 0%,transparent 70%);
    animation:covOrb 8s ease-in-out infinite;
  }
  @keyframes covOrb{
    0%,100%{opacity:.7;transform:scale(1)}
    50%{opacity:1;transform:scale(1.06) translate(6px,-8px)}
  }
  .cover::after{
    content:'';position:absolute;inset:0;z-index:1;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E");
    background-size:180px;opacity:.5;mix-blend-mode:overlay;
  }
  .cover>*{position:relative;z-index:2}
  .c-orb{position:absolute;border-radius:50%;filter:blur(70px);opacity:.45;z-index:0;animation:orb 9s ease-in-out infinite}
  .c-flower{
    font-size:110px;line-height:1;margin-bottom:18px;
    animation:float 4.5s ease-in-out infinite;
    filter:drop-shadow(0 14px 40px rgba(244,114,182,.65)) drop-shadow(0 0 80px rgba(249,168,201,.45)) drop-shadow(0 0 140px rgba(236,72,153,.25));
  }
  .c-for{
    font-family:'Caveat',cursive;font-size:16px;color:rgba(252,231,243,.8);
    letter-spacing:.32em;text-transform:uppercase;margin-bottom:14px;
    opacity:0;animation:fadeUp .7s .2s ease both;
  }
  /* Letter-by-letter drop for "Lilac" — handled in JSX as .c-letter spans */
  .c-name{
    font-family:'Playfair Display',serif;font-size:104px;font-weight:700;font-style:italic;
    line-height:.88;letter-spacing:-5px;
    display:flex;justify-content:center;
    filter:none;
  }
  .c-letter{
    display:inline-block;
    background:linear-gradient(135deg,#c026a0 0%,#f472b6 28%,#f9a8c9 54%,#fce7f3 74%,#f472b6 100%);
    background-size:400% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
    animation:letterDrop .7s cubic-bezier(.34,1.56,.64,1) both, shimmer 4s linear infinite;
    opacity:0;animation-fill-mode:both;
    filter:drop-shadow(0 0 20px rgba(244,114,182,.35));
  }
  .c-hearts{display:flex;gap:10px;justify-content:center;margin:16px 0;opacity:0;animation:fadeUp .6s .9s ease both}
  .c-h{font-size:19px;animation:hbeat 2.6s ease-in-out infinite;filter:drop-shadow(0 2px 6px rgba(244,114,182,.4))}
  .c-from{
    font-family:'Lora',serif;font-size:14px;font-style:italic;color:rgba(249,168,201,.7);
    margin-bottom:42px;opacity:0;animation:fadeUp .6s 1.05s ease both;
    letter-spacing:.02em;
  }
  .c-btn{
    overflow:hidden;
    background:linear-gradient(135deg,var(--hot),var(--mag),var(--hot));
    background-size:200% auto;
    color:#fff;border:none;border-radius:50px;
    padding:18px 58px;
    font-family:'Lora',serif;font-size:17px;font-style:italic;
    cursor:none;letter-spacing:.05em;
    box-shadow:0 12px 40px rgba(244,114,182,.55),0 0 0 1px rgba(249,168,201,.3),inset 0 1px 0 rgba(255,255,255,.2);
    transition:all .32s cubic-bezier(.34,1.56,.64,1);
    animation:fadeUp .6s 1.2s ease both,glowP 3s ease-in-out infinite,shimmer 3s linear infinite;
    opacity:0;animation-fill-mode:both;
    position:relative;
  }
  .c-btn::before{
    content:'';position:absolute;inset:0;border-radius:50px;
    background:linear-gradient(135deg,rgba(255,255,255,.22) 0%,transparent 55%);
    pointer-events:none;
  }
  /* scan-line sweep on button */
  .c-btn::after{
    content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);
    animation:shimmer 2.5s linear infinite;border-radius:50px;
  }
  .c-btn:active{transform:scale(.94)}
  .c-btn:hover{transform:scale(1.06) translateY(-2px);box-shadow:0 18px 50px rgba(244,114,182,.7),0 0 0 1px rgba(249,168,201,.5)}
  .c-note{font-family:'Caveat',cursive;font-size:14.5px;color:rgba(252,231,243,.65);margin-top:16px;opacity:0;animation:fadeIn .9s 1.4s ease both}

  /* ══════════════════════════════
     HOME
  ══════════════════════════════ */
  .home-hero{
    margin:20px 16px 0;border-radius:26px;padding:28px 24px;
    position:relative;overflow:hidden;
    background:linear-gradient(135deg,#c026a0 0%,#f472b6 35%,#ec4899 65%,#f9a8c9 100%);
    background-size:200% 200%;
    animation:gradShift 6s ease infinite;
    box-shadow:0 14px 50px rgba(244,114,182,.55),0 0 0 1px rgba(249,168,201,.3),inset 0 1px 0 rgba(255,255,255,.22);
  }
  .home-hero::before{
    content:'';position:absolute;inset:0;border-radius:26px;
    background:linear-gradient(135deg,rgba(255,255,255,.15) 0%,transparent 45%,rgba(0,0,0,.08) 100%);
    pointer-events:none;
  }
  /* shimmer scan */
  .home-hero::after{
    content:'';position:absolute;top:0;left:-60%;width:40%;height:100%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent);
    animation:shimmer 4s linear infinite;border-radius:26px;pointer-events:none;
  }
  .hh-orb{position:absolute;border-radius:50%;background:rgba(255,255,255,.14);animation:orb 7s ease-in-out infinite}
  .home-hero h2{
    font-family:'Playfair Display',serif;font-size:28px;font-weight:700;font-style:italic;
    color:#fff;margin-bottom:7px;position:relative;z-index:1;
    text-shadow:0 2px 16px rgba(0,0,0,.2);
    text-shadow:0 2px 12px rgba(0,0,0,.15);
  }
  .home-hero p{
    font-family:'Lora',serif;font-size:14px;color:rgba(255,255,255,.88);
    font-style:italic;position:relative;z-index:1;line-height:1.65;
  }

  /* chapter list */
  .ch-list{padding:6px 0}
  .ch-btn{
    width:100%;display:flex;align-items:center;
    padding:18px 22px;border:none;
    border-bottom:1px solid rgba(249,168,201,.07);
    border-left:3px solid transparent;
    background:transparent;cursor:none;gap:14px;text-align:left;
    transition:all .28s cubic-bezier(.22,1,.36,1);
    -webkit-tap-highlight-color:transparent;
    position:relative;overflow:hidden;
    animation:slideChap .5s cubic-bezier(.22,1,.36,1) both;
  }
  /* holographic shimmer on hover */
  .ch-btn::before{
    content:'';position:absolute;inset:0;
    background:linear-gradient(105deg,transparent 20%,rgba(249,168,201,.07) 40%,rgba(244,114,182,.13) 50%,rgba(252,231,243,.07) 60%,transparent 80%);
    background-size:300% 100%;
    transform:translateX(-120%);
    transition:transform .6s cubic-bezier(.22,1,.36,1);
  }
  .ch-btn:hover::before,.ch-btn:active::before{transform:translateX(120%)}
  /* glow left border reveal */
  .ch-btn::after{
    content:'';position:absolute;left:0;top:0;bottom:0;width:3px;
    background:linear-gradient(180deg,var(--hot),var(--rose));
    box-shadow:0 0 14px rgba(244,114,182,.65);
    transform:scaleY(0);transition:transform .28s ease;
    transform-origin:bottom;
  }
  .ch-btn:hover::after{transform:scaleY(1)}
  .ch-btn:active{background:rgba(244,114,182,.06)}
  .ch-num{font-family:'Playfair Display',serif;font-size:11px;font-style:italic;color:rgba(249,168,201,.4);width:24px;flex-shrink:0}
  .ch-inf{flex:1}
  .ch-ttl{font-family:'Playfair Display',serif;font-size:17.5px;font-weight:700;color:rgba(255,232,244,.92);margin-bottom:3px;transition:color .2s}
  .ch-btn:hover .ch-ttl{color:#fff;text-shadow:0 0 20px rgba(249,168,201,.4)}
  .ch-sub{font-family:'Lora',serif;font-size:12.5px;font-style:italic;color:rgba(249,168,201,.6)}
  .ch-arr{
    font-size:18px;flex-shrink:0;color:var(--rose);
    background:rgba(249,168,201,.1);
    width:30px;height:30px;border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    transition:all .25s cubic-bezier(.34,1.56,.64,1);
  }
  .ch-btn:hover .ch-arr{background:rgba(244,114,182,.25);color:var(--hot);transform:translateX(4px) scale(1.12);box-shadow:0 0 16px rgba(244,114,182,.45)}
  .ch-btn:active .ch-arr{transform:translateX(6px)}
  .ch-book-icon{font-size:26px;flex-shrink:0;filter:drop-shadow(0 2px 8px rgba(244,114,182,.35));transition:transform .25s cubic-bezier(.34,1.56,.64,1)}
  .ch-btn:hover .ch-book-icon{transform:scale(1.2) rotate(-6deg)}

  /* ══════════════════════════════
     BOOK VIEWER
  ══════════════════════════════ */
  .book-scene{
    min-height:100dvh;
    display:flex;flex-direction:column;
    background:linear-gradient(160deg,#0e0610 0%,#1a0c1e 40%,#0e0610 100%);
    position:relative;overflow:hidden;padding-bottom:96px;
  }
  /* subtle noise texture */
  .book-scene::before{
    content:'';position:absolute;inset:0;z-index:0;pointer-events:none;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    background-size:200px;opacity:.5;
  }
  .book-bg-stars{position:absolute;inset:0;pointer-events:none}
  .book-bg-star{position:absolute;border-radius:50%;background:#fff;animation:sparkle 3.5s ease-in-out infinite}

  /* top bar */
  .book-topbar{
    display:flex;align-items:center;justify-content:space-between;
    padding:20px 22px 12px;position:relative;z-index:10;
  }
  .book-back{
    background:rgba(255,255,255,.08);
    border:1px solid rgba(252,231,243,.22);
    backdrop-filter:blur(12px);
    border-radius:50px;padding:9px 18px;
    font-family:'Caveat',cursive;font-size:15px;
    color:rgba(252,220,235,.9);cursor:pointer;
    transition:all .2s;
    -webkit-tap-highlight-color:transparent;
  }
  .book-back:active{transform:scale(.92);opacity:.7}
  .book-back:hover{background:rgba(244,114,182,.18);border-color:rgba(249,168,201,.4)}
  .book-chap{font-family:'Caveat',cursive;font-size:13px;color:rgba(252,231,243,.6);letter-spacing:.18em;text-transform:uppercase}
  .book-pg-ind{
    font-family:'Caveat',cursive;font-size:14px;color:rgba(252,231,243,.75);
    background:rgba(255,255,255,.07);border:1px solid rgba(252,231,243,.18);
    border-radius:50px;padding:4px 12px;
  }

  /* book wrapper */
  .book-wrap{
    flex:1;display:flex;align-items:center;justify-content:center;
    padding:12px 16px 20px;position:relative;z-index:5;
  }
  .book{width:100%;max-width:390px;position:relative;}

  /* COVER STATE */
  .bk-cover{
    width:100%;min-height:460px;
    border-radius:4px 20px 20px 4px;
    background:linear-gradient(160deg,#f9a8c9 0%,#f472b6 40%,#db77a5 100%);
    box-shadow:
      -5px 0 0 #c9648b,
      -10px 0 0 #a85080,
      -14px 4px 0 rgba(0,0,0,.3),
      0 24px 70px rgba(0,0,0,.7),
      inset 0 0 80px rgba(0,0,0,.25),
      inset 0 1px 0 rgba(255,255,255,.15);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    text-align:center;padding:44px 32px;
    position:relative;overflow:hidden;
    cursor:pointer;
    animation:bookOpen .65s cubic-bezier(.22,1,.36,1) both;
    -webkit-tap-highlight-color:transparent;
    transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s;
  }
  @keyframes bookOpen {
    0%{transform:perspective(800px) rotateY(-20deg) scale(.96);opacity:0}
    100%{transform:perspective(800px) rotateY(0deg) scale(1);opacity:1}
  }
  .bk-cover:hover{transform:scale(1.01) translateY(-2px)}
  .bk-cover:active{transform:scale(.98)}
  .bk-cover::before{
    content:'';position:absolute;left:0;top:0;bottom:0;width:28px;
    background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(0,0,0,.12),transparent);
    border-radius:4px 0 0 4px;
  }
  .bk-cover::after{
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,rgba(255,255,255,.1) 0%,transparent 45%,rgba(0,0,0,.12) 100%);
  }
  .bk-cover-hearts{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .bk-cover-h{position:absolute;color:rgba(255,255,255,.06);font-size:32px;animation:floatB 5s ease-in-out infinite}
  .bk-cover-eye{
    font-family:'Caveat',cursive;font-size:12px;
    color:rgba(252,231,243,.75);letter-spacing:.28em;text-transform:uppercase;
    margin-bottom:12px;position:relative;z-index:1;
  }
  .bk-cover-title{
    font-family:'Playfair Display',serif;font-size:38px;font-weight:700;color:#fff;
    line-height:1.15;margin-bottom:14px;position:relative;z-index:1;
    text-shadow:0 3px 24px rgba(0,0,0,.35);
  }
  .bk-cover-title em{font-style:italic;opacity:.92}
  .bk-cover-deco{
    font-size:52px;margin-bottom:20px;position:relative;z-index:1;
    animation:float 3.8s ease-in-out infinite;
    filter:drop-shadow(0 6px 18px rgba(0,0,0,.35)) drop-shadow(0 0 30px rgba(255,255,255,.2));
  }
  .bk-cover-open{
    font-family:'Caveat',cursive;font-size:16px;color:rgba(252,231,243,.85);
    position:relative;z-index:1;margin-top:12px;display:flex;align-items:center;gap:8px;
  }
  .bk-cover-line{width:34px;height:1px;background:rgba(252,220,235,.4)}

  /* PAGE STATE */
  .bk-page{
    width:100%;min-height:480px;
    background:linear-gradient(175deg,#fffaf6 0%,#fff8f4 100%);
    border-radius:4px 16px 16px 4px;
    box-shadow:
      -5px 0 0 #d4a0bc,
      -10px 0 0 #b07898,
      -14px 2px 0 rgba(0,0,0,.15),
      6px 2px 16px rgba(0,0,0,.12),
      0 24px 70px rgba(0,0,0,.45);
    position:relative;overflow:hidden;
    animation:slideLeft .38s cubic-bezier(.22,1,.36,1) both;
  }
  .bk-page::before{
    content:'';position:absolute;left:0;top:0;bottom:0;width:30px;
    background:linear-gradient(90deg,rgba(180,100,120,.2),rgba(180,100,120,.07),transparent);
  }
  .bk-page-hearts{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
  .bk-page-h{position:absolute;color:rgba(244,114,182,.05);font-size:36px;animation:floatB 7s ease-in-out infinite}

  .bk-page-inner{position:relative;z-index:1;padding:30px 24px 24px 38px}
  .bk-page-chap{
    font-family:'Caveat',cursive;font-size:11px;color:var(--rose);
    letter-spacing:.22em;text-transform:uppercase;margin-bottom:12px;opacity:.8;
  }
  .bk-page-title{
    font-family:'Playfair Display',serif;font-size:23px;font-weight:700;
    color:#160a18;margin-bottom:20px;line-height:1.2;
  }
  .bk-page-title em{
    font-style:italic;
    background:linear-gradient(135deg,var(--hot),var(--rose));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  }
  .bk-page-text{font-family:'Lora',serif;font-size:15px;line-height:1.96;color:#160a18}
  .bk-page-text p{margin-bottom:18px}
  .bk-page-text p:last-child{margin-bottom:0}

  /* pull quote */
  .bk-pq{
    margin:20px 0;padding:16px 18px 14px;
    background:linear-gradient(135deg,rgba(244,114,182,.09),rgba(252,231,243,.14));
    border-left:3px solid var(--hot);border-radius:0 14px 14px 0;
    position:relative;box-shadow:0 4px 16px rgba(244,114,182,.1);
  }
  .bk-pq::before{
    content:'"';position:absolute;top:-10px;left:12px;
    font-family:'Playfair Display',serif;font-size:64px;
    color:rgba(244,114,182,.14);line-height:1;
  }
  .bk-pq p{
    font-family:'Playfair Display',serif;font-size:14.5px;font-style:italic;
    color:#2a1030;line-height:1.65;position:relative;z-index:1;
  }
  .bk-pq span{
    font-family:'Caveat',cursive;font-size:12px;color:var(--hot);
    display:block;margin-top:6px;position:relative;z-index:1;
  }

  /* ruled lines */
  .bk-lines{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  .bk-line{position:absolute;left:38px;right:0;height:1px;background:rgba(249,168,201,.045)}

  /* ENDING PAGE */
  .bk-ending{
    width:100%;min-height:480px;
    background:linear-gradient(160deg,#fdf2f8,#fce7f3,#fdf2f8);
    border-radius:4px 16px 16px 4px;
    box-shadow:-5px 0 0 #d4a0bc,-10px 0 0 #b07898,6px 2px 16px rgba(0,0,0,.1),0 24px 70px rgba(0,0,0,.45);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    text-align:center;padding:40px 32px;
    position:relative;overflow:hidden;
    animation:slideLeft .38s cubic-bezier(.22,1,.36,1) both;
  }
  .bk-ending-h{position:absolute;color:rgba(244,114,182,.06);font-size:36px;animation:floatB 7s ease-in-out infinite}
  .bk-ending-heart{
    font-size:96px;animation:heartGlow 3.2s ease-in-out infinite;
    margin-bottom:20px;position:relative;z-index:1;
    filter:drop-shadow(0 0 30px rgba(244,114,182,.4));
  }
  .bk-ending-name{
    font-family:'Playfair Display',serif;font-size:66px;font-weight:700;font-style:italic;
    background:linear-gradient(135deg,#e879a0,#f472b6,#f9a8c9,#fce7f3,#f9a8c9);
    background-size:300% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
    animation:shimmer 3.5s linear infinite,zaineGlow 3.2s ease-in-out infinite;
    line-height:1;margin-bottom:16px;position:relative;z-index:1;
  }
  .bk-ending-sub{
    font-family:'Lora',serif;font-size:15.5px;font-style:italic;
    color:#2a1030;line-height:1.75;position:relative;z-index:1;margin-bottom:12px;
  }
  .bk-ending-hearts{
    font-size:25px;letter-spacing:12px;
    animation:hbeat 2.6s ease-in-out infinite;
    position:relative;z-index:1;
    filter:drop-shadow(0 2px 8px rgba(244,114,182,.4));
  }

  /* nav arrows */
  .bk-nav{
    display:flex;align-items:center;justify-content:space-between;
    padding:14px 24px 6px;position:relative;z-index:10;
  }
  .bk-arrow{
    background:rgba(255,255,255,.1);
    border:1px solid rgba(252,231,243,.22);
    backdrop-filter:blur(10px);
    border-radius:50%;width:50px;height:50px;
    display:flex;align-items:center;justify-content:center;
    font-size:22px;cursor:pointer;
    transition:all .22s cubic-bezier(.34,1.56,.64,1);
    -webkit-tap-highlight-color:transparent;
    color:rgba(252,220,235,.9);
  }
  .bk-arrow:active{transform:scale(.84);background:rgba(244,114,182,.25)}
  .bk-arrow:hover{background:rgba(244,114,182,.2);border-color:rgba(249,168,201,.5);transform:scale(1.08)}
  .bk-arrow.disabled{opacity:.18;pointer-events:none}
  .bk-dots{display:flex;gap:7px;align-items:center}
  .bk-dot{
    width:7px;height:7px;border-radius:50%;
    background:rgba(252,231,243,.28);transition:all .35s cubic-bezier(.34,1.56,.64,1);
    cursor:pointer;
  }
  .bk-dot.on{
    background:var(--hot);width:22px;border-radius:5px;
    box-shadow:0 0 10px rgba(244,114,182,.5);
  }

  /* ── INTERACTIVE WIDGETS ── */
  .bk-widget{margin:18px 0}

  /* stickers */
  .sticker-strip{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
  .sticker{
    background:linear-gradient(135deg,rgba(244,114,182,.09),rgba(252,231,243,.14));
    border:1.5px solid rgba(249,168,201,.24);
    border-radius:50px;padding:6px 14px;
    font-family:'Caveat',cursive;font-size:13.5px;color:var(--ink2);
    cursor:pointer;transition:all .22s cubic-bezier(.34,1.56,.64,1);
    -webkit-tap-highlight-color:transparent;user-select:none;
    box-shadow:0 2px 6px rgba(244,114,182,.06);
  }
  .sticker:hover{background:linear-gradient(135deg,rgba(244,114,182,.15),rgba(252,231,243,.2));transform:translateY(-1px)}
  .sticker.tapped{
    background:linear-gradient(135deg,var(--hot),var(--mag));
    color:#fff;border-color:transparent;
    transform:scale(.94) rotate(-2deg);
    box-shadow:0 4px 14px rgba(244,114,182,.38);
  }

  /* tap hearts */
  .tap-wrap{
    background:linear-gradient(135deg,rgba(244,114,182,.07),rgba(252,231,243,.12));
    border:1.5px solid rgba(249,168,201,.22);
    border-radius:18px;padding:16px;margin:14px 0;
    text-align:center;position:relative;overflow:hidden;min-height:88px;
    box-shadow:0 4px 16px rgba(244,114,182,.08);
  }
  .tap-ttl{font-family:'Playfair Display',serif;font-size:13.5px;font-style:italic;color:var(--ink2);margin-bottom:10px}
  .tap-btn{
    background:none;border:none;cursor:pointer;font-size:36px;
    animation:hbeat 2.2s ease-in-out infinite;
    -webkit-tap-highlight-color:transparent;
    filter:drop-shadow(0 4px 12px rgba(244,114,182,.4));
    transition:filter .2s;
  }
  .tap-btn:active{transform:scale(.72)}
  .tap-btn:hover{filter:drop-shadow(0 6px 18px rgba(244,114,182,.65))}
  .tap-cnt{font-family:'Caveat',cursive;font-size:17px;color:var(--rose);margin-top:7px;font-weight:600}
  .float-h{position:absolute;pointer-events:none;font-size:21px;animation:floatUp 1.3s ease-out forwards;z-index:10}

  /* love meter */
  .l-meter{
    background:linear-gradient(135deg,rgba(244,114,182,.06),rgba(252,231,243,.1));
    border:1.5px solid rgba(249,168,201,.2);
    border-radius:18px;padding:16px;margin:14px 0;text-align:center;
    box-shadow:0 4px 16px rgba(244,114,182,.07);
  }
  .l-meter-ttl{font-family:'Playfair Display',serif;font-size:14px;font-style:italic;color:var(--ink2);margin-bottom:12px}
  .l-meter-bg{
    height:14px;background:rgba(249,168,201,.14);
    border-radius:50px;overflow:hidden;margin-bottom:9px;
    box-shadow:inset 0 2px 6px rgba(0,0,0,.06);
  }
  .l-meter-fill{
    height:100%;border-radius:50px;
    background:linear-gradient(90deg,var(--hot),var(--mag),var(--rose));
    background-size:200% auto;animation:shimmer 2.5s linear infinite;
    transition:width 2.2s cubic-bezier(.34,1.56,.64,1);
    box-shadow:0 0 12px rgba(244,114,182,.5);
  }
  .l-meter-lbl{font-family:'Caveat',cursive;font-size:19px;color:var(--hot);font-weight:600}

  /* wish star */
  .wish-wrap{
    background:linear-gradient(135deg,rgba(20,4,14,.92),rgba(50,10,32,.92));
    border-radius:18px;margin:14px 0;padding:20px;text-align:center;
    position:relative;overflow:hidden;
    box-shadow:0 8px 30px rgba(10,2,8,.4),inset 0 1px 0 rgba(255,255,255,.05);
  }
  .wish-s{position:absolute;font-size:11px;animation:sparkle 3.2s ease-in-out infinite;color:rgba(255,220,200,.65)}
  .wish-ttl{font-family:'Playfair Display',serif;font-size:15px;font-style:italic;color:#fff;margin-bottom:6px;position:relative;z-index:1}
  .wish-sub{font-family:'Lora',serif;font-size:12.5px;font-style:italic;color:rgba(252,231,243,.72);margin-bottom:14px;position:relative;z-index:1}
  .wish-btn{
    background:linear-gradient(135deg,var(--hot),var(--mag));
    border:none;border-radius:50px;padding:10px 26px;
    font-family:'Caveat',cursive;font-size:16px;color:#fff;
    cursor:pointer;position:relative;z-index:1;
    transition:all .22s cubic-bezier(.34,1.56,.64,1);
    box-shadow:0 4px 18px rgba(244,114,182,.45);
  }
  .wish-btn:active{transform:scale(.92)}
  .wish-btn:hover{transform:scale(1.06) translateY(-1px);box-shadow:0 8px 24px rgba(244,114,182,.55)}
  .wish-result{
    font-family:'Lora',serif;font-size:13.5px;font-style:italic;color:var(--soft);
    margin-top:12px;line-height:1.7;animation:fadeUp .55s ease both;position:relative;z-index:1;
  }

  /* polaroids */
  .polar-row{display:flex;gap:12px;padding:4px 0 10px;overflow-x:auto;scrollbar-width:none;margin:10px 0}
  .polar-row::-webkit-scrollbar{display:none}
  .polar{
    flex-shrink:0;background:#fff;border-radius:4px;
    padding:8px 8px 24px;
    box-shadow:0 4px 18px rgba(0,0,0,.14),0 1px 3px rgba(0,0,0,.08);
    width:112px;transition:transform .28s cubic-bezier(.34,1.56,.64,1);
    cursor:pointer;-webkit-tap-highlight-color:transparent;
  }
  .polar:nth-child(odd){transform:rotate(-2.8deg)}
  .polar:nth-child(even){transform:rotate(1.8deg)}
  .polar:active{transform:rotate(0) scale(1.1)!important;box-shadow:0 8px 28px rgba(0,0,0,.2)!important}
  .polar-img{width:100%;aspect-ratio:1;background:linear-gradient(135deg,var(--blush),var(--soft));border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:34px}
  .polar-lbl{font-family:'Caveat',cursive;font-size:11.5px;color:var(--muted);text-align:center;margin-top:7px}

  /* section break */
  .bk-secbrk{display:flex;align-items:center;gap:10px;margin:18px 0}
  .bk-secbrk-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(249,168,201,.28),transparent)}
  .bk-secbrk-dot{font-size:12px;color:var(--soft);animation:hbeat 2.6s ease-in-out infinite}

  /* ══════════════════════════════
     FEEL PAGE
  ══════════════════════════════ */
  .back-row{padding:20px 24px 0;position:relative;z-index:2}
  .btn-back{
    background:rgba(244,114,182,.12);
    border:1.5px solid rgba(249,168,201,.25);
    border-radius:50px;padding:9px 20px;
    font-family:'Caveat',cursive;font-size:16px;color:rgba(252,231,243,.9);
    cursor:pointer;display:inline-flex;align-items:center;gap:7px;
    transition:all .22s cubic-bezier(.34,1.56,.64,1);
    box-shadow:0 2px 12px rgba(244,114,182,.15);
    backdrop-filter:blur(10px);
  }
  .btn-back:active{transform:scale(.92);opacity:.72}
  .btn-back:hover{background:rgba(244,114,182,.2);transform:translateX(-2px)}
  .pg-hdr{
    padding:30px 28px 22px;position:relative;overflow:hidden;
    background:linear-gradient(135deg,rgba(40,6,22,.9) 0%,rgba(50,10,30,.85) 100%);
    border-bottom:1px solid rgba(249,168,201,.12);
  }
  .pg-hdr-orb{position:absolute;right:-30px;top:-30px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(244,114,182,.22),transparent 72%);animation:floatB 5.5s ease-in-out infinite}
  .pg-eye{display:block;font-family:'Caveat',cursive;font-size:12px;color:var(--rose);letter-spacing:.26em;text-transform:uppercase;margin-bottom:7px;position:relative;z-index:1}
  .pg-ttl{font-family:'Playfair Display',serif;font-size:36px;font-weight:700;color:rgba(255,232,244,.95);line-height:1.08;position:relative;z-index:1}
  .pg-ttl em{
    font-style:italic;
    background:linear-gradient(135deg,var(--hot),var(--rose));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  }
  .pg-body{padding:26px 26px 0}
  .feel-grid{padding:14px 16px 0;display:flex;flex-direction:column;gap:11px}
  .feel-card{
    border:1.5px solid rgba(249,168,201,.14);
    border-radius:20px;overflow:hidden;
    background:rgba(30,5,20,.75);
    backdrop-filter:blur(16px);
    box-shadow:0 3px 18px rgba(244,114,182,.1);
    animation:slideUp .38s ease both;
    transition:border-color .22s,box-shadow .22s,transform .2s;
  }
  .feel-card:hover{box-shadow:0 6px 28px rgba(244,114,182,.18);transform:translateY(-1px)}
  .feel-card.open{
    border-color:rgba(244,114,182,.32);
    box-shadow:0 8px 36px rgba(244,114,182,.22);
  }
  .feel-hdr{
    width:100%;display:flex;align-items:center;gap:14px;
    padding:15px 20px;background:none;border:none;
    cursor:pointer;text-align:left;
    -webkit-tap-highlight-color:transparent;
    transition:background .2s;
  }
  .feel-card.open .feel-hdr{background:rgba(244,114,182,.03)}
  .feel-iw{
    width:44px;height:44px;border-radius:14px;flex-shrink:0;
    display:flex;align-items:center;justify-content:center;font-size:22px;
    background:linear-gradient(135deg,rgba(244,114,182,.13),rgba(252,231,243,.16));
    transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .2s;
    box-shadow:0 2px 8px rgba(244,114,182,.1);
  }
  .feel-card.open .feel-iw{transform:scale(1.12);box-shadow:0 4px 14px rgba(244,114,182,.2)}
  .feel-lbl{font-family:'Playfair Display',serif;font-size:16px;font-weight:700;color:rgba(255,232,244,.9);flex:1}
  .feel-chev{
    font-size:11px;color:var(--rose);transition:transform .28s cubic-bezier(.34,1.56,.64,1);
    flex-shrink:0;width:24px;height:24px;border-radius:50%;
    background:rgba(249,168,201,.12);
    display:flex;align-items:center;justify-content:center;
  }
  .feel-chev.open{transform:rotate(180deg);color:var(--hot);background:rgba(244,114,182,.18)}
  .feel-body{
    padding:16px 20px 20px;
    font-family:'Lora',serif;font-size:15px;line-height:1.9;color:rgba(255,210,235,.85);
    border-top:1px solid rgba(249,168,201,.1);
    animation:slideUp .28s ease both;
    background:linear-gradient(180deg,rgba(244,114,182,.05),transparent);
  }

  /* ══════════════════════════════
     REASONS PAGE
  ══════════════════════════════ */
  .reason{
    border-bottom:1px solid rgba(249,168,201,.1);
    padding:22px 0;display:flex;gap:16px;align-items:flex-start;
    animation:fadeUp .38s ease both;
  }
  .r-num{
    font-family:'Playfair Display',serif;font-size:23px;font-style:italic;
    color:rgba(249,168,201,.4);flex-shrink:0;width:28px;margin-top:2px;line-height:1;
  }
  .r-txt{font-family:'Lora',serif;font-size:15.5px;line-height:1.84;color:rgba(252,231,243,.88)}
  .unlock-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;padding:30px 0 6px}
  .unlock-btn{
    width:70px;height:70px;border-radius:50%;
    background:linear-gradient(135deg,var(--hot),var(--mag),var(--rose));
    background-size:200% auto;border:none;font-size:30px;cursor:pointer;
    box-shadow:0 8px 28px rgba(244,114,182,.5),0 0 0 0 rgba(244,114,182,.3);
    animation:hbeat 2.3s ease-in-out infinite,shimmer 3.2s linear infinite;
    transition:transform .18s;
    display:flex;align-items:center;justify-content:center;
  }
  .unlock-btn:active{transform:scale(.82)}
  .unlock-hint{font-family:'Caveat',cursive;font-size:15px;color:var(--rose)}
  .r-prog{
    background:linear-gradient(135deg,rgba(244,114,182,.09),rgba(252,231,243,.12));
    border-radius:16px;padding:15px 20px;margin-bottom:22px;
    display:flex;align-items:center;gap:16px;
    border:1.5px solid rgba(249,168,201,.2);
    box-shadow:0 3px 12px rgba(244,114,182,.08);
  }
  .rp-bg{flex:1;height:9px;background:rgba(249,168,201,.14);border-radius:50px;overflow:hidden;box-shadow:inset 0 1px 4px rgba(0,0,0,.06)}
  .rp-fill{
    height:100%;background:linear-gradient(90deg,var(--hot),var(--rose));
    border-radius:50px;transition:width .65s cubic-bezier(.34,1.56,.64,1);
    box-shadow:0 0 10px rgba(244,114,182,.4);
  }
  .rp-lbl{font-family:'Caveat',cursive;font-size:16px;color:var(--hot);white-space:nowrap;font-weight:600}

  /* ══════════════════════════════
     LETTER PAGE
  ══════════════════════════════ */
  .letter-paper{
    background:rgba(32,5,22,.82);
    backdrop-filter:blur(20px);
    border:1.5px solid rgba(249,168,201,.16);
    border-radius:22px;padding:34px 28px;
    margin-bottom:8px;
    box-shadow:0 10px 50px rgba(244,114,182,.18),0 2px 8px rgba(244,114,182,.1),inset 0 1px 0 rgba(255,255,255,.04);
    position:relative;overflow:hidden;
  }
  .letter-paper::before{
    content:'';position:absolute;top:0;left:0;right:0;height:5px;
    background:linear-gradient(90deg,var(--rose),var(--hot),var(--mag),var(--soft),var(--mag),var(--hot),var(--rose));
    background-size:300% auto;animation:shimmer 4.5s linear infinite;
  }
  .letter-sal{font-family:'Caveat',cursive;font-size:28px;font-weight:700;color:var(--hot);margin-bottom:24px}
  .letter-p{font-family:'Lora',serif;font-size:15.5px;line-height:1.96;color:rgba(255,218,238,.88);margin-bottom:20px}
  .letter-p:last-child{margin:0}
  .signoff{text-align:center;padding:34px 26px 10px}
  .sf-from{
    font-family:'Caveat',cursive;font-size:15px;color:rgba(249,168,201,.6);
    letter-spacing:.2em;text-transform:uppercase;display:block;margin-bottom:6px;
  }
  .sf-name{
    font-family:'Playfair Display',serif;font-size:72px;font-weight:700;font-style:italic;
    background:linear-gradient(135deg,#c026a0 0%,#f472b6 24%,#f9a8c9 50%,#fce7f3 70%,#f472b6 100%);
    background-size:300% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
    animation:shimmer 4.5s linear infinite;line-height:1;
    filter:drop-shadow(0 4px 18px rgba(244,114,182,.2));
  }
  .sf-hearts{
    font-size:27px;display:block;margin-top:12px;letter-spacing:9px;
    animation:hbeat 2.6s ease-in-out infinite;
    filter:drop-shadow(0 3px 8px rgba(244,114,182,.35));
  }

  /* ══════════════════════════════
     GAMES PAGE
  ══════════════════════════════ */
  .games-page{padding-bottom:96px;animation:fadeUp .45s cubic-bezier(.22,1,.36,1) both;position:relative;z-index:2}
  .games-hdr{
    padding:48px 26px 22px;position:relative;overflow:hidden;
    background:linear-gradient(135deg,rgba(40,6,22,.9) 0%,rgba(50,10,30,.85) 100%);
    border-bottom:1px solid rgba(249,168,201,.12);
  }
  .games-hdr-orb{position:absolute;right:-30px;top:-30px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(244,114,182,.22),transparent 72%);animation:floatB 5.5s ease-in-out infinite}
  .game-card{
    background:rgba(35,5,22,.8);
    backdrop-filter:blur(16px);
    border:1.5px solid rgba(249,168,201,.16);
    border-radius:22px;padding:20px;margin-bottom:16px;
    cursor:pointer;transition:all .22s cubic-bezier(.34,1.56,.64,1);
    -webkit-tap-highlight-color:transparent;
    display:flex;align-items:center;gap:18px;
    box-shadow:0 4px 20px rgba(244,114,182,.12),inset 0 1px 0 rgba(255,255,255,.03);
  }
  .game-card:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(244,114,182,.22);border-color:rgba(249,168,201,.28)}
  .game-card:active{transform:scale(.97)}
  .game-icon{font-size:40px;flex-shrink:0;filter:drop-shadow(0 3px 10px rgba(244,114,182,.4))}
  .game-info h3{font-family:'Playfair Display',serif;font-size:19px;font-weight:700;color:rgba(255,232,244,.92);margin-bottom:4px}
  .game-info p{font-family:'Lora',serif;font-size:13px;font-style:italic;color:rgba(249,168,201,.6)}
  .game-btn{
    background:linear-gradient(135deg,var(--hot),var(--mag));
    border:none;border-radius:50px;padding:14px 34px;
    font-family:'Caveat',cursive;font-size:19px;color:#fff;
    cursor:pointer;
    box-shadow:0 6px 24px rgba(244,114,182,.44);
    transition:all .22s cubic-bezier(.34,1.56,.64,1);
  }
  .game-btn:active{transform:scale(.92)}
  .game-btn:hover{transform:scale(1.05) translateY(-1px);box-shadow:0 10px 32px rgba(244,114,182,.55)}

  /* ── MEMORY GAME ── */
  .mem-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:11px;padding:0}
  .mem-card{aspect-ratio:1;border-radius:16px;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent;perspective:700px}
  .mem-inner{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform .48s cubic-bezier(.4,.2,.2,1)}
  .mem-card.flipped .mem-inner{transform:rotateY(180deg)}
  .mem-front,.mem-back{position:absolute;inset:0;border-radius:16px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .mem-front{
    background:linear-gradient(135deg,var(--hot),var(--mag));
    font-family:'Caveat',cursive;font-size:24px;font-weight:700;color:#fff;
    box-shadow:0 5px 16px rgba(244,114,182,.35);
  }
  .mem-back{
    background:rgba(35,5,22,.9);border:2px solid rgba(249,168,201,.25);font-size:34px;
    transform:rotateY(180deg);box-shadow:0 5px 16px rgba(244,114,182,.2);
  }
  .mem-card.matched .mem-inner{animation:popIn .42s ease}
  .mem-card.matched .mem-front{background:linear-gradient(135deg,#f9a8c9,#fce7f3)}
  .mem-card.wrong .mem-inner{animation:wrongShake .38s ease}
  .mem-hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;flex-wrap:wrap;gap:8px}
  .mem-stat{
    font-family:'Caveat',cursive;font-size:17px;color:var(--hot);
    background:rgba(244,114,182,.08);border-radius:50px;padding:4px 12px;
  }
  .mem-rst{
    background:linear-gradient(135deg,var(--hot),var(--mag));
    border:none;border-radius:50px;padding:7px 18px;
    font-family:'Caveat',cursive;font-size:14px;color:#fff;cursor:pointer;
    box-shadow:0 3px 10px rgba(244,114,182,.3);transition:all .2s;
  }
  .mem-rst:active{transform:scale(.93)}
  .mem-win{text-align:center;padding:22px 0;animation:bounceIn .5s ease}

  /* ── CATCH GAME ── */
  .catch-wrap{
    position:relative;width:100%;height:290px;
    background:linear-gradient(160deg,rgba(28,5,18,.95),rgba(45,8,32,.95));
    border-radius:18px;overflow:hidden;touch-action:none;
    border:1.5px solid rgba(249,168,201,.18);cursor:none;
    box-shadow:inset 0 2px 30px rgba(244,114,182,.07),0 8px 30px rgba(0,0,0,.5);
  }
  .catch-basket{position:absolute;bottom:10px;font-size:38px;transform:translateX(-50%);user-select:none;filter:drop-shadow(0 3px 10px rgba(244,114,182,.4))}
  .catch-heart{position:absolute;font-size:26px;user-select:none;pointer-events:none;filter:drop-shadow(0 2px 8px rgba(244,114,182,.45))}
  .catch-score{
    position:absolute;top:11px;left:13px;
    font-family:'Caveat',cursive;font-size:18px;color:var(--rose);
    background:rgba(14,2,16,.82);backdrop-filter:blur(10px);
    padding:4px 12px;border-radius:50px;
    border:1px solid rgba(249,168,201,.2);
    box-shadow:0 2px 10px rgba(244,114,182,.18);
  }
  .catch-miss{
    position:absolute;top:11px;right:13px;
    font-family:'Caveat',cursive;font-size:18px;color:#ff6090;
    background:rgba(14,2,16,.82);backdrop-filter:blur(10px);
    padding:4px 12px;border-radius:50px;
    border:1px solid rgba(255,80,100,.18);
    box-shadow:0 2px 10px rgba(255,80,100,.18);
  }
  .catch-over{
    position:absolute;inset:0;display:flex;flex-direction:column;
    align-items:center;justify-content:center;gap:13px;
    background:rgba(12,2,14,.9);backdrop-filter:blur(14px);
  }
  .catch-over h3{font-family:'Playfair Display',serif;font-size:21px;font-style:italic;color:rgba(252,231,243,.92)}

  /* ── SONG QUIZ ── */
  .song-card{
    background:linear-gradient(135deg,#100810 0%,#2a1030 100%);
    border-radius:18px;padding:22px;position:relative;overflow:hidden;
    box-shadow:0 10px 40px rgba(30,6,18,.4),inset 0 1px 0 rgba(255,255,255,.05);
  }
  .song-bars{display:flex;gap:3px;align-items:flex-end;height:26px;margin-bottom:14px;position:relative;z-index:1}
  .s-bar{width:5px;border-radius:3px;background:linear-gradient(to top,var(--hot),var(--rose));animation:musicB 1.1s ease-in-out infinite}
  .song-q{font-family:'Playfair Display',serif;font-size:15px;font-style:italic;color:#fff;margin-bottom:15px;position:relative;z-index:1;line-height:1.55}
  .song-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:relative;z-index:1}
  .song-opt{
    background:rgba(255,255,255,.09);
    border:1.5px solid rgba(252,231,243,.18);
    border-radius:12px;padding:10px 8px;
    font-family:'Caveat',cursive;font-size:14px;color:#fff;
    cursor:pointer;transition:all .22s;text-align:center;
  }
  .song-opt:active{transform:scale(.94)}
  .song-opt:hover{background:rgba(244,114,182,.18);border-color:rgba(249,168,201,.4)}
  .song-opt.correct{background:rgba(80,200,100,.25);border-color:rgba(80,200,100,.55)}
  .song-opt.wrong{background:rgba(255,80,80,.25);border-color:rgba(255,80,80,.55);animation:wrongShake .38s ease}
  .song-res{font-family:'Caveat',cursive;font-size:16px;color:var(--soft);margin-top:11px;text-align:center;position:relative;z-index:1}
  .song-prog{font-family:'Caveat',cursive;font-size:12px;color:rgba(252,231,243,.7);text-align:center;margin-bottom:9px;position:relative;z-index:1}

  /* confetti */
  .confetti-piece{position:fixed;pointer-events:none;z-index:999;border-radius:50%;animation:confettiFall linear forwards}
`;

/* ═══════════════════════════════════
   SHARED UTILS
═══════════════════════════════════ */
function Petals(){
  return <div className="petals">{Array.from({length:14}).map((_,i)=>(
    <div key={i} className="petal" style={{left:`${(i*7.3+2)%97}%`,animationDuration:`${9+(i%5)*2.4}s`,animationDelay:`${i*1.1}s`,fontSize:`${10+(i%4)*5}px`}}>
      {["🌸","🌷","✿","❀","🌺","💮"][i%6]}
    </div>
  ))}</div>;
}

function Confetti(){
  useEffect(()=>{
    const pieces=[]; const colors=["#f472b6","#f9a8c9","#fce7f3","#ec4899","#fdf2f8","#f9a8c9"];
    for(let i=0;i<60;i++){
      const el=document.createElement("div"); el.className="confetti-piece";
      el.style.cssText=`left:${Math.random()*100}vw;top:-20px;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()}s`;
      document.body.appendChild(el); pieces.push(el); setTimeout(()=>el.remove(),4000);
    }
    return()=>pieces.forEach(p=>p.remove());
  },[]);return null;
}

/* ═══════════════════════════════════
   AMBIENT LAYER COMPONENTS
═══════════════════════════════════ */

/* Twinkling star canvas */
function StarCanvas(){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current; if(!canvas)return;
    const ctx=canvas.getContext("2d");
    let raf;
    const stars=Array.from({length:80},()=>({
      x:Math.random()*window.innerWidth,
      y:Math.random()*window.innerHeight,
      r:Math.random()*1.4+0.3,
      a:Math.random(),
      speed:0.004+Math.random()*0.008,
      phase:Math.random()*Math.PI*2
    }));
    const resize=()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight};
    resize(); window.addEventListener("resize",resize);
    let t=0;
    const draw=()=>{
      ctx.clearRect(0,0,canvas.width,canvas.height);
      t+=0.016;
      stars.forEach(s=>{
        const a=(Math.sin(t*s.speed*60+s.phase)+1)/2;
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(252,231,243,${0.15+a*0.65})`;
        ctx.fill();
        // occasional sparkle cross
        if(a>0.85){
          ctx.strokeStyle=`rgba(249,168,201,${(a-0.85)*4})`;
          ctx.lineWidth=0.6;
          ctx.beginPath();ctx.moveTo(s.x-s.r*3,s.y);ctx.lineTo(s.x+s.r*3,s.y);ctx.stroke();
          ctx.beginPath();ctx.moveTo(s.x,s.y-s.r*3);ctx.lineTo(s.x,s.y+s.r*3);ctx.stroke();
        }
      });
      raf=requestAnimationFrame(draw);
    };
    draw();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize)};
  },[]);
  return <canvas ref={ref} className="star-canvas"/>;
}

/* Aurora bands */
function Aurora(){
  return(
    <div className="aurora">
      <div className="aurora-band"/>
      <div className="aurora-band"/>
      <div className="aurora-band"/>
    </div>
  );
}

/* Morphing blobs */
function Blobs(){
  return(
    <div className="blobs">
      <div className="blob"/>
      <div className="blob"/>
      <div className="blob"/>
    </div>
  );
}

/* Custom heart cursor + tap ripple */
function CustomCursor(){
  const heartRef=useRef(null);
  const ringRef=useRef(null);
  const posRef=useRef({x:-100,y:-100});
  const ringPos=useRef({x:-100,y:-100});

  useEffect(()=>{
    let raf;
    const move=(e)=>{
      const x=e.clientX??e.touches?.[0]?.clientX;
      const y=e.clientY??e.touches?.[0]?.clientY;
      if(x===undefined)return;
      posRef.current={x,y};
      if(heartRef.current){heartRef.current.style.left=x+"px";heartRef.current.style.top=y+"px";}
    };
    const lerp=(a,b,t)=>a+(b-a)*t;
    const tick=()=>{
      ringPos.current.x=lerp(ringPos.current.x,posRef.current.x,0.14);
      ringPos.current.y=lerp(ringPos.current.y,posRef.current.y,0.14);
      if(ringRef.current){
        ringRef.current.style.left=ringPos.current.x+"px";
        ringRef.current.style.top=ringPos.current.y+"px";
      }
      raf=requestAnimationFrame(tick);
    };
    const tap=(e)=>{
      const x=e.clientX??e.touches?.[0]?.clientX;
      const y=e.clientY??e.touches?.[0]?.clientY;
      if(x===undefined)return;
      const el=document.createElement("div");
      el.className="tap-ripple";
      el.style.cssText=`left:${x}px;top:${y}px`;
      document.body.appendChild(el);
      setTimeout(()=>el.remove(),700);
    };
    window.addEventListener("mousemove",move,{passive:true});
    window.addEventListener("touchmove",move,{passive:true});
    window.addEventListener("click",tap);
    window.addEventListener("touchstart",tap,{passive:true});
    tick();
    return()=>{
      window.removeEventListener("mousemove",move);
      window.removeEventListener("touchmove",move);
      window.removeEventListener("click",tap);
      window.removeEventListener("touchstart",tap);
      cancelAnimationFrame(raf);
    };
  },[]);
  return(
    <>
      <div ref={heartRef} className="cursor-heart">💗</div>
      <div ref={ringRef} className="cursor-ring"/>
    </>
  );
}

/* Ambient floating orbs */
function GlowOrbs(){
  const orbs=[
    {w:360,h:300,top:"0%",left:"-15%",dur:"18s",del:"0s",c:"rgba(244,114,182,.2)"},
    {w:280,h:280,top:"55%",right:"-12%",dur:"22s",del:"5s",c:"rgba(236,72,153,.16)"},
    {w:200,h:220,top:"28%",left:"58%",dur:"14s",del:"9s",c:"rgba(249,168,201,.11)"},
    {w:220,h:180,top:"78%",left:"8%",dur:"25s",del:"3s",c:"rgba(192,80,160,.14)"},
  ];
  return(
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
      {orbs.map((o,i)=>(
        <div key={i} style={{
          position:"absolute",width:o.w,height:o.h,top:o.top,left:o.left,right:o.right,
          borderRadius:"50%",
          background:`radial-gradient(circle,${o.c} 0%,transparent 70%)`,
          filter:"blur(70px)",
          animation:`orb ${o.dur} ease-in-out infinite`,
          animationDelay:o.del,
        }}/>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════
   INTERACTIVE WIDGETS
═══════════════════════════════════ */
function TapHearts(){
  const [count,setCount]=useState(0); const [floaters,setFloaters]=useState([]); const ref=useRef(null);
  const tap=(e)=>{
    e.preventDefault(); setCount(c=>c+1);
    const rect=ref.current?.getBoundingClientRect(); if(!rect)return;
    const x=(e.touches?.[0]?.clientX??e.clientX)-rect.left;
    const id=Date.now()+Math.random();
    setFloaters(f=>[...f,{id,x,e:["💕","🌸","💗","🌷"][Math.floor(Math.random()*4)]}]);
    setTimeout(()=>setFloaters(f=>f.filter(h=>h.id!==id)),1300);
  };
  const msgs=["tap the heart!","keep going 💕","i love you THIS much 🌸","you literally cannot stop 😭","more and more and more","INFINITE LOVE ∞ 💕"];
  const mi=count===0?0:count<5?1:count<15?2:count<30?3:count<50?4:5;
  return(
    <div className="tap-wrap bk-widget" ref={ref}>
      <p className="tap-ttl">how much do I love you? tap to find out</p>
      <button className="tap-btn" onClick={tap} onTouchStart={tap}>💕</button>
      <p className="tap-cnt">{count>0?`${count} — ${msgs[mi]}`:msgs[0]}</p>
      {floaters.map(h=><span key={h.id} className="float-h" style={{left:h.x-10,bottom:40}}>{h.e}</span>)}
    </div>
  );
}

function LoveMeter(){
  const [pct,setPct]=useState(0);
  useEffect(()=>{const t=setTimeout(()=>setPct(100),400);return()=>clearTimeout(t);},[]);
  return(
    <div className="l-meter bk-widget">
      <p className="l-meter-ttl">my love for you</p>
      <div className="l-meter-bg"><div className="l-meter-fill" style={{width:`${pct}%`}}/></div>
      <p className="l-meter-lbl">{pct===100?"100% always 🌸":"measuring..."}</p>
    </div>
  );
}

const WISHES=["I wish I could be there with you right now 🌸","I wish I could kiss your forehead and tell you everything's okay 💕","I wish you knew exactly how much you mean to me 🌷","I wish I could hold your hand right now ✨","I wish you could see yourself the way I see you 💗","I wish we were in the same place so I could hug you 🌸","I wish I could take all your bad days away 💕","I wish you always remembered how loved you are 🌺"];
function WishStar(){
  const [wish,setWish]=useState(null);
  const sPos=Array.from({length:10},(_,i)=>({left:`${(i*9+5)%88}%`,top:`${(i*8+5)%75}%`,delay:`${i*.4}s`}));
  return(
    <div className="wish-wrap bk-widget">
      {sPos.map((s,i)=><span key={i} className="wish-s" style={{left:s.left,top:s.top,animationDelay:s.delay}}>✦</span>)}
      <p className="wish-ttl">make a wish 🌙</p>
      <p className="wish-sub">tap the star</p>
      <button className="wish-btn" onClick={()=>setWish(WISHES[Math.floor(Math.random()*WISHES.length)])}>✦</button>
      {wish&&<p className="wish-result">{wish}</p>}
    </div>
  );
}

function PageHearts(){
  const H=[{top:"8%",left:"6%",d:"0s"},{top:"22%",right:"4%",d:"1.2s"},{top:"45%",left:"2%",d:"2.1s"},{top:"65%",right:"7%",d:.8},{top:"80%",left:"12%",d:"1.6s"},{top:"35%",left:"55%",d:"3s"},{top:"90%",right:"15%",d:"2.4s"}];
  return(
    <div className="bk-page-hearts">
      {H.map((h,i)=><span key={i} className="bk-page-h" style={{top:h.top,left:h.left,right:h.right,animationDelay:typeof h.d==="number"?`${h.d}s`:h.d}}>♡</span>)}
    </div>
  );
}

/* ═══════════════════════════════════
   BOOK VIEWER
═══════════════════════════════════ */
function BookViewer({chapLabel,title,deco,pages,onBack}){
  const [idx,setIdx]=useState(-1);
  const total=pages.length;
  const prev=()=>{if(idx>-1)setIdx(i=>i-1);};
  const next=()=>{if(idx<total-1)setIdx(i=>i+1);};
  const linePositions=Array.from({length:20},(_,i)=>54+i*22);
  const bgStars=Array.from({length:18},(_,i)=>({left:`${(i*13+5)%92}%`,top:`${(i*11+3)%88}%`,size:1+Math.random()*2,delay:`${i*.35}s`}));
  const coverHearts=[{top:"10%",left:"8%",d:"0s"},{top:"20%",right:"6%",d:"1s"},{top:"45%",left:"4%",d:"2.2s"},{top:"60%",right:"10%",d:.5},{top:"75%",left:"18%",d:"1.8s"},{top:"35%",right:"20%",d:"3.1s"},{top:"85%",right:"5%",d:"2.6s"}];
  const current=idx>=0&&idx<total?pages[idx]:null;
  const isEnding=idx===total-1&&current?.ending;

  return(
    <div className="book-scene">
      <div className="book-bg-stars">
        {bgStars.map((s,i)=><div key={i} className="book-bg-star" style={{left:s.left,top:s.top,width:s.size,height:s.size,animationDelay:s.delay}}/>)}
      </div>
      <div className="book-topbar">
        <button className="book-back" onClick={onBack}>← back</button>
        <span className="book-chap">{chapLabel}</span>
        <span className="book-pg-ind">{idx===-1?"cover":`${idx+1} / ${total}`}</span>
      </div>
      <div className="book-wrap">
        <div className="book">
          {idx===-1&&(
            <div className="bk-cover" onClick={next}>
              <div className="bk-cover-hearts">
                {coverHearts.map((h,i)=><span key={i} className="bk-cover-h" style={{top:h.top,left:h.left,right:h.right,animationDelay:typeof h.d==="number"?`${h.d}s`:h.d}}>♡</span>)}
              </div>
              <div className="bk-cover-deco">{deco}</div>
              <p className="bk-cover-eye">{chapLabel}</p>
              <h2 className="bk-cover-title" dangerouslySetInnerHTML={{__html:title}}/>
              <div className="bk-cover-open">
                <div className="bk-cover-line"/>
                <span>tap to open</span>
                <div className="bk-cover-line"/>
              </div>
            </div>
          )}
          {idx>=0&&!isEnding&&current&&(
            <div className="bk-page" key={idx}>
              <div className="bk-lines">{linePositions.map((t,i)=><div key={i} className="bk-line" style={{top:t}}/>)}</div>
              <PageHearts/>
              <div className="bk-page-inner">
                <p className="bk-page-chap">{chapLabel}</p>
                {current.title&&<h3 className="bk-page-title" dangerouslySetInnerHTML={{__html:current.title}}/>}
                <div className="bk-page-text">{current.content}</div>
              </div>
            </div>
          )}
          {isEnding&&(
            <div className="bk-ending" key="ending">
              {coverHearts.map((h,i)=><span key={i} className="bk-ending-h" style={{top:h.top,left:h.left,right:h.right,animationDelay:typeof h.d==="number"?`${h.d}s`:h.d}}>♡</span>)}
              <div className="bk-ending-heart">💕</div>
              <div className="bk-ending-name">Zaine</div>
              <p className="bk-ending-sub">always yours, always choosing you 🌸</p>
              <span className="bk-ending-hearts">🌸 💕 🌷</span>
            </div>
          )}
        </div>
      </div>
      {idx>-1&&(
        <div className="bk-nav">
          <button className={`bk-arrow${idx<=-1?" disabled":""}`} onClick={prev}>‹</button>
          <div className="bk-dots">
            {Array.from({length:total}).map((_,i)=>(
              <div key={i} className={`bk-dot${i===idx?" on":""}`} onClick={()=>setIdx(i)}/>
            ))}
          </div>
          <button className={`bk-arrow${idx>=total-1?" disabled":""}`} onClick={next}>›</button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CH2 WIDGET — SCRATCH CARD
───────────────────────────────────────────────────── */
const COMPLIMENTS=[
  "i've watched your edits more times than i'll admit 🌸",
  "the bracelet is so so precious. i love it.",
  "you love me in ways i didn't know i needed 💕",
  "you match my energy perfectly every single time",
  "you're so funny it actually gets me every time 😭",
  "your art is so good. i'm printing it. full stop.",
  "being with you feels completely natural 🌷",
  "luckiest boy ever to have you. genuinely.",
];
function ScratchCard(){
  const [revealed,setRevealed]=useState(new Set());
  const reveal=(i)=>setRevealed(s=>{const n=new Set(s);n.add(i);return n});
  const allDone=revealed.size===COMPLIMENTS.length;
  return(
    <div className="bk-widget">
      <p style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"var(--muted)",marginBottom:10,textAlign:"center"}}>tap each card to reveal 💕</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
        {COMPLIMENTS.map((c,i)=>(
          <div key={i} onClick={()=>reveal(i)} style={{
            minHeight:62,borderRadius:14,cursor:"pointer",position:"relative",overflow:"hidden",
            background:revealed.has(i)?"linear-gradient(135deg,rgba(244,114,182,.07),rgba(252,231,243,.12))":"linear-gradient(135deg,var(--hot),var(--mag))",
            border:"1.5px solid rgba(249,168,201,.2)",
            display:"flex",alignItems:"center",justifyContent:"center",padding:9,
            transition:"all .3s cubic-bezier(.34,1.56,.64,1)",
            boxShadow:revealed.has(i)?"0 2px 8px rgba(244,114,182,.06)":"0 4px 14px rgba(244,114,182,.32)",
            animation:revealed.has(i)?"popIn .4s ease both":"none",
          }}>
            {revealed.has(i)
              ?<p style={{fontFamily:"'Caveat',cursive",fontSize:11.5,color:"#2a1030",textAlign:"center",lineHeight:1.45}}>{c}</p>
              :<span style={{fontSize:22,opacity:.65}}>✦</span>
            }
          </div>
        ))}
      </div>
      {allDone&&<p style={{fontFamily:"'Caveat',cursive",fontSize:16,color:"var(--hot)",textAlign:"center",marginTop:12,animation:"bounceIn .5s ease"}}>every single one is true 🌸</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CH3 WIDGET — MAGIC MIRROR
───────────────────────────────────────────────────── */
const MIRROR_MSGS=[
  "the prettiest girl. every time without fail.",
  "those eyes?? genuinely i could stare forever",
  "your smile does something to me every single time",
  "SO beautiful. unreasonably so.",
  "i love every single part of you 🌷",
  "HAVE YOU SEEN YOURSELF?? because i have. wow.",
  "soft, pretty, perfect. that's just you.",
  "honestly gorgeous. i think about it constantly.",
];
function MirrorGlass(){
  const [msg,setMsg]=useState(null);
  const [key,setKey]=useState(0);
  const tap=()=>{setMsg(MIRROR_MSGS[Math.floor(Math.random()*MIRROR_MSGS.length)]);setKey(k=>k+1);};
  return(
    <div className="bk-widget">
      <p style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"var(--muted)",marginBottom:10,textAlign:"center"}}>tap the mirror — see what I see 🪞</p>
      <div onClick={tap} style={{
        width:"100%",height:116,borderRadius:18,cursor:"pointer",
        background:"linear-gradient(135deg,rgba(200,180,220,.18),rgba(255,255,255,.55))",
        border:"2px solid rgba(200,180,220,.32)",
        display:"flex",alignItems:"center",justifyContent:"center",
        position:"relative",overflow:"hidden",
        boxShadow:"inset 0 0 40px rgba(255,255,255,.15),0 6px 24px rgba(100,50,100,.1)",
        transition:"transform .2s",
      }}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(105deg,transparent 38%,rgba(255,255,255,.22) 50%,transparent 62%)",backgroundSize:"300% 100%",animation:"shimmer 3.5s linear infinite",pointerEvents:"none"}}/>
        {msg
          ?<p key={key} style={{fontFamily:"'Playfair Display',serif",fontSize:15.5,fontStyle:"italic",color:"#2a1030",textAlign:"center",padding:"0 22px",animation:"fadeIn .42s ease both",position:"relative",zIndex:1,lineHeight:1.55}}>{msg}</p>
          :<span style={{fontSize:42,opacity:.28}}>🪞</span>
        }
      </div>
      {msg&&<p style={{fontFamily:"'Caveat',cursive",fontSize:13.5,color:"var(--rose)",textAlign:"center",marginTop:9}}>tap again for another 🌷</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CH4 WIDGET — TAP STICKERS
───────────────────────────────────────────────────── */
function TapStickers(){
  const [tapped,setTapped]=useState(new Set());
  const things=["art 🎨","dancing 💃","singing 🎵","editing ✂️","musicals 🎭","acting 🌟","making gifts 🎀","being caring 💕","your humor 😂","everything ✨"];
  const tap=(t)=>setTapped(s=>{const n=new Set(s);n.has(t)?n.delete(t):n.add(t);return n});
  return(
    <div className="bk-widget">
      <p style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"var(--muted)",marginBottom:8}}>tap what you love doing 💕</p>
      <div className="sticker-strip">{things.map((t,i)=><span key={i} className={`sticker${tapped.has(t)?" tapped":""}`} onClick={()=>tap(t)}>{t}</span>)}</div>
      {tapped.size===things.size&&<p style={{fontFamily:"'Caveat',cursive",fontSize:16,color:"var(--hot)",textAlign:"center",marginTop:11,animation:"bounceIn .5s ease"}}>you do it ALL!! that's so you 🌸</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CH5 WIDGET — DECORATE OUR HOME
───────────────────────────────────────────────────── */
function BuildHome(){
  const furniture=["🛋️","🪴","🕯️","📺","☕","🛏️","🪟","🎨","📚","🐱","🌸","🍰"];
  const [placed,setPlaced]=useState([]);
  const [dragging,setDragging]=useState(null);
  const roomRef=useRef(null);
  const drop=(e)=>{
    if(dragging===null)return;
    e.preventDefault();
    const r=roomRef.current?.getBoundingClientRect();if(!r)return;
    const cx=(e.touches?.[0]?.clientX??e.clientX);
    const cy=(e.touches?.[0]?.clientY??e.clientY);
    const x=((cx-r.left)/r.width)*100;
    const y=((cy-r.top)/r.height)*100;
    if(x<2||x>98||y<2||y>96){setDragging(null);return;}
    setPlaced(p=>[...p,{id:Date.now(),emoji:furniture[dragging],x:Math.max(5,Math.min(92,x)),y:Math.max(5,Math.min(88,y))}]);
    setDragging(null);
  };
  return(
    <div className="bk-widget">
      <p style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"var(--muted)",marginBottom:8,textAlign:"center"}}>drag furniture into our home 🏠</p>
      <div ref={roomRef} onMouseUp={drop} onTouchEnd={drop} style={{
        width:"100%",height:165,borderRadius:16,
        border:"2px dashed rgba(249,168,201,.28)",
        background:"linear-gradient(to bottom,rgba(28,5,20,.9) 0%,rgba(40,8,28,.9) 100%)",
        position:"relative",overflow:"hidden",marginBottom:11,
        cursor:dragging!==null?"copy":"default",
        boxShadow:"inset 0 2px 12px rgba(244,114,182,.05)",
      }}>
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:28,background:"rgba(244,114,182,.06)",borderTop:"1px solid rgba(249,168,201,.1)"}}/>
        {placed.map(p=>(
          <span key={p.id} style={{position:"absolute",left:`${p.x}%`,top:`${p.y}%`,transform:"translate(-50%,-50%)",fontSize:22,animation:"popIn .3s ease both",cursor:"default",userSelect:"none"}}>{p.emoji}</span>
        ))}
        {placed.length===0&&<p style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Caveat',cursive",fontSize:14,color:"rgba(249,168,201,.32)",pointerEvents:"none"}}>your room is waiting 🏠</p>}
        {placed.length>=6&&<p style={{position:"absolute",bottom:5,right:10,fontFamily:"'Caveat',cursive",fontSize:12,color:"var(--hot)",animation:"fadeIn .4s ease both"}}>so cozy 🥺</p>}
      </div>
      <div style={{display:"flex",gap:7,flexWrap:"wrap",justifyContent:"center",alignItems:"center"}}>
        {furniture.map((f,i)=>(
          <div key={i} onMouseDown={()=>setDragging(i)} onTouchStart={()=>setDragging(i)} style={{
            width:38,height:38,borderRadius:11,
            background:dragging===i?"linear-gradient(135deg,var(--hot),var(--mag))":"rgba(244,114,182,.07)",
            border:`1.5px solid ${dragging===i?"transparent":"rgba(249,168,201,.18)"}`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,
            cursor:"grab",transition:"all .18s cubic-bezier(.34,1.56,.64,1)",
            transform:dragging===i?"scale(1.22)":"scale(1)",
            boxShadow:dragging===i?"0 5px 16px rgba(244,114,182,.4)":"0 1px 4px rgba(244,114,182,.06)",
            userSelect:"none",
          }}>{f}</div>
        ))}
        {placed.length>0&&<button onClick={()=>setPlaced([])} style={{background:"none",border:"1px solid rgba(249,168,201,.22)",borderRadius:50,padding:"4px 13px",fontFamily:"'Caveat',cursive",fontSize:12,color:"var(--muted)",cursor:"pointer",marginLeft:4,transition:"all .2s"}}>clear</button>}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CH6 WIDGET — LOCK & KEY
───────────────────────────────────────────────────── */
function PromiseUnlock(){
  const promises=[
    {icon:"🌸",t:"always try my best for you and for us"},
    {icon:"👂",t:"listen when you're upset and never dismiss your feelings"},
    {icon:"⭐",t:"support your dreams — no matter how big"},
    {icon:"🕊️",t:"be patient with you, just as you've been with me"},
    {icon:"💕",t:"show love, not just say it — every day"},
    {icon:"🏠",t:"be your safe place, someone you can say anything to"},
    {icon:"🌟",t:"always care, even when things get hard"},
    {icon:"💗",t:"you mean more to me than you probably even realise"},
  ];
  const [unlocked,setUnlocked]=useState(new Set());
  const unlock=(i)=>setUnlocked(s=>{const n=new Set(s);n.add(i);return n});
  const allDone=unlocked.size===promises.length;
  return(
    <div className="bk-widget">
      <p style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"var(--muted)",marginBottom:10,textAlign:"center"}}>tap each lock to open my promise 🔐</p>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {promises.map((p,i)=>(
          <div key={i} onClick={()=>unlock(i)} style={{
            display:"flex",alignItems:"center",gap:11,padding:"11px 16px",borderRadius:14,cursor:"pointer",
            background:unlocked.has(i)?"linear-gradient(135deg,rgba(244,114,182,.08),rgba(252,231,243,.13))":"rgba(255,255,255,.55)",
            border:`1.5px solid ${unlocked.has(i)?"rgba(244,114,182,.3)":"rgba(249,168,201,.14)"}`,
            transition:"all .3s cubic-bezier(.22,1,.36,1)",
            boxShadow:unlocked.has(i)?"0 3px 12px rgba(244,114,182,.1)":"0 1px 4px rgba(0,0,0,.04)",
          }}>
            <span style={{fontSize:17,flexShrink:0,transition:"all .35s cubic-bezier(.34,1.56,.64,1)",transform:unlocked.has(i)?"scale(1.15)":"scale(1)"}}>{unlocked.has(i)?p.icon:"🔒"}</span>
            <p style={{fontFamily:"'Lora',serif",fontSize:13.5,lineHeight:1.55,flex:1,transition:"color .3s",color:unlocked.has(i)?"#1a0820":"rgba(42,16,32,.28)"}}>
              {unlocked.has(i)?`I promise to ${p.t}.`:"tap to unlock"}
            </p>
            {unlocked.has(i)&&<span style={{fontSize:13,color:"var(--hot)",animation:"popIn .35s ease both"}}>💕</span>}
          </div>
        ))}
      </div>
      {allDone&&<p style={{fontFamily:"'Caveat',cursive",fontSize:16,color:"var(--hot)",textAlign:"center",marginTop:14,animation:"bounceIn .5s ease"}}>every single one. i mean them all 🌸</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CH7 WIDGET — CHOOSE AGAIN
───────────────────────────────────────────────────── */
function ChooseAgain(){
  const [count,setCount]=useState(0);
  const [burst,setBurst]=useState(false);
  const msgs=["again. obviously.","still you. every time.","you. forever.","always lilac.","no one else. just you.","choosing you again 🌸","and again 💕","1000 times over.","you you you 💗","always. no question."];
  const press=()=>{setBurst(true);setTimeout(()=>setBurst(false),500);setCount(c=>c+1);};
  return(
    <div className="bk-widget" style={{textAlign:"center",padding:"6px 0 10px"}}>
      <p style={{fontFamily:"'Caveat',cursive",fontSize:13,color:"var(--muted)",marginBottom:16}}>if I had to choose again...</p>
      <button onClick={press} style={{
        background:"linear-gradient(135deg,var(--hot),var(--mag))",border:"none",borderRadius:50,
        padding:"15px 34px",fontFamily:"'Playfair Display',serif",fontSize:17,fontStyle:"italic",
        color:"#fff",cursor:"pointer",transition:"all .22s cubic-bezier(.34,1.56,.64,1)",
        boxShadow:burst?"0 0 0 14px rgba(244,114,182,.1),0 6px 24px rgba(244,114,182,.45)":"0 6px 24px rgba(244,114,182,.38)",
        transform:burst?"scale(.91)":"scale(1)",
      }}>I'd choose you</button>
      {count>0&&<p style={{fontFamily:"'Caveat',cursive",fontSize:18,color:"var(--hot)",marginTop:15,animation:"fadeUp .38s ease both"}}>{msgs[(count-1)%msgs.length]}</p>}
      {count>=5&&<p style={{fontFamily:"'Lora',serif",fontSize:13.5,fontStyle:"italic",color:"var(--muted)",marginTop:7}}>{count}× now — and i'd go {count+1}</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   BOOK CHAPTERS
───────────────────────────────────────────────────── */
function OurStoryBook({onBack}){
  const pages=[
    {title:"How We <em>Found</em> Each Other",content:<>
      <p>Our story honestly means so much to me. I loved you for SUCH a long time and when I think about everything that happened it acc feels unreal how we somehow found our way back to each other.</p>
      <p>We met in the summer and I swear I still remember it like it happened yesterday. I named you Lilac because it just felt perfect for you yk? Soft and pretty!!</p>
      <div className="bk-pq"><p>"u used to call me lilac"</p><span>— the message that stopped my heart</span></div>
    </>},
    {title:"A 1 in 10,000,000,000 Chance",content:<>
      <p>Back then I loved you so much but things ended and I never really got to say everything I wanted to say. I was jealous of your ex, but I knew I couldn't stay around like that so I stepped away.</p>
      <p>But regardless somehow, out of NOWHERE, you came back into my life again. When you said "u used to call me lilac" my heart genuinely stopped for a second.</p>
      <p>I remember suddenly typing in all caps because I was so happy. After an entire year, somehow we found each other again. It really makes me feel like we were meant to cross paths again.</p>
      <TapHearts/>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter One" title="Our <em>Story</em>" deco="🌸" pages={pages} onBack={onBack}/>;
}

function YouBook({onBack}){
  const pages=[
    {title:"The Way You <em>Love</em>",content:<>
      <p>youre the sweetest girl i met, genuinely. You genuinly do show the other person that you love them. Its not like you just say "i love youu" over and over but you genuinely do show it.</p>
      <p>You make edits for me that i watch constantly over and over. I have them saved on my phone and just check them. You make little physical gifts too like recently you made the little bracelet and i loved it SO much.</p>
      <div className="bk-pq"><p>"making u happy"</p><span>— you pinned this. i think about it constantly.</span></div>
    </>},
    {title:"Just <em>You</em>",content:<>
      <p>I LOVEDDD the art GOSH you made it SO good. I love it so much that ill probably print it out. You also make little paragraphs, you make videos and post about me and just LOVE me.</p>
      <p>You know how to make me so happy and im just the luckiest boy ever to just have you with me. You always match my energy and have such similar humor as me — i adore it. You give me the most butterflies.</p>
      <ScratchCard/>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter Two" title="<em>You</em>" deco="💕" pages={pages} onBack={onBack}/>;
}

function LooksBook({onBack}){
  const pages=[
    {title:"Your <em>Eyes</em>, Your Lips, Your Everything",content:<>
      <p>GOSH i can go onnn and onnn about this. You are SO SO beautiful. Like i dont think words are enough like you just make me wanna grab you and kiss you everywhere.</p>
      <p>You have SUCH pretty eyes. I love love your fluttery lashes with your gorgeous blue eyes. I love your kissable lips theyre always so pretty and i just wanna be the boy to kiss them and even have you take my first kiss.</p>
      <p>I absolutely love your nose its such a small thing but i really do adore it. I just wanna kiss it when we're all snuggled up.</p>
    </>},
    {title:"HAVE YOU <em>SEEN</em> YOURSELF?",content:<>
      <p>And then your GORGEOUS hair. Your hair is so so so fucking beautiful like its so long and pretty and i love it.</p>
      <p>You have SUCH a hot figure. You really do because i mean.. HAVE YOU SEEN YOURSELF? I LOVE YOUR TUMMY SO MUCH. YOUR THIGHS AND AHEM.. OTHER THINGS TOO 👅👅 I LOVE IT.</p>
      <p>Your figure is so beautiful. I really love your body and I just love it so much to where i wanna grab you by your waist and hold you down with me forever.</p>
      <MirrorGlass/>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter Three" title="You're <em>Beautiful</em>" deco="🌷" pages={pages} onBack={onBack}/>;
}

function AdmireBook({onBack}){
  const pages=[
    {title:"What I <em>Admire</em> About You",content:<>
      <p>Some things i admire about you first is just how you want to go into everything. You have so many talents and i think thats because you really do wanna try everything and dont have the fear.</p>
      <p>Whether its art, dancing and singing, editing, doing musicals, and probably a whole lot more. You always see things in a good way too.</p>
      <TapStickers/>
    </>},
    {title:"You Inspire <em>Me</em>",content:<>
      <p>When i was troubled with things you just said youre gonna take care of ICE which made me laugh but it was adorable. I loved it.</p>
      <p>Youve taught me a lot that maybe i should get out my comfort zone and try things myself too. Theres lots of things i wanna try and with you maybe i can.</p>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter Four" title="What I <em>Admire</em>" deco="✨" pages={pages} onBack={onBack}/>;
}

function DreamsBook({onBack}){
  const pages=[
    {title:"My <em>Dreams</em> With You",content:<>
      <p>Some of my dreams with you include a lot of things. But if i were to put the main things, i want to marry you, be your husband, and even be the father of your kids. I know you really want to be a mother with summer, autumn, winter, etc and i wish to be that father.</p>
      <p>I want to make a comfy living place for us. Id love to just wake up next to you everyday and start our mornings slow. Maybe making breakfast together even if we mess it up or burn something lol.</p>
    </>},
    {title:"Everything I <em>Picture</em>",content:<>
      <p>I wanna sit with you late at night watching random movies or shows while we're both half asleep. I wanna go on little dates with you too, even simple ones.</p>
      <p>I want to experience things with you for the first time and make memories that we look back at years later and laugh about. I imagine us decorating our place together, arguing over where stuff goes and then laughing about it.</p>
      <BuildHome/>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter Five" title="My Dreams <em>With You</em>" deco="🌙" pages={pages} onBack={onBack}/>;
}

function PromiseBook({onBack}){
  const pages=[
    {title:"My <em>Promise</em> to You",content:<>
      <p>I know it's easy to say things but I want you to feel these, not just read them. These aren't just words lilac. Every single one is something I mean from the bottom of my heart.</p>
      <p>I want to be the person who actually shows up for you — not just when it's easy but when it matters most.</p>
      <PromiseUnlock/>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter Six" title="My <em>Promise</em>" deco="🤝" pages={pages} onBack={onBack}/>;
}

function WhyYouBook({onBack}){
  const pages=[
    {title:"Why I'll Always <em>Choose You</em>",content:<>
      <p>Its because youre you. Theres no one else like you in the world and thats what makes you so special to me. The way you care about people, the way you make me laugh, the way you put effort into everything you do.</p>
      <p>You make my days brighter without even trying LIKE UGH I JUST LOVE BEING WITH YOU.</p>
      <div className="bk-pq"><p>"i just love being with you"</p><span>— honestly, always</span></div>
    </>},
    {title:"Always. No <em>Question</em>.",content:<>
      <p>Out of everyone i couldve met, somehow life brought me back to you again and i think thats really special.</p>
      <p>So if theres one thing i want you to remember when you read all of this, its that im really grateful for you. And if life keeps letting me choose, ill keep choosing you every single time.</p>
      <ChooseAgain/>
    </>},
    {ending:true},
  ];
  return <BookViewer chapLabel="Chapter Seven" title="Why I'll Always <em>Choose You</em>" deco="💗" pages={pages} onBack={onBack}/>;
}

/* ─────────────────────────────────────────────────────
   FEEL PAGE
───────────────────────────────────────────────────── */
const FEELS=[{icon:"💙",label:"If you feel sad",text:"If youre feeling sad right now lilac, i wish i could just pull you into a hug and not let go for a while. You dont deserve to sit there hurting by yourself my love. Please come talk to me or call me, even if its just to sit there quietly together."},{icon:"🤒",label:"If you feel sick",text:"If youre sick right now my poor lilac please take care of yourself for me. Get comfy, drink some water, and just rest that pretty head of yours. And if you want company while youre laying there feeling miserable you can always call me okay?"},{icon:"😤",label:"If you feel angry",text:"If youre angry right now my girl its okay, everyone gets like that sometimes. Just breathe a little and dont let whatever happened ruin your whole day. And if you wanna rant about it ill listen to every single word lilac."},{icon:"🌟",label:"If you feel happy",text:"If youre happy right now lilac then that makes me so happy too. I love knowing youre smiling somewhere and enjoying your day. You deserve those happy moments my pretty girl."},{icon:"😰",label:"If youre stressed",text:"If youre stressed right now my love please dont forget to slow down for a second. You dont have to carry everything at once lilac. Im here with you and well figure things out together."},{icon:"🌙",label:"If you cant sleep",text:"If you cant sleep right now lilac i hope youre at least all warm and comfy in bed. Try to relax that busy brain of yours for a little bit. And if youre just laying there thinking too much you can always text me my girl."},{icon:"💭",label:"If you miss me",text:"If youre missing me right now lilac just know i probably miss you too. Even when im doing other things youre still on my mind a lot. Come talk to me my love, id always rather hear from you."},{icon:"🌀",label:"If youre overthinking",text:"If youre overthinking right now my sweet lilac please dont let your brain be mean to you. I know you think about things deeply but sometimes its okay to just breathe and let things be. Youre safe with me my love!!!"},{icon:"🥺",label:"If youre crying",text:"If youre crying right now lilac i wish i could wipe those tears away myself. Seeing you hurt would break my heart my pretty girl. Please dont hide it from me please please come talk to your zaine about this okay?"},{icon:"🤗",label:"If youre lonely",text:"If youre feeling lonely lilac i hate the idea of you sitting there by yourself. Even if were not in the same place youre never alone my love. You always have me okay? Just give me a little call!"},{icon:"😴",label:"If youre tired",text:"If youre tired lilac then please go rest that cute little head. You work hard and you deserve breaks too my love. Get comfy and sleep well for me okay?"},{icon:"😐",label:"If youre bored",text:"If youre bored right now lilac then you should probably text me. We can talk about random things or send dumb stuff to eachother like we always do. Even boring moments feel better with you my girl."},{icon:"😬",label:"If youre nervous",text:"If youre nervous about something lilac just remember youre stronger than you think. Ive seen how brave you can be even when youre scared. Youve got this my love."},{icon:"🎉",label:"If youre excited",text:"If youre excited about something lilac i hope youre smiling like crazy right now. I love hearing you talk about things that make you happy. Tell me everything later my pretty girl."},{icon:"🏆",label:"If youre proud",text:"If youre proud of yourself right now lilac then im proud of you too. You deserve to celebrate the things you accomplish my girl."},{icon:"💕",label:"Just checking again",text:"If youre randomly reading this again lilac then hi my love. Maybe you just missed me a little or maybe you just like rereading things. Either way im really glad youre here my pretty girl."}];
function FeelCard({icon,label,text,delay}){const [open,setOpen]=useState(false);return(<div className={`feel-card${open?" open":""}`} style={{animationDelay:`${delay}s`}}><button className="feel-hdr" onClick={()=>setOpen(o=>!o)}><div className="feel-iw">{icon}</div><span className="feel-lbl">{label}</span><span className={`feel-chev${open?" open":""}`}>▼</span></button>{open&&<div className="feel-body">{text}</div>}</div>);}
function FeelPage({onBack}){return(<div className="page"><div className="back-row"><button className="btn-back" onClick={onBack}>← back</button></div><div className="pg-hdr"><div className="pg-hdr-orb"/><span className="pg-eye">Chapter Eight</span><h2 className="pg-ttl">However You're <em>Feeling</em></h2></div><div className="feel-grid">{FEELS.map((f,i)=><FeelCard key={i} {...f} delay={i*.04}/>)}</div></div>);}

/* ─────────────────────────────────────────────────────
   REASONS PAGE
───────────────────────────────────────────────────── */
function ReasonsPage({onBack}){
  const [shown,setShown]=useState(0);const [showC,setShowC]=useState(false);
  const R=["youre genuinely the most beautiful person I've ever seen. every picture you send me and I just sit there like HOW did i pull you?!?!","the way you love me isn't js THERE. You make things, you post about me, you write things out, you show up. thats not something everyone does.","you were so patient with me when things were difficult. u didn't make me feel guilty for it. u just understood and meant it.","u match my energy sm. our humour, the way we talk, the chaos of it, it just fits and I love it.","u make me want to try things I'd normally be too in my head about. u just go for things and it kind of rubs off on me.","youre warm with people in a way that's just natural for you. u don't even think about it. its just who you are.","the fact that you came back and found me again. out of everything. I think about that a lot.","you make me GENUINLY happy. like actually happy. not just comfortable, HAPPY.","the EDITS. I've watched them more times than I'll admit. theyre saved. i check them.","you named the kids already and somehow I'm completely on board with all of it.","u give me butterflies and we've been talking for months now and it still hasn't stopped.","i love your voice. i love your laugh. I love the way you type. i love you.","you see the good in things. even when you're tired or stressed you still find a way to be light about it.","the bracelet. the art. the little things you make me. I keep everything.","You're you. thats the whole reason. theres no one else and there doesn't need to be."];
  const pct=Math.round((shown/R.length)*100);
  const unlock=()=>{const n=shown+1;setShown(n);if(n===R.length)setShowC(true);};
  return(<div className="page">{showC&&<Confetti/>}<div className="back-row"><button className="btn-back" onClick={onBack}>← back</button></div><div className="pg-hdr"><div className="pg-hdr-orb"/><span className="pg-eye">Chapter Nine</span><h2 className="pg-ttl">Why I <em>Love You</em></h2></div><div style={{padding:"26px 26px 0"}}>{shown>0&&<div className="r-prog"><div className="rp-bg"><div className="rp-fill" style={{width:`${pct}%`}}/></div><span className="rp-lbl">{shown}/{R.length} 💕</span></div>}{shown===0&&<p style={{fontFamily:"'Lora',serif",fontSize:15,fontStyle:"italic",color:"var(--muted)",marginBottom:8}}>Tap the heart to unlock them one at a time.</p>}{R.slice(0,shown).map((r,i)=>(<div className="reason" key={i}><span className="r-num">{i+1}</span><p className="r-txt">{r}</p></div>))}{shown<R.length?(<div className="unlock-wrap"><button className="unlock-btn" onClick={unlock}>💕</button><p className="unlock-hint">{shown===0?"tap to begin":`${R.length-shown} more to go`}</p></div>):(<div style={{textAlign:"center",padding:"30px 0 10px",animation:"bounceIn .5s ease"}}><p style={{fontFamily:"'Caveat',cursive",fontSize:23,color:"var(--hot)"}}>all {R.length}. still counting. 🌸</p></div>)}</div></div>);
}

/* ─────────────────────────────────────────────────────
   LETTER PAGE
───────────────────────────────────────────────────── */
function LetterPage({onBack}){
  return(<div className="page"><div className="back-row"><button className="btn-back" onClick={onBack}>← back</button></div><div className="pg-hdr"><div className="pg-hdr-orb"/><span className="pg-eye">For You</span><h2 className="pg-ttl">A <em>Letter</em></h2></div><div style={{padding:"30px 26px 0"}}><div className="letter-paper"><p className="letter-sal">My Lilac,</p><p className="letter-p">Ts might be a little cringe, but I wanted to make something for you that you could come back to whenever you wanted yk like when you're sad, when you're sick, when you just need something to read. I decided to make it a little site because I can make it look pretty and special for you, and honestly a huge block of text didn't feel right for something meant for you cuz duhhh I wanted it to feel like a little place you could visit whenever you needed to feel loved.</p><p className="letter-p">So UHH YEAA whenever life feels heavy or things don't feel okay u can come here and remember how much you mean to me. I really hope when you read this u feel even a little bit of the love i have for you.</p><p className="letter-p">And before you leave this little page i made for you, i just wanna say one more thing lilac. If you're ever having a bad day, feeling lonely, or just missing me a little, you can always come back here and read this again. I made all of this because you mean so much to me and i wanted you to have something that reminds you of that whenever you need it.</p><p className="letter-p">I know life wont always be perfect and there will be days where things feel heavy or confusing. But my sweet lilac, you wont ever have to face those things alone while im here. Ill always try my best to be someone you can lean on, laugh with, and feel safe with.</p><p className="letter-p">So whenever youre reading this, whether its tomorrow, next week, or even years from now, just remember one thing. Youre loved a lot more than you probably realize. And no matter what, youll always be my lilac.</p></div><div className="signoff"><span className="sf-from">from, always</span><div className="sf-name">Zaine</div><span className="sf-hearts">🌸 💕 🌷</span></div></div></div>);
}

/* ═══════════════════════════════════════════════════════
   GAMES
═══════════════════════════════════════════════════════ */

/* GAME 1 — Memory Match */
const MEM_PAIRS=["🌸","💕","🌷","💗","✨","🌺","🎀","💝"];
function shuffle(a){return[...a].sort(()=>Math.random()-.5)}
function MemoryGame(){
  const mk=()=>shuffle([...MEM_PAIRS,...MEM_PAIRS]).map((e,i)=>({id:i,emoji:e,flipped:false,matched:false,wrong:false}));
  const [cards,setCards]=useState(mk);const [sel,setSel]=useState([]);const [moves,setMoves]=useState(0);const [won,setWon]=useState(false);const [showC,setShowC]=useState(false);
  const locked=useRef(false);
  const reset=()=>{setCards(mk());setSel([]);setMoves(0);setWon(false);setShowC(false);locked.current=false};
  const tap=(card)=>{
    if(locked.current||card.flipped||card.matched)return;
    const next=cards.map(c=>c.id===card.id?{...c,flipped:true}:c);const ns=[...sel,card];
    setCards(next);setSel(ns);
    if(ns.length===2){
      setMoves(m=>m+1);locked.current=true;
      if(ns[0].emoji===ns[1].emoji){
        setTimeout(()=>{
          setCards(c=>c.map(x=>x.emoji===ns[0].emoji?{...x,matched:true,wrong:false}:x));
          setSel([]);locked.current=false;
          const left=next.filter(c=>!c.matched&&c.emoji!==ns[0].emoji).length;
          if(left===0){setWon(true);setShowC(true);}
        },500);
      }else{
        setCards(c=>c.map(x=>x.id===ns[0].id||x.id===ns[1].id?{...x,wrong:true}:x));
        setTimeout(()=>{setCards(c=>c.map(x=>x.id===ns[0].id||x.id===ns[1].id?{...x,flipped:false,wrong:false}:x));setSel([]);locked.current=false;},920);
      }
    }
  };
  const matched=cards.filter(c=>c.matched).length/2;
  return(<div>{showC&&<Confetti/>}<div className="mem-hdr"><span className="mem-stat">💕 {matched}/{MEM_PAIRS.length}</span><span className="mem-stat">🌸 {moves} moves</span><button className="mem-rst" onClick={reset}>restart</button></div>{won?(<div className="mem-win"><p style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontStyle:"italic",color:"var(--hot)"}}>you found them all!! 🌸</p><p style={{fontFamily:"'Lora',serif",fontSize:13.5,color:"var(--muted)",fontStyle:"italic",marginTop:7}}>in {moves} moves — just like how you always find me 💕</p><button className="game-btn" style={{marginTop:16}} onClick={reset}>play again</button></div>):(<div className="mem-grid">{cards.map(card=>(<div key={card.id} className={`mem-card${card.flipped||card.matched?" flipped":""}${card.matched?" matched":""}${card.wrong?" wrong":""}`} onClick={()=>tap(card)}><div className="mem-inner"><div className="mem-front">♡</div><div className="mem-back">{card.emoji}</div></div></div>))}</div>)}</div>);
}

/* GAME 2 — Catch Hearts */
function CatchHeartsGame(){
  const [phase,setPhase]=useState("idle");const [score,setScore]=useState(0);const [missed,setMissed]=useState(0);const [hearts,setHearts]=useState([]);const [bx,setBx]=useState(50);
  const areaRef=useRef(null);const idRef=useRef(0);const rafRef=useRef(null);const bxRef=useRef(50);const MAX_MISS=5;
  bxRef.current=bx;
  const start=()=>{setPhase("running");setScore(0);setMissed(0);setHearts([])};
  useEffect(()=>{if(phase!=="running")return;const iv=setInterval(()=>{const id=idRef.current++;setHearts(h=>[...h,{id,x:10+Math.random()*80,y:0,speed:1.3+Math.random()*1.8,e:["💕","🌸","💗","🌷","💝"][Math.floor(Math.random()*5)]}]);},900);return()=>clearInterval(iv);},[phase]);
  useEffect(()=>{if(phase!=="running")return;const tick=()=>{setHearts(h=>{const upd=h.map(ht=>({...ht,y:ht.y+ht.speed}));const caught=[],fell=[],alive=[];upd.forEach(ht=>{if(ht.y>88){if(Math.abs(ht.x-bxRef.current)<13)caught.push(ht);else fell.push(ht);}else alive.push(ht);});if(caught.length)setScore(s=>s+caught.length);if(fell.length){setMissed(m=>{const nm=m+fell.length;if(nm>=MAX_MISS){setPhase("over");cancelAnimationFrame(rafRef.current);}return Math.min(nm,MAX_MISS);});}return alive;});rafRef.current=requestAnimationFrame(tick);};rafRef.current=requestAnimationFrame(tick);return()=>cancelAnimationFrame(rafRef.current);},[phase]);
  const move=useCallback((e)=>{if(!areaRef.current)return;const r=areaRef.current.getBoundingClientRect();setBx(Math.max(8,Math.min(92,((e.touches?.[0]?.clientX??e.clientX)-r.left)/r.width*100)));},[]);
  return(<div className="catch-wrap" ref={areaRef} onMouseMove={move} onTouchMove={move}>{phase==="idle"&&(<div className="catch-over"><h3>catch the hearts! 💕</h3><p style={{fontFamily:"'Lora',serif",fontSize:13,fontStyle:"italic",color:"var(--muted)",textAlign:"center",padding:"0 20px"}}>move to catch — miss 5 and it's over!</p><button className="game-btn" onClick={start}>start 🌸</button></div>)}{phase==="over"&&(<div className="catch-over"><h3>you caught {score}! 🌸</h3><p style={{fontFamily:"'Caveat',cursive",fontSize:17,color:"var(--hot)"}}>{score>=20?"incredible 💕":score>=10?"so good 🌸":"try again 🌷"}</p><button className="game-btn" onClick={start}>again</button></div>)}{phase==="running"&&(<>{<div className="catch-score">💕 {score}</div>}{<div className="catch-miss">💔 {missed}/{MAX_MISS}</div>}{hearts.map(h=>(<div key={h.id} className="catch-heart" style={{left:`${h.x}%`,top:`${h.y}%`}}>{h.e}</div>))}{<div className="catch-basket" style={{left:`${bx}%`}}>🧺</div>}</>)}</div>);
}

/* GAME 3 — Word Scramble */
const SCRAMBLES=[
  {word:"LILAC",hint:"what he named you 🌸"},
  {word:"BEAUTIFUL",hint:"what you are 💕"},
  {word:"BUTTERFLIES",hint:"what you give him every time"},
  {word:"ALWAYS",hint:"how long he'll choose you 🌷"},
  {word:"LUCKY",hint:"how he feels having you"},
  {word:"SUMMER",hint:"one of your dream kids' names"},
];
function scramble(w){return w.split("").sort(()=>Math.random()-.5).join("")}
function WordScramble(){
  const [qi,setQi]=useState(0);const [sc,setSc]=useState(()=>SCRAMBLES.map(s=>scramble(s.word)));const [input,setInput]=useState("");const [result,setResult]=useState(null);const [score,setScore]=useState(0);const [done,setDone]=useState(false);const [showC,setShowC]=useState(false);
  const q=SCRAMBLES[qi];
  const check=()=>{
    if(!input.trim())return;
    const ok=input.trim().toUpperCase()===q.word;
    setResult(ok);
    if(ok){const ns=score+1;setScore(ns);if(ns===SCRAMBLES.length)setShowC(true);}
    setTimeout(()=>{if(qi+1>=SCRAMBLES.length)setDone(true);else{setQi(i=>i+1);setInput("");setResult(null);}},1200);
  };
  const reset=()=>{setQi(0);setSc(SCRAMBLES.map(s=>scramble(s.word)));setInput("");setResult(null);setScore(0);setDone(false);setShowC(false)};
  if(done)return(<div style={{background:"linear-gradient(135deg,#160818,#2a1030)",borderRadius:18,padding:24,textAlign:"center",boxShadow:"0 8px 30px rgba(10,2,8,.35)"}}>{showC&&<Confetti/>}<p style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontStyle:"italic",color:"#fff",marginBottom:9}}>{score===SCRAMBLES.length?"perfect!! 🌸":score>=4?"great!! 💕":"nice try 🌷"}</p><p style={{fontFamily:"'Caveat',cursive",fontSize:18,color:"var(--soft)",marginBottom:15}}>{score}/{SCRAMBLES.length} correct</p><button className="game-btn" onClick={reset}>play again 🌸</button></div>);
  return(
    <div style={{background:"linear-gradient(135deg,#160818,#2a1030)",borderRadius:18,padding:22,boxShadow:"0 8px 30px rgba(10,2,8,.35)"}}>
      <p style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"rgba(252,231,243,.6)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:7,textAlign:"center"}}>{qi+1}/{SCRAMBLES.length} — {score} correct 💕</p>
      <p style={{fontFamily:"'Lora',serif",fontSize:13,fontStyle:"italic",color:"rgba(252,231,243,.78)",marginBottom:13,textAlign:"center"}}>{q.hint}</p>
      <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:17,flexWrap:"wrap"}}>
        {sc[qi].split("").map((l,i)=>(
          <span key={i} style={{display:"inline-flex",width:33,height:37,alignItems:"center",justifyContent:"center",background:"rgba(255,255,255,.1)",borderRadius:9,border:"1.5px solid rgba(252,231,243,.22)",fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:21,color:"#fff",animation:`floatB ${2+i*.25}s ease-in-out infinite`,animationDelay:`${i*.15}s`}}>{l}</span>
        ))}
      </div>
      <div style={{display:"flex",gap:9}}>
        <input value={input} onChange={e=>setInput(e.target.value.toUpperCase())} onKeyDown={e=>e.key==="Enter"&&check()} placeholder="type your answer…"
          style={{flex:1,background:"rgba(255,255,255,.09)",border:`1.5px solid ${result===false?"rgba(255,80,80,.6)":result===true?"rgba(80,200,80,.6)":"rgba(252,231,243,.22)"}`,borderRadius:11,padding:"11px 15px",fontFamily:"'Caveat',cursive",fontSize:18,color:"#fff",outline:"none",letterSpacing:3,animation:result===false?"wrongShake .38s ease":"none"}}/>
        <button onClick={check} style={{background:"linear-gradient(135deg,var(--hot),var(--mag))",border:"none",borderRadius:11,padding:"11px 20px",fontFamily:"'Caveat',cursive",fontSize:17,color:"#fff",cursor:"pointer",boxShadow:"0 3px 12px rgba(244,114,182,.35)"}}>go</button>
      </div>
      {result!==null&&<p style={{fontFamily:"'Caveat',cursive",fontSize:16,color:result?"#90ee90":"#ff9090",textAlign:"center",marginTop:11}}>{result?"correct!! 🌸":"not quite 💕 the answer was "+q.word}</p>}
    </div>
  );
}

/* GAME 4 — Love Trivia */
const TRIVIA=[
  {q:"What did Lilac say when she first recognised Zaine?",opts:["wait i know u","i SWEAR i know u","omg is that you","hey stranger"],a:"i SWEAR i know u"},
  {q:"What was their very first call length?",opts:["22 mins","44 mins","1 hour","2 hours"],a:"44 mins"},
  {q:"What did Zaine call the chance of finding her again?",opts:["fate","destiny","1 in 10,000,000,000","a miracle"],a:"1 in 10,000,000,000"},
  {q:"What concert is Lilac going to?",opts:["NewJeans","Taylor Swift","Laufey","Olivia Rodrigo"],a:"Laufey"},
  {q:"What did Zaine pin in their chat?",opts:["i love you","making u happy","you're my fav","stay with me"],a:"making u happy"},
  {q:"What is Zaine's favorite game?",opts:["Fortnite","Wuthering Waves","Where Winds Meet","Femboy Futa House"],a:"Wuthering Waves"},
  {q:"What did Lilac make Zaine as a PHYSICAL gift?",opts:["a painting","a bracelet","a photo book","a card"],a:"a bracelet"},
  {q:"What are the names of their dream children?",opts:["Spring & Autumn","Summer & Winter","Summer, Autumn & Winter","Rose & Lily"],a:"Summer, Autumn & Winter"},
];
function LoveTrivia(){
  const [qi,setQi]=useState(0);const [chosen,setChosen]=useState(null);const [score,setScore]=useState(0);const [done,setDone]=useState(false);const [showC,setShowC]=useState(false);
  const q=TRIVIA[qi];
  const pick=(opt)=>{
    if(chosen)return;setChosen(opt);
    const ok=opt===q.a;
    if(ok){const ns=score+1;setScore(ns);if(ns===TRIVIA.length)setShowC(true);}
    setTimeout(()=>{if(qi+1>=TRIVIA.length)setDone(true);else{setQi(i=>i+1);setChosen(null);}},1300);
  };
  const reset=()=>{setQi(0);setChosen(null);setScore(0);setDone(false);setShowC(false)};
  if(done)return(<div style={{background:"linear-gradient(135deg,#160818,#2d0d20)",borderRadius:18,padding:24,textAlign:"center",boxShadow:"0 8px 30px rgba(10,2,8,.35)"}}>{showC&&<Confetti/>}<p style={{fontSize:36,marginBottom:11}}>🌸</p><p style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontStyle:"italic",color:"#fff",marginBottom:9}}>{score===TRIVIA.length?"you know us perfectly!! 💕":score>=6?"almost!! 🌸":score>=4?"pretty good! 🌷":"keep reading and try again 💕"}</p><p style={{fontFamily:"'Caveat',cursive",fontSize:18,color:"var(--soft)",marginBottom:15}}>{score}/{TRIVIA.length} correct</p><button className="game-btn" onClick={reset}>play again 🌸</button></div>);
  return(
    <div style={{background:"linear-gradient(135deg,#160818,#2d0d20)",borderRadius:18,padding:22,boxShadow:"0 8px 30px rgba(10,2,8,.35)"}}>
      <p style={{fontFamily:"'Caveat',cursive",fontSize:12,color:"rgba(252,231,243,.6)",letterSpacing:".18em",textTransform:"uppercase",marginBottom:13,textAlign:"center"}}>{qi+1}/{TRIVIA.length} — {score} correct 💕</p>
      <p style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontStyle:"italic",color:"#fff",marginBottom:17,lineHeight:1.62}}>{q.q}</p>
      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {q.opts.map(opt=>(
          <button key={opt} onClick={()=>pick(opt)} style={{
            background:chosen===opt?(opt===q.a?"rgba(80,200,80,.22)":"rgba(255,80,80,.22)"):chosen&&opt===q.a?"rgba(80,200,80,.22)":"rgba(255,255,255,.07)",
            border:`1.5px solid ${chosen===opt?(opt===q.a?"rgba(80,200,80,.6)":"rgba(255,80,80,.6)"):chosen&&opt===q.a?"rgba(80,200,80,.6)":"rgba(252,231,243,.16)"}`,
            borderRadius:13,padding:"12px 17px",fontFamily:"'Caveat',cursive",fontSize:17,color:"#fff",cursor:"pointer",
            textAlign:"left",transition:"all .22s",animation:chosen===opt&&opt!==q.a?"wrongShake .38s ease":"none",
          }}>{opt}</button>
        ))}
      </div>
      {chosen&&<p style={{fontFamily:"'Caveat',cursive",fontSize:16,color:chosen===q.a?"#90ee90":"var(--soft)",textAlign:"center",marginTop:13}}>{chosen===q.a?"correct!! 🌸":"wrong 💔 — "+q.a}</p>}
    </div>
  );
}

/* GAME 5 — Balloon Pop */
function BalloonPop(){
  const notes=["i love you so much 💕","you're my favourite 🌸","always yours 🌷","you make me so happy","best girl ever 💗","lucky to have you ✨","you're beautiful 🌺","never letting you go","my lilac forever 🌷","choosing you always 💕"];
  const mk=()=>Array.from({length:9},(_,i)=>({id:i,x:8+Math.floor(i%3)*30+Math.random()*16,y:10+Math.floor(i/3)*28+Math.random()*10,popped:false,note:notes[i%notes.length]}));
  const [balloons,setBalloons]=useState(mk);const [all,setAll]=useState(false);
  const pop=(id)=>{
    setBalloons(b=>{const nb=b.map(x=>x.id===id?{...x,popped:true}:x);if(nb.every(x=>x.popped))setAll(true);return nb;});
  };
  const reset=()=>{setBalloons(mk());setAll(false)};
  return(
    <div style={{position:"relative",width:"100%",height:250,borderRadius:18,background:"linear-gradient(160deg,rgba(30,4,20,.92),rgba(48,8,35,.92))",border:"1.5px solid rgba(249,168,201,.18)",overflow:"hidden",boxShadow:"0 8px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.04)"}}>
      {balloons.map(b=>b.popped?(
        <div key={b.id} style={{position:"absolute",left:`${b.x}%`,top:`${b.y}%`,transform:"translate(-50%,-50%)",animation:"popIn .38s ease both",zIndex:2}}>
          <p style={{fontFamily:"'Caveat',cursive",fontSize:11.5,color:"#1e0c1e",background:"rgba(252,231,243,.95)",borderRadius:9,padding:"5px 9px",whiteSpace:"nowrap",boxShadow:"0 3px 14px rgba(244,114,182,.25)",textAlign:"center",lineHeight:1.4}}>{b.note}</p>
        </div>
      ):(
        <div key={b.id} onClick={()=>pop(b.id)} style={{position:"absolute",left:`${b.x}%`,top:`${b.y}%`,transform:"translate(-50%,-50%)",fontSize:36,cursor:"pointer",animation:`floatB ${3+b.id*.4}s ease-in-out infinite`,animationDelay:`${b.id*.3}s`,userSelect:"none",WebkitTapHighlightColor:"transparent",zIndex:1,filter:"drop-shadow(0 4px 10px rgba(244,114,182,.4))"}}>🎈</div>
      ))}
      {!all&&<p style={{position:"absolute",bottom:9,left:0,right:0,textAlign:"center",fontFamily:"'Caveat',cursive",fontSize:13.5,color:"rgba(249,168,201,.45)",pointerEvents:"none"}}>pop them all 🎈</p>}
      {all&&<div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:11,background:"rgba(12,2,14,.9)",backdropFilter:"blur(12px)"}}><p style={{fontFamily:"'Caveat',cursive",fontSize:21,color:"var(--rose)"}}>all popped!! 🌸</p><button onClick={reset} className="game-btn" style={{padding:"10px 26px",fontSize:16}}>pop again 🎈</button></div>}
    </div>
  );
}

/* GAME 6 — Song Quiz */
const SONGS=[
  {q:"\"baby don't you know I already know that you're the one\"",a:"A Matter of Time",opts:["Tough Luck","A Matter of Time","From The Start","Bewitched"]},
  {q:"\"i've been hoping somebody loves you in the ways I couldn't\"",a:"Tough Luck",opts:["Goddess","Tough Luck","Let You Break My Heart Again","Valentine"]},
  {q:"Which musical features Little Red Riding Hood?",a:"Into The Woods",opts:["Grease","Wicked","Into The Woods","Hamilton"]},
  {q:"\"the greatest show\" — which musical?",a:"The Greatest Showman",opts:["Les Misérables","Into The Woods","The Greatest Showman","Wicked"]},
  {q:"What nationality is Laufey?",a:"Icelandic",opts:["Danish","Swedish","Icelandic","Norwegian"]},
  {q:"Finish the lyric: \"I know that you're scared because hearts get...\"",a:"broken",opts:["broken","stolen","frozen","open"]},
];
function SongQuiz(){
  const [qi,setQi]=useState(0);const [chosen,setChosen]=useState(null);const [score,setScore]=useState(0);const [done,setDone]=useState(false);const [showC,setShowC]=useState(false);
  const q=SONGS[qi];
  const pick=(opt)=>{
    if(chosen)return;setChosen(opt);
    const ok=opt===q.a;
    if(ok){const ns=score+1;setScore(ns);if(ns===SONGS.length)setShowC(true);}
    setTimeout(()=>{if(qi+1>=SONGS.length)setDone(true);else{setQi(i=>i+1);setChosen(null);}},1200);
  };
  const reset=()=>{setQi(0);setChosen(null);setScore(0);setDone(false);setShowC(false)};
  if(done)return(<div className="song-card">{showC&&<Confetti/>}<div style={{position:"relative",zIndex:1,textAlign:"center"}}><p style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontStyle:"italic",color:"#fff",marginBottom:9}}>{score===SONGS.length?"perfect!! Laufey would be proud 🌸":score>=4?"great!! 💕":"nice try 🌷"}</p><p style={{fontFamily:"'Caveat',cursive",fontSize:18,color:"var(--soft)",marginBottom:15}}>{score}/{SONGS.length} correct</p><button className="game-btn" onClick={reset}>play again 🌸</button></div></div>);
  return(<div className="song-card"><p className="song-prog">{qi+1}/{SONGS.length} — {score} correct 💕</p><div className="song-bars">{Array.from({length:14},(_,i)=>(<div key={i} className="s-bar" style={{height:`${10+(i%4)*6}px`,animationDelay:`${i*.08}s`}}/>))}</div><p className="song-q">{q.q}</p><div className="song-opts">{q.opts.map(opt=>(<button key={opt} className={`song-opt${chosen===opt?(opt===q.a?" correct":" wrong"):chosen&&opt===q.a?" correct":""}`} onClick={()=>pick(opt)}>{opt}</button>))}</div>{chosen&&<p className="song-res">{chosen===q.a?"correct!! 🌸":"wrong 💔 — "+q.a}</p>}</div>);
}

/* GAMES PAGE — tabbed */
function GamesPage({onBack}){
  const [tab,setTab]=useState(0);
  const tabs=[
    {label:"🃏 Memory",content:<MemoryGame/>},
    {label:"🧺 Catch",content:<CatchHeartsGame/>},
    {label:"🔤 Scramble",content:<WordScramble/>},
    {label:"💕 Trivia",content:<LoveTrivia/>},
    {label:"🎈 Balloons",content:<BalloonPop/>},
    {label:"🎵 Songs",content:<SongQuiz/>},
  ];
  return(
    <div className="games-page">
      <div className="back-row"><button className="btn-back" onClick={onBack}>← back</button></div>
      <div className="games-hdr">
        <div className="games-hdr-orb"/>
        <span style={{display:"block",fontFamily:"'Caveat',cursive",fontSize:12,color:"var(--hot)",letterSpacing:".26em",textTransform:"uppercase",marginBottom:7,position:"relative",zIndex:1}}>play with me</span>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:36,fontWeight:700,color:"var(--ink)",lineHeight:1.08,position:"relative",zIndex:1}}>Little <em style={{fontStyle:"italic",background:"linear-gradient(135deg,var(--hot),var(--rose))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Games</em> 🎮</h2>
        <p style={{fontFamily:"'Lora',serif",fontSize:13.5,fontStyle:"italic",color:"var(--muted)",marginTop:7,position:"relative",zIndex:1}}>6 games — all for you 💕</p>
      </div>
      <div style={{display:"flex",gap:7,padding:"18px 16px 0",overflowX:"auto",scrollbarWidth:"none",WebkitOverflowScrolling:"touch"}}>
        {tabs.map((t,i)=>(
          <button key={i} onClick={()=>setTab(i)} style={{
            flexShrink:0,
            background:tab===i?"linear-gradient(135deg,var(--hot),var(--mag))":"rgba(244,114,182,.07)",
            border:`1.5px solid ${tab===i?"transparent":"rgba(249,168,201,.18)"}`,
            borderRadius:50,padding:"9px 16px",
            fontFamily:"'Caveat',cursive",fontSize:14.5,
            color:tab===i?"#fff":"var(--ink2)",cursor:"pointer",
            transition:"all .22s cubic-bezier(.34,1.56,.64,1)",
            boxShadow:tab===i?"0 4px 16px rgba(244,114,182,.35)":"0 1px 4px rgba(244,114,182,.06)",
            WebkitTapHighlightColor:"transparent",
            transform:tab===i?"scale(1.04)":"scale(1)",
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{padding:"20px 16px 0",animation:"slideInTab .32s ease both"}}>
        {tabs[tab].content}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════
   COVER
═══════════════════════════════════ */
function Cover({onNav}){
  const letters="Lilac".split("");
  return(
    <div className="cover">
      <div className="c-orb" style={{width:260,height:260,background:"rgba(244,114,182,.28)",top:-90,right:-80}}/>
      <div className="c-orb" style={{width:190,height:190,background:"rgba(236,72,153,.2)",bottom:-60,left:-60,animationDelay:"2.2s"}}/>
      <div className="c-orb" style={{width:140,height:140,background:"rgba(249,168,201,.15)",top:"40%",left:"60%",animationDelay:"5s"}}/>
      <Petals/>
      <div className="c-flower">🌸</div>
      <p className="c-for">for you, always</p>
      <h1 className="c-name">
        {letters.map((l,i)=>(
          <span key={i} className="c-letter" style={{animationDelay:`${0.35+i*0.1}s`,backgroundPosition:`${i*25}% 0`}}>
            {l}
          </span>
        ))}
      </h1>
      <div className="c-hearts">{["💕","🌸","💗","🌷","💖"].map((h,i)=><span key={i} className="c-h" style={{animationDelay:`${i*.32}s`}}>{h}</span>)}</div>
      <p className="c-from">made by Zaine, with everything he has</p>
      <button className="c-btn" onClick={()=>onNav("home")}>open 🌸</button>
      <p className="c-note">for when you need it most ♡</p>
    </div>
  );
}

/* ═══════════════════════════════════
   HOME
═══════════════════════════════════ */
function Home({onNav}){
  const heroRef=useRef(null);
  // 3D tilt on hero card
  const tilt=(e)=>{
    const card=heroRef.current; if(!card)return;
    const rect=card.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-0.5;
    const y=(e.clientY-rect.top)/rect.height-0.5;
    card.style.transform=`perspective(600px) rotateY(${x*12}deg) rotateX(${-y*8}deg) scale(1.02)`;
  };
  const resetTilt=()=>{if(heroRef.current)heroRef.current.style.transform="perspective(600px) rotateY(0) rotateX(0) scale(1)";};

  const S=[
    {id:"our-story",title:"Our Story",sub:"How we found each other again",num:"01",icon:"📖"},
    {id:"you",title:"You",sub:"Your personality, your heart, you",num:"02",icon:"💕"},
    {id:"looks",title:"You're Beautiful",sub:"Because you need to hear it",num:"03",icon:"🌷"},
    {id:"admire",title:"What I Admire",sub:"The things I genuinely love in you",num:"04",icon:"✨"},
    {id:"dreams",title:"My Dreams With You",sub:"Everything I picture for us",num:"05",icon:"🌙"},
    {id:"promise",title:"My Promise",sub:"What I mean and I mean it",num:"06",icon:"🤝"},
    {id:"why-you",title:"Why I'll Always Choose You",sub:"Always. No question.",num:"07",icon:"💗"},
    {id:"feel",title:"However You're Feeling",sub:"Something for every moment",num:"08",icon:"💭"},
    {id:"reasons",title:"Why I Love You",sub:"Tap to unlock one at a time",num:"09",icon:"🔑"},
  ];
  return(
    <div className="page">
      <div
        ref={heroRef}
        className="home-hero"
        style={{marginTop:20,transition:"transform .3s cubic-bezier(.22,1,.36,1)"}}
        onMouseMove={tilt}
        onMouseLeave={resetTilt}
      >
        <div className="hh-orb" style={{width:130,height:130,right:-28,bottom:-28}}/>
        <div className="hh-orb" style={{width:80,height:80,left:-14,top:-14,animationDelay:"2.2s"}}/>
        <div className="hh-orb" style={{width:60,height:60,left:"40%",top:"10%",animationDelay:"1s"}}/>
        <h2>Hello, Lilac 🌸</h2>
        <p>MWAH MWAH WEBSITE FOR U LILAc come back whenever you need it when you're sad, happy, bored, or just miss me.</p>
      </div>
      <div className="ch-list" style={{marginTop:10}}>
        {S.map((s,idx)=>(
          <button key={s.id} className="ch-btn" onClick={()=>onNav(s.id)} style={{animationDelay:`${idx*.06}s`}}>
            <span className="ch-num">{s.num}</span>
            <div className="ch-inf"><div className="ch-ttl">{s.title}</div><div className="ch-sub">{s.sub}</div></div>
            <span className="ch-book-icon">{s.icon}</span>
            <span className="ch-arr">›</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════
   APP ROOT
═══════════════════════════════════ */
const NAV=[{id:"home",icon:"🏠",label:"Home"},{id:"games",icon:"🎮",label:"Games"},{id:"feel",icon:"💭",label:"Feel"},{id:"reasons",icon:"💕",label:"Reasons"},{id:"letter",icon:"✉️",label:"Letter"}];
const BOOK_PAGES=new Set(["our-story","you","looks","admire","dreams","promise","why-you"]);

export default function App(){
  const [page,setPage]=useState("cover");
  const ref=useRef(null);
  const nav=(p)=>{if(ref.current)ref.current.scrollTop=0;setPage(p)};
  const activeNav=BOOK_PAGES.has(page)?"home":page==="games"?"games":["feel","reasons","letter"].includes(page)?page:"home";

  const map={
    cover:<Cover onNav={nav}/>,
    home:<Home onNav={nav}/>,
    "our-story":<OurStoryBook onBack={()=>nav("home")}/>,
    you:<YouBook onBack={()=>nav("home")}/>,
    looks:<LooksBook onBack={()=>nav("home")}/>,
    admire:<AdmireBook onBack={()=>nav("home")}/>,
    dreams:<DreamsBook onBack={()=>nav("home")}/>,
    promise:<PromiseBook onBack={()=>nav("home")}/>,
    "why-you":<WhyYouBook onBack={()=>nav("home")}/>,
    feel:<FeelPage onBack={()=>nav("home")}/>,
    reasons:<ReasonsPage onBack={()=>nav("home")}/>,
    letter:<LetterPage onBack={()=>nav("home")}/>,
    games:<GamesPage onBack={()=>nav("home")}/>,
  };

  return(
    <>
      <style>{CSS}</style>
      <StarCanvas/>
      <Aurora/>
      <Blobs/>
      <CustomCursor/>
      <div className="screen" ref={ref} style={{overflowY:"auto",height:"100dvh"}}>
        <GlowOrbs/>
        {map[page]??map.home}
        {page!=="cover"&&(
          <nav className="bot-nav">
            {NAV.map(n=>(
              <button key={n.id} className={`nb${activeNav===n.id?" on":""}`} onClick={()=>nav(n.id)}>
                <span className="ni">{n.icon}</span>
                <span className="nl">{n.label}</span>
              </button>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
