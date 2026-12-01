import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Volume2, VolumeX, Sparkles, Heart, Play, Pause, X, Stars, Moon, Sun, Flower2, Gift, Camera, Music2, Mail, ChevronRight } from "lucide-react";
import "./styles.css";

const photos = [
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-then-01.webp", title:"The little beginnings", note:"A school-day photograph from the early chapters — a reminder that every lovely story starts somewhere." , alt:"Prachi as a young school student in uniform" },
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-then-02.webp", title:"A younger, quieter chapter", note:"A tiny snapshot from years ago, holding the kind of memory that becomes more special with time.", alt:"Prachi in a pink childhood outfit" },
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-now-01.webp", title:"Golden-hour grace", note:"That warm light, the beautiful traditional outfit, and a moment that deserves its own little frame.", alt:"Prachi in a yellow traditional outfit" },
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-now-02.webp", title:"Her own kind of confidence", note:"A candid little moment — effortless, graceful, and completely her own.", alt:"Prachi in a black top and beige trousers" }
];

const wishes = [
  "May you always find reasons to smile, even on ordinary days.",
  "May the world be gentle with your kind heart.",
  "May every brave little dream find its way to you.",
  "May you never run out of new places, songs and stories to love.",
  "And may this year bring you more happiness than you imagined."
];

function useCountdown() {
  const get = () => {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 3, 0, 0, 0);
    if (now >= new Date(now.getFullYear(), 11, 4, 0, 0, 0)) target = new Date(now.getFullYear()+1, 11, 3, 0, 0, 0);
    const diff = Math.max(0, target - now);
    return {days:Math.floor(diff/86400000),hours:Math.floor(diff/3600000)%24,minutes:Math.floor(diff/60000)%60,seconds:Math.floor(diff/1000)%60,today:now.getMonth()===11&&now.getDate()===3};
  };
  const [time,setTime] = useState(get);
  useEffect(()=>{const id=setInterval(()=>setTime(get()),1000);return()=>clearInterval(id)},[]);
  return time;
}

function Ambient() {
  const reduced = useReducedMotion();
  return <div className="ambient" aria-hidden="true">
    <div className="ambient-glow glow-a"/><div className="ambient-glow glow-b"/><div className="ambient-glow glow-c"/>
    <div className="grain"/>
    {!reduced && <div className="starfield">{Array.from({length:46},(_,i)=><i key={i} style={{"--x":((i*37)%97)+"%","--y":((i*61)%100)+"%","--d":(2.4+(i%7)*.7)+"s","--delay":(-i*.31)+"s"}}/>)}</div>}
  </div>;
}

function Reveal({children,className="",delay=0}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:.85,delay,ease:[.2,.75,.2,1]}}>{children}</motion.div>;
}

function Header() {
  const [open,setOpen]=useState(false);
  return <header className="topbar">
    <a className="brand" href="#home"><span className="brand-mark"><Stars size={15}/></span><span>FOR PRACHI</span></a>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X size={18}/>:<span className="menu-lines"/>}</button>
    <nav className={open?"nav-links open":"nav-links"} onClick={()=>setOpen(false)}>
      <a href="#story">The feeling</a><a href="#memories">Keepsakes</a><a href="#letter">A little note</a>
      <a className="nav-cta" href="#final">Make a wish <ArrowUpRight size={14}/></a>
    </nav>
  </header>;
}

function Hero() {
  const t=useCountdown();
  const [wished,setWished]=useState(false);
  return <section className="hero" id="home">
    <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
    <div className="hero-moon"><span/></div>
    <div className="hero-content">
      <motion.div className="eyebrow" initial={{opacity:0,letterSpacing:"0.45em"}} animate={{opacity:1,letterSpacing:"0.28em"}} transition={{duration:1.2}}><span/> A DAY WRITTEN IN THE STARS <span/></motion.div>
      <motion.p className="hero-kicker" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.2}}>A little universe, made just for</motion.p>
      <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:1}}><span>Happy Birthday,</span><em>Prachi.</em></motion.h1>
      <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>May your next chapter feel like golden sunlight<br className="desktop-only"/> finding its way through the clouds.</motion.p>
      <motion.div className="countdown-wrap" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:1}}>
        <p className="countdown-label">{t.today?"TODAY IS YOUR DAY":"COUNTING DOWN TO DECEMBER 3"}</p>
        <div className="countdown">{t.today?<div className="today-note">The universe is celebrating you.</div>:Object.entries({DAYS:t.days,HRS:t.hours,MIN:t.minutes,SEC:t.seconds}).map(([label,val])=><div className="time-unit" key={label}><b>{String(val).padStart(2,"0")}</b><span>{label}</span></div>)}</div>
      </motion.div>
      <motion.button className={wished?"wish-button wished":"wish-button"} onClick={()=>setWished(true)} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}}><Sparkles size={15}/>{wished?"Your wish is on its way":"Make a little wish"}<span className="wish-dot"/></motion.button>
    </div>
    <a href="#story" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    <div className="hero-bottom-line"/>
  </section>;
}

