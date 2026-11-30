import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Volume2, VolumeX, Sparkles, Heart, Play, Pause, X, Stars, Moon, Sun, Flower2, Gift, Camera, Music2, Mail, ChevronRight } from "lucide-react";
import "./styles.css";

const photos = [
  { src:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85", title:"Little things", note:"The smallest moments can become the brightest memories." },
  { src:"https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=85", title:"Golden hours", note:"Some days deserve to be kept a little longer." },
  { src:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85", title:"Soft beginnings", note:"A new page, with a thousand beautiful possibilities." },
  { src:"https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85", title:"A little wonder", note:"May life keep surprising you in the loveliest ways." }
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

function Story() {
  return <section className="story section-pad" id="story">
    <div className="section-index"><span>01</span><i/></div>
    <Reveal className="story-heading"><p className="eyebrow">A NOTE FROM THE UNIVERSE</p><h2>Some people make<br/>the ordinary feel <em>extraordinary.</em></h2></Reveal>
    <div className="story-grid">
      <Reveal className="story-art" delay={.1}><div className="art-frame"><div className="art-sun"/><div className="art-horizon"/><div className="art-caption">A softer kind of magic</div><div className="art-number">03 <small> / XII</small></div></div><div className="art-side-note">A new orbit begins<br/>around the sun.</div></Reveal>
      <Reveal className="story-copy" delay={.2}><span className="quote-mark">“</span><p>Today is a reminder that the world became a little brighter the day you arrived in it.</p><p>So here's a small pause in the middle of everything — just to celebrate you, the person you are, and all the beautiful things still waiting to find you.</p><div className="signature-line"><span/> WITH THE WARMEST WISHES</div></Reveal>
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
    <div className="memory-grid">{photos.map((p,i)=><Reveal key={p.title} delay={i*.08} className={"memory-card memory-"+i}><button onClick={()=>setSelected(p)} aria-label={"Open "+p.title}><img src={p.src} alt={p.title} loading="lazy"/><span className="memory-shade"/><span className="memory-meta"><small>KEEPSAKE 0{i+1}</small><b>{p.title}</b></span><span className="memory-open"><ArrowUpRight size={17}/></span></button></Reveal>)}</div>
    {selected&&<div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><button className="lightbox-close" aria-label="Close"><X/></button><div className="lightbox-card" onClick={e=>e.stopPropagation()}><img src={selected.src} alt={selected.title}/><div><span className="eyebrow">A LITTLE KEEPSAKE</span><h3>{selected.title}</h3><p>{selected.note}</p></div></div></div>}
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
  return <section className="letter-section section-pad" id="letter">
    <div className="section-index"><span>04</span><i/></div>
    <Reveal className="letter-heading"><p className="eyebrow">SOMETHING FROM THE HEART</p><h2>And one thing<br/>I wanted to <em>tell you.</em></h2></Reveal>
    <Reveal className="letter-layout" delay={.12}>
      <div className="letter-decoration"><div className="letter-stamp"><Flower2 size={24}/><span>FOR YOU</span></div><div className="letter-date">03 / 12</div></div>
      <div className="letter-paper">
        <div className="paper-topline"><span>A LITTLE LETTER</span><span>JUST FOR PRACHI</span></div>
        {!open?<><p className="letter-teaser">Some words are better opened slowly.</p><button className="open-letter" onClick={()=>setOpen(true)}>Open your letter <ArrowUpRight size={16}/></button></>:<motion.div className="letter-body" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><p>Dear Prachi,</p><p>I hope this birthday gives you a hundred little reasons to feel happy — the kind of happiness that stays even after the candles go out.</p><p>Keep being curious, keep choosing what makes your heart feel alive, and never make yourself smaller to fit into a world that has so much room for you.</p><p>May the year ahead be kind, exciting, full of new memories, and unmistakably yours.</p><p className="letter-signoff">Wishing you the loveliest birthday,<br/><em>Always cheering for you.</em></p></motion.div>}
      </div>
    </Reveal>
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

function App() {
  useEffect(()=>{document.body.classList.add("ready");return()=>document.body.classList.remove("ready")},[]);
  return <><Ambient/><Header/><main><Hero/><Story/><Interlude/><Memories/><Wishes/><Letter/><Final/></main><footer className="site-footer"><span>© A SMALL UNIVERSE FOR PRACHI</span><a href="#home">BACK TO THE BEGINNING <ArrowUpRight size={12}/></a></footer></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