function FlowerArt({type,size=72}) {
  const uid=React.useId().replace(/:/g,"");
  const petals=type==="daisy"?10:type==="rose"?9:6;
  return <svg className={"flower-art flower-art-"+type} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id={"petal-"+type+"-"+uid} cx="35%" cy="28%"><stop offset="0%" stopColor={type==="daisy"?"#fff4e6":type==="rose"?"#f7c5c7":"#f9d5cf"}/><stop offset="100%" stopColor={type==="daisy"?"#d8aeb5":type==="rose"?"#a96a83":"#bd7c91"}/></radialGradient>
      <radialGradient id={"heart-"+type+"-"+uid} cx="35%" cy="30%"><stop offset="0%" stopColor="#ffe5ae"/><stop offset="100%" stopColor="#bd805d"/></radialGradient>
    </defs>
    {type==="tulip"?<><path d="M50 78 C33 65 20 43 34 19 C41 31 46 28 50 8 C55 28 61 31 67 19 C81 43 67 65 50 78Z" fill={"url(#petal-tulip-"+uid+")"} stroke="#e4b8b0" strokeWidth="1.2"/><path d="M50 73 C44 54 45 34 50 12 C55 35 57 54 50 73Z" fill="#f6d1c2" opacity=".42"/></>:Array.from({length:petals},(_,i)=><ellipse key={i} cx="50" cy={type==="rose"?25:23} rx={type==="rose"?12:8} ry={type==="rose"?23:17} transform={"rotate("+(i*360/petals)+" 50 50)"} fill={"url(#petal-"+type+"-"+uid+")"} stroke={type==="daisy"?"#f0d7d0":"#e8b9b6"} strokeWidth=".8"/>)}
    {type==="rose"&&<><circle cx="50" cy="50" r="17" fill="#bd7b8d"/><path d="M50 36 C64 38 65 53 54 59 C44 65 34 56 40 47 C45 40 56 43 56 50 C56 55 50 57 47 53" fill="none" stroke="#f4c3bb" strokeWidth="5" strokeLinecap="round"/></>}
    {type==="daisy"&&<circle cx="50" cy="50" r="10" fill={"url(#heart-daisy-"+uid+")"} stroke="#f3d89d" strokeWidth="1"/>}
    {type==="tulip"&&<path d="M50 35 C54 42 55 48 50 55 C45 48 46 42 50 35Z" fill="#f6e0cf" opacity=".48"/>}
  </svg>;
}

function FlowerGlyph({type,x,y,index}) {
  const petals=type==="daisy"?10:type==="rose"?9:0;
  return <g transform={"translate("+x+" "+y+")"}>
    <g className="atelier-flower" style={{"--flower-index":index}}>
      {type==="tulip"?<>
        <path d="M0 31 C-20 16 -22 -8 -10 -29 C-6 -17 -2 -23 0 -42 C4 -23 8 -18 12 -29 C25 -6 19 17 0 31Z" fill="url(#atelierTulip)" stroke="#e3b2b0" strokeWidth="1.2"/>
        <path d="M0 27 C-3 9 -2 -16 0 -37 C4 -12 7 12 0 27Z" fill="#ffe3d8" opacity=".42"/>
      </>:<>
        {Array.from({length:petals},(_,i)=><ellipse key={i} cx="0" cy={type==="rose"?-20:-23} rx={type==="rose"?11:7.5} ry={type==="rose"?20:16} transform={"rotate("+(i*360/petals)+" 0 0)"} fill={type==="rose"?"url(#atelierRose)":"url(#atelierDaisy)"} stroke={type==="rose"?"#e9b9bd":"#f0d9d2"} strokeWidth=".8"/>)}
        {type==="rose"?<><circle r="13" fill="#bd7b8d"/><path d="M0 -10 C13 -8 13 5 4 9 C-5 14 -13 6 -8 -2 C-4 -8 6 -5 6 1 C6 5 1 7 -3 3" fill="none" stroke="#f5c4c5" strokeWidth="4.5" strokeLinecap="round"/></>:<circle r="9" fill="url(#atelierHeart)" stroke="#f3d89d" strokeWidth="1"/>}
      </>}
    </g>
  </g>;
}

function Story() {
  const [blooms,setBlooms]=useState([]);
  const [complete,setComplete]=useState(false);
  const flowerTypes=[
    {id:"rose",name:"Velvet rose",note:"Soft & timeless"},
    {id:"daisy",name:"Morning daisy",note:"Bright & carefree"},
    {id:"tulip",name:"Blush tulip",note:"A fresh beginning"}
  ];
  // All flower heads, stems, leaves and vase share this exact SVG coordinate system.
  const positions=[{x:200,y:75},{x:130,y:108},{x:270,y:108},{x:78,y:142},{x:322,y:142}];
  const addFlower=(type)=>{
    if(complete||blooms.length>=5)return;
    const next=[...blooms,type];
    setBlooms(next);
    if(next.length===5)setComplete(true);
  };
  const reset=()=>{setBlooms([]);setComplete(false)};
  return <section className="story section-pad" id="story">
    <div className="section-index"><span>01</span><i/></div>
    <Reveal className="story-heading">
      <p className="eyebrow">THE LITTLE FLOWER ATELIER</p>
      <h2>A bouquet, <em>made by you.</em></h2>
      <p className="story-intro">Choose the flowers that feel like you. Watch them come together, one bloom at a time.</p>
    </Reveal>
    <div className={"atelier-shell"+(complete?" atelier-complete":"")}>
      <div className="atelier-topline"><span>FLORAL STUDIO · NO. 03</span><span>{String(blooms.length).padStart(2,"0")} / 05 BLOOMS</span></div>
      <div className="atelier-stage">
        <div className="atelier-glow"/>
        <div className="atelier-sheen"/>
        <svg className="bouquet-scene" viewBox="0 0 400 330" role="img" aria-label="Your bouquet of selected flowers">
          <defs>
            <linearGradient id="atelierStem" x1="0" x2="1"><stop offset="0" stopColor="#526d5a"/><stop offset=".5" stopColor="#a6bb91"/><stop offset="1" stopColor="#405c4b"/></linearGradient>
            <linearGradient id="atelierLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b1c29a"/><stop offset=".55" stopColor="#789774"/><stop offset="1" stopColor="#49684f"/></linearGradient>
            <linearGradient id="atelierVase" x1="0" x2="1"><stop offset="0" stopColor="#90728c" stopOpacity=".45"/><stop offset=".48" stopColor="#e2bbc5" stopOpacity=".27"/><stop offset="1" stopColor="#80647d" stopOpacity=".58"/></linearGradient>
            <radialGradient id="atelierRose" cx="35%" cy="28%"><stop offset="0" stopColor="#f7c5c7"/><stop offset="1" stopColor="#a96a83"/></radialGradient>
            <radialGradient id="atelierDaisy" cx="35%" cy="28%"><stop offset="0" stopColor="#fff4e6"/><stop offset="1" stopColor="#d8aeb5"/></radialGradient>
            <radialGradient id="atelierTulip" cx="35%" cy="28%"><stop offset="0" stopColor="#f9d5cf"/><stop offset="1" stopColor="#bd7c91"/></radialGradient>
            <radialGradient id="atelierHeart" cx="35%" cy="30%"><stop offset="0" stopColor="#ffe5ae"/><stop offset="1" stopColor="#bd805d"/></radialGradient>
          </defs>
          {blooms.map((type,i)=>{
            const p=positions[i];
            const dx=p.x-200;
            const c1x=200+dx*.14;
            const c2x=p.x-dx*.12;
            const endY=p.y+28;
            const leafX=200+dx*.38;
            const leafY=202+(p.y-75)*.18;
            return <g key={"stem-"+i} className="stem-group">
              <path d={"M200 250 C"+c1x+" 210 "+c2x+" "+(p.y+76)+" "+p.x+" "+endY} fill="none" stroke="#263e32" strokeWidth="8" strokeLinecap="round" opacity=".8"/><path d={"M200 250 C"+c1x+" 210 "+c2x+" "+(p.y+76)+" "+p.x+" "+endY} fill="none" stroke="#a1bb8e" strokeWidth="4.8" strokeLinecap="round"/>
              <path d={"M"+leafX+" "+leafY+" C"+(leafX-23)+" "+(leafY-26)+" "+(leafX-43)+" "+(leafY-15)+" "+(leafX-36)+" "+(leafY+2)+" C"+(leafX-24)+" "+(leafY+12)+" "+(leafX-10)+" "+(leafY+8)+" "+leafX+" "+leafY} fill="url(#atelierLeaf)" stroke="#b5c59f" strokeOpacity=".3" strokeWidth="1"/>
              <path d={"M"+(leafX+4)+" "+(leafY+16)+" C"+(leafX+25)+" "+(leafY-9)+" "+(leafX+43)+" "+(leafY-2)+" "+(leafX+36)+" "+(leafY+14)+" C"+(leafX+25)+" "+(leafY+28)+" "+(leafX+11)+" "+(leafY+25)+" "+(leafX+4)+" "+(leafY+16)} fill="url(#atelierLeaf)" stroke="#b5c59f" strokeOpacity=".3" strokeWidth="1"/>
            </g>;
          })}
          <path d="M142 231 Q200 246 258 231 L247 293 Q200 317 153 293Z" fill="url(#atelierVase)" stroke="#d6b5bf" strokeOpacity=".65" strokeWidth="1.3"/>
          <path d="M142 231 Q200 244 258 231" fill="none" stroke="#f4d8db" strokeOpacity=".72" strokeWidth="3"/>
          <path d="M160 248 Q165 283 184 294" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="4" strokeLinecap="round"/>
          <path d="M151 298 Q200 315 249 298" fill="none" stroke="#f2d6d5" strokeOpacity=".38"/>
          {blooms.map((type,i)=><FlowerGlyph key={"head-"+i} type={type} x={positions[i].x} y={positions[i].y} index={i}/>)}
        </svg>
        {blooms.length===0&&<div className="atelier-empty"><div className="empty-vase"><Flower2 size={34}/></div><span>YOUR CANVAS IS WAITING</span><small>Choose your first bloom below</small></div>}
        {complete&&<div className="atelier-confetti" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i} style={{"--i":i,left:(i*5.3+4)+"%",top:((i*29)%78+3)+"%"}}/>)}</div>}
      </div>
      <div className="atelier-progress" aria-label={blooms.length+" of 5 flowers selected"}>{Array.from({length:5},(_,i)=><span key={i} className={i<blooms.length?"filled":""}/>)}</div>
      <div className="atelier-controls">
        <div className="atelier-instruction"><span className="eyebrow">{complete?"THE ARRANGEMENT IS COMPLETE":"PICK A BLOOM"}</span><p>{complete?"Your little arrangement is ready.": "Tap a flower to add it to your vase."}</p></div>
        <div className="flower-picker">
          {flowerTypes.map(f=><button key={f.id} className={"flower-option flower-option-"+f.id} onClick={()=>addFlower(f.id)} disabled={complete||blooms.length>=5} aria-label={"Add "+f.name}>
            <FlowerArt type={f.id} size={45}/><span>{f.name}</span><small>{f.note}</small><b>{complete?"ADDED":"ADD +"}</b>
          </button>)}
        </div>
        <AnimatePresence mode="wait">
          {complete?<motion.div className="atelier-finish" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><span className="eyebrow">A ONE-OF-A-KIND ARRANGEMENT</span><h3>Made with a little <em>extra love.</em></h3><p>Five blooms, chosen and arranged by you. This one is yours.</p><button onClick={reset}>MAKE ANOTHER BOUQUET <ArrowUpRight size={14}/></button></motion.div>
          :<div className="atelier-count">{5-blooms.length} {5-blooms.length===1?"more bloom":"more blooms"} to complete your bouquet</div>}
        </AnimatePresence>
      </div>
    </div>
  </section>;
}

function Interlude() {
  return <section className="interlude"><div className="interlude-line"/><Reveal><p className="eyebrow">A COLLECTION OF LITTLE THINGS</p><h2>Moments pass.<br/><em>The feeling stays.</em></h2><span className="interlude-sub">Take your time. This little world is yours.</span></Reveal><div className="interlude-line"/></section>;
}

function Memories() {
  const [selected,setSelected]=useState(null);
  return <section className="memories section-pad" id="memories">
    <div className="section-index"><span>02</span><i/></div>
    <Reveal className="section-title"><p className="eyebrow">KEPT CLOSE, ALWAYS</p><h2>A few little <em>keepsakes.</em></h2><p>Four tiny windows into a world of lovely things.</p></Reveal>
    <div className="memory-grid">{photos.map((p,i)=><Reveal key={p.title} delay={i*.08} className={"memory-card memory-"+i}><button onClick={()=>setSelected(p)} aria-label={"Open "+p.title}><img src={p.src} alt={p.alt || p.title} loading="lazy"/><span className="memory-shade"/><span className="memory-meta"><small>KEEPSAKE 0{i+1}</small><b>{p.title}</b></span><span className="memory-open"><ArrowUpRight size={17}/></span></button></Reveal>)}</div>
    {selected&&<div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><button className="lightbox-close" aria-label="Close"><X/></button><div className="lightbox-card" onClick={e=>e.stopPropagation()}><img src={selected.src} alt={selected.alt || selected.title}/><div><span className="eyebrow">A LITTLE KEEPSAKE</span><h3>{selected.title}</h3><p>{selected.note}</p></div></div></div>}
  </section>;
}

function Wishes() {
  const [opened,setOpened]=useState(false);
  const [index,setIndex]=useState(0);
  return <section className="wishes section-pad">
    <div className="wish-backdrop"/><div className="section-index"><span>03</span><i/></div>
    <Reveal className="section-title"><p className="eyebrow">FIVE THINGS I WISH FOR YOU</p><h2>May life bring you<br/><em>beautiful surprises.</em></h2><p>There are a few wishes tucked away here. Open them one by one.</p></Reveal>
    <div className="wish-box">
      <div className="wish-number">WISH {String(index+1).padStart(2,"0")} <span> / 05</span></div>
      <div className="wish-content">{opened?<motion.p key={index} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>{wishes[index]}</motion.p>:<div className="wish-seal"><Flower2 size={28}/><span>A wish is waiting</span></div>}</div>
      <button className="outline-button" onClick={()=>{if(!opened)setOpened(true);else if(index<4){setIndex(index+1)}else{setIndex(0);setOpened(false)}}}>{!opened?"UNFOLD THIS WISH":index===4?"KEEP THESE WISHES CLOSE":"NEXT WISH"} <ChevronRight size={15}/></button>
    </div>
  </section>;
}

function Letter() {
  const [open,setOpen]=useState(false);
  const fullText = "I hope this birthday gives you a hundred little reasons to feel happy — the kind of happiness that stays even after the candles go out.\\n\\nKeep being curious, keep choosing what makes your heart feel alive, and never make yourself smaller to fit into a world that has so much room for you.\\n\\nMay the year ahead be kind, exciting, full of new memories, and unmistakably yours.";
  const [typed,setTyped]=useState("");
  useEffect(()=>{
    if(!open)return;
    setTyped("");
    let i=0;
    const timer=setInterval(()=>{i++;setTyped(fullText.slice(0,i));if(i>=fullText.length)clearInterval(timer)},24);
    return()=>clearInterval(timer);
  },[open]);
  return <section className="letter-section section-pad" id="letter">
    <div className="section-index"><span>04</span><i/></div>
    <Reveal className="letter-heading"><p className="eyebrow">SOMETHING FROM THE HEART</p><h2>And one thing<br/>I wanted to <em>tell you.</em></h2></Reveal>
    <Reveal className="letter-layout" delay={.12}>
      <div className="letter-decoration"><div className="letter-stamp"><Flower2 size={24}/><span>FOR YOU</span></div><div className="letter-date">03 / 12</div></div>
      <div className="letter-paper">
        <div className="paper-topline"><span>A LITTLE LETTER</span><span>JUST FOR PRACHI</span></div>
        {!open?<><p className="letter-teaser">Some words are better opened slowly.</p><button className="open-letter" onClick={()=>setOpen(true)}>Open your letter <ArrowUpRight size={16}/></button></>:<div className="letter-body typewriter-body"><p>Dear Prachi,</p><p className="typed-copy">{typed}<span className="type-caret">|</span></p><p className="letter-signoff">Wishing you the loveliest birthday,<br/><em>Always cheering for you.</em></p></div>}
      </div>
    </Reveal>
  </section>;
}

function CreativeKeepsakes() { const base=import.meta.env.BASE_URL; return <><section className="creator-section section-pad" id="your-film"><div className="section-index"><span>05</span><i/></div><Reveal className="section-title"><p className="eyebrow">A MEMORY IN MOTION</p><h2>Your little <em>birthday film.</em></h2><p>A little film, made with care. Press play and let the memories do the talking.</p></Reveal><div className="creator-frame video-frame cinematic-player"><video className="uploaded-video" src={base+"media/prachi-birthday-film.mp4"} controls playsInline preload="metadata" poster="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=85">Your browser does not support video playback.</video><div className="player-caption"><span className="eyebrow">THE PREMIERE</span><span>A STORY MADE ONLY FOR YOU</span></div></div></section><section className="creator-section song-section section-pad" id="your-song"><div className="section-index"><span>06</span><i/></div><Reveal className="section-title"><p className="eyebrow">A SOUNDTRACK FOR HER DAY</p><h2>A song made <em>with feeling.</em></h2><p>Not just a song. A little piece of this day, saved in sound.</p></Reveal><div className="song-card"><div className="vinyl-art"><div className="vinyl-disc"><div className="vinyl-label"><Music2 size={22}/></div></div></div><div className="song-details"><span className="eyebrow">AN ORIGINAL, JUST FOR PRACHI</span><h3>A melody for your next chapter.</h3><p>Put your headphones on. This one's yours.</p><audio className="audio-player" src={base+"media/prachi-original-song.mp3"} controls preload="metadata"/></div></div></section></>; }

function BirthdayCake() {
  const [mic,setMic]=useState("off");
  const [blown,setBlown]=useState(false);
  const [error,setError]=useState("");
  const streamRef=React.useRef(null);
  const audioRef=React.useRef(null);
  const frameRef=React.useRef(null);
  const blowTimer=React.useRef(null);
  useEffect(()=>()=>{if(frameRef.current)cancelAnimationFrame(frameRef.current);if(blowTimer.current)clearTimeout(blowTimer.current);streamRef.current?.getTracks().forEach(t=>t.stop());audioRef.current?.close()},[]);
  const stopMic=()=>{if(frameRef.current)cancelAnimationFrame(frameRef.current);streamRef.current?.getTracks().forEach(t=>t.stop());audioRef.current?.close();streamRef.current=null;audioRef.current=null;setMic("off")};
  const startMic=async()=>{
    setError("");
    if(!navigator.mediaDevices?.getUserMedia){setError("Mic access is not available in this browser. You can use the tap-to-blow option.");return}
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
      streamRef.current=stream;
      const ctx=new (window.AudioContext||window.webkitAudioContext)();
      audioRef.current=ctx;
      const analyser=ctx.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=.72;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data=new Uint8Array(analyser.fftSize);
      setMic("listening");
      let loudFrames=0;
      const listen=()=>{
        analyser.getByteTimeDomainData(data);
        let sum=0;for(let i=0;i<data.length;i++){const v=(data[i]-128)/128;sum+=v*v}
        const rms=Math.sqrt(sum/data.length);
        if(rms>.105){loudFrames++;}else{loudFrames=Math.max(0,loudFrames-1)}
        if(loudFrames>9){setBlown(true);setMic("done");stopMic();return}
        frameRef.current=requestAnimationFrame(listen);
      };
      frameRef.current=requestAnimationFrame(listen);
    }catch(e){setError("Microphone permission nahi mili. Browser settings se mic allow karo, ya tap-to-blow use karo.");setMic("off")}
  };
  const manualBlow=()=>{setBlown(true);stopMic()};
  const relight=()=>{setBlown(false);setError("");};
  return <section className="cake-section section-pad" id="cake">
    <div className="section-index"><span>07</span><i/></div>
    <Reveal className="section-title"><p className="eyebrow">ONE LAST LITTLE TRADITION</p><h2>Make a wish.<br/><em>Blow the candles.</em></h2><p>Take a breath, think of something beautiful, and blow towards your microphone.</p></Reveal>
    <div className={"cake-stage "+(blown?"cake-blown":"")}>
      <div className="cake-sparkles"><i/><i/><i/><i/><i/></div>
      <div className="cake-candles"><div className="candle"><span className="flame"/></div><div className="candle candle-mid"><span className="flame"/></div><div className="candle"><span className="flame"/></div></div>
      <div className="cake-top"/>
      <div className="cake-body"><div className="cake-icing"/><div className="cake-drip d1"/><div className="cake-drip d2"/><div className="cake-drip d3"/><div className="cake-drip d4"/></div>
      <div className="cake-plate"/>
      {blown&&<motion.div className="wish-reveal" initial={{opacity:0,y:12,scale:.9}} animate={{opacity:1,y:0,scale:1}}><Sparkles size={22}/><span>May your wish find its way to you.</span></motion.div>}
    </div>
    <div className="cake-controls">
      {!blown?<><button className="cake-primary" onClick={startMic}><Volume2 size={16}/>{mic==="listening"?"Listening… blow now":"Enable microphone"}</button><button className="cake-secondary" onClick={manualBlow}>Tap to blow instead</button></>:<button className="cake-primary" onClick={relight}><Sparkles size={16}/>Light the candles again</button>}
      {error&&<p className="mic-error">{error}</p>}
      <p className="mic-hint">{blown?"Your wish has been sent into the universe.":mic==="listening"?"Microphone is listening for a steady puff of air.":"Microphone permission is only used for this candle moment."}</p>
    </div>
  </section>;
}

function Final() {
  const [party,setParty]=useState(false);
  return <section className="final-section" id="final">
    <div className="final-halo"/><div className="final-stars"><span/><span/><span/><span/><span/></div>
    <Reveal className="final-content"><p className="eyebrow">THE WORLD IS A LITTLE MORE BEAUTIFUL WITH YOU IN IT</p><h2>Here's to you,<br/><em>Prachi.</em></h2><p className="final-copy">May this be the beginning of a year<br/>you'll never want to forget.</p><button className="final-button" onClick={()=>setParty(true)}>{party?"A whole universe of wishes, just for you":"Celebrate this moment"} <Sparkles size={16}/></button>{party&&<motion.p className="party-message" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>Keep shining. The best chapters are still ahead.</motion.p>}</Reveal>
    <div className="final-footer"><span>MADE WITH CARE</span><i/><span>DECEMBER 03</span></div>
  </section>;
}


function OpeningExperience() {
  const [entered,setEntered]=useState(false);
  const [spark,setSpark]=useState(false);
  useEffect(()=>{if(entered){document.body.classList.add("experience-entered");return()=>document.body.classList.remove("experience-entered")}},[entered]);
  return <AnimatePresence>
    {!entered&&<motion.div className="opening-screen" initial={{opacity:1}} exit={{opacity:0,scale:1.025,filter:"blur(12px)"}} transition={{duration:1.05,ease:[.7,0,.2,1]}}>
      <div className="opening-grain"/><div className="opening-orbit opening-orbit-a"/><div className="opening-orbit opening-orbit-b"/>
      <div className="opening-stars">{Array.from({length:38},(_,i)=><i key={i} style={{left:((i*43)%97)+"%",top:((i*67)%94)+"%",animationDelay:(i%9)*-.4+"s"}}/>)}</div>
      <motion.div className="opening-copy" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:1.1,delay:.25}}>
        <span className="opening-overline">A PRIVATE LITTLE UNIVERSE</span>
        <div className="opening-emblem"><span/><Sparkles size={20}/><span/></div>
        <p className="opening-pretitle">THIS MOMENT IS FOR</p>
        <h1>Prachi<span>.</span></h1>
        <p className="opening-date">DECEMBER THIRD · A DAY TO CELEBRATE YOU</p>
        <p className="opening-description">A few wishes, a little music, and a universe<br className="desktop-only"/> of things worth remembering.</p>
        <button className="opening-enter" onClick={()=>{setSpark(true);setTimeout(()=>setEntered(true),260)}}>ENTER YOUR UNIVERSE <ArrowUpRight size={15}/></button>
        <span className="opening-footnote">MADE WITH CARE · MADE JUST FOR YOU</span>
      </motion.div>
      {spark&&<motion.div className="opening-flash" initial={{opacity:0,scale:.2}} animate={{opacity:1,scale:3}} transition={{duration:.35}}/>}
    </motion.div>}
  </AnimatePresence>;
}

function App() {
  useEffect(()=>{document.body.classList.add("ready");return()=>document.body.classList.remove("ready")},[]);
  return <><OpeningExperience/><Ambient/><Header/><main><Hero/><Story/><Interlude/><Memories/><Wishes/><Letter/><CreativeKeepsakes/><BirthdayCake/><Final/></main><footer className="site-footer"><span>© A SMALL UNIVERSE FOR PRACHI</span><a href="#home">BACK TO THE BEGINNING <ArrowUpRight size={12}/></a></footer></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
