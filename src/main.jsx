import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Volume2, VolumeX, Sparkles, Heart, Play, Pause, X, Stars, Moon, Sun, Flower2, Gift, Camera, Music2, Mail, ChevronRight } from "lucide-react";
import "./styles.css";

const photos = [
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-then-01.webp", title:"The little beginnings", note:"Little Prachi, all dressed up for school. Those school days must have been fun!" , alt:"Prachi as a young school student in uniform" },
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-then-02.webp", title:"A younger, quieter chapter", note:"Such a cute little picture. Childhood really has its own kind of charm.", alt:"Prachi in a pink childhood outfit" },
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-now-01.webp", title:"Golden-hour grace", note:"That beautiful yellow outfit and the way you carry it. This picture has such a lovely vibe.", alt:"Prachi in a yellow traditional outfit" },
  { src:"https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-now-02.webp", title:"Her own kind of confidence", note:"Just Prachi being Prachi. Simple, stylish, and effortlessly pretty.", alt:"Prachi in a black top and beige trousers" }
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
    <motion.div className="hero-floral-ornament" aria-hidden="true" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:1.05,duration:1.2}}>
      <FlowerArt type="rose" size={72}/><FlowerArt type="lily" size={86}/><FlowerArt type="tulip" size={66}/>
    </motion.div>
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
      <radialGradient id={"petal-"+type+"-"+uid} cx="35%" cy="28%">
        <stop offset="0%" stopColor={type==="daisy"?"#fff4e6":type==="rose"?"#f7c5c7":type==="lily"?"#fffaf0":"#f9d5cf"}/>
        <stop offset="100%" stopColor={type==="daisy"?"#d8aeb5":type==="rose"?"#a96a83":type==="lily"?"#d5a8a1":"#bd7c91"}/>
      </radialGradient>
      <radialGradient id={"heart-"+type+"-"+uid} cx="35%" cy="30%"><stop offset="0%" stopColor="#ffe5ae"/><stop offset="100%" stopColor="#bd805d"/></radialGradient>
    </defs>
    {type==="lily"?<>
      {Array.from({length:6},(_,i)=><path key={i} d="M50 57 C35 43 27 18 50 4 C73 18 65 43 50 57Z" transform={"rotate("+(i*60)+" 50 50)"} fill={"url(#petal-"+type+"-"+uid+")"} stroke="#d9b8a9" strokeWidth="1.1"/>)}
      <path d="M50 49 L50 28 M50 49 L37 34 M50 49 L63 34" stroke="#a78357" strokeWidth="2" strokeLinecap="round"/><circle cx="50" cy="49" r="4" fill="#c69a55"/>
    </>:type==="tulip"?<>
      <path d="M50 78 C33 65 20 43 34 19 C41 31 46 28 50 8 C55 28 61 31 67 19 C81 43 67 65 50 78Z" fill={"url(#petal-tulip-"+uid+")"} stroke="#e4b8b0" strokeWidth="1.2"/>
      <path d="M50 73 C44 54 45 34 50 12 C55 35 57 54 50 73Z" fill="#f6d1c2" opacity=".42"/>
    </>:Array.from({length:petals},(_,i)=><ellipse key={i} cx="50" cy={type==="rose"?25:23} rx={type==="rose"?12:8} ry={type==="rose"?23:17} transform={"rotate("+(i*360/petals)+" 50 50)"} fill={"url(#petal-"+type+"-"+uid+")"} stroke={type==="daisy"?"#f0d7d0":"#e8b9b6"} strokeWidth=".8"/>)}
    {type==="rose"&&<><circle cx="50" cy="50" r="17" fill="#bd7b8d"/><path d="M50 36 C64 38 65 53 54 59 C44 65 34 56 40 47 C45 40 56 43 56 50 C56 55 50 57 47 53" fill="none" stroke="#f4c3bb" strokeWidth="5" strokeLinecap="round"/></>}
    {type==="daisy"&&<circle cx="50" cy="50" r="10" fill={"url(#heart-"+type+"-"+uid+")"} stroke="#f3d89d" strokeWidth="1"/>}
    {type==="tulip"&&<path d="M50 35 C54 42 55 48 50 55 C45 48 46 42 50 35Z" fill="#f6e0cf" opacity=".48"/>}
  </svg>;
}

function FlowerGlyph({type,x,y,index}) {
  const petals=type==="daisy"?10:type==="rose"?9:0;
  return <g transform={"translate("+x+" "+y+")"}>
    <g className="atelier-flower" style={{"--flower-index":index}}>
      {type==="lily"?<>
        {Array.from({length:6},(_,i)=><path key={i} d="M0 5 C-15 -8 -18 -29 0 -44 C18 -29 15 -8 0 5Z" transform={"rotate("+(i*60)+")"} fill="url(#atelierLily)" stroke="#d9b8a9" strokeWidth="1.1"/>)}
        <path d="M0 0 L0 -19 M0 0 L-12 -14 M0 0 L12 -14" stroke="#a78357" strokeWidth="1.8" strokeLinecap="round"/><circle cy="0" r="3.2" fill="#c69a55"/>
      </>:type==="tulip"?<>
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
    {id:"lily",name:"Ivory lily",note:"Soft & graceful"},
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
            <radialGradient id="atelierLily" cx="35%" cy="28%"><stop offset="0" stopColor="#fffaf0"/><stop offset="1" stopColor="#d5a8a1"/></radialGradient>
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
  const fullText = "Happy Birthday Prachi!!\n\nI'm really glad we became friends. From playing games together to doing random bakwas, I genuinely enjoy all those little moments with u. I know I'm a bit weird sometimes hehe and I'm sorry I never really come to meet u, it's just that I get shy for some reason lol.\n\nI honestly hope our friendship stays just the way it is pure, comfortable and full of random bakwas. Never stop being the person you are. Stay happy, keep smiling and enjoy ur day to the fullest. U deserve the best!";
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
    <Reveal className="letter-heading"><p className="eyebrow">SOMETHING FROM THE KIDNEY</p><h2>And one thing<br/>I wanted to <em>tell you.</em></h2></Reveal>
    <Reveal className="letter-layout" delay={.12}>
      <div className="letter-decoration"><div className="letter-stamp"><Flower2 size={24}/><span>FOR YOU</span></div><div className="letter-date">03 / 12</div></div>
      <div className="letter-paper">
        <div className="paper-topline"><span>A LITTLE LETTER</span><span>JUST FOR PRACHI</span></div>
        {!open?<><p className="letter-teaser">Some words are better opened slowly.</p><button className="open-letter" onClick={()=>setOpen(true)}>Open your letter <ArrowUpRight size={16}/></button></>:<div className="letter-body typewriter-body"><p className="typed-copy">{typed}<span className="type-caret">|</span></p></div>}
      </div>
    </Reveal>
  </section>;
}

function CreativeKeepsakes() {
  const base=import.meta.env.BASE_URL;

  const audioRef=React.useRef(null);
  const [playing,setPlaying]=useState(false);
  const [audioReady,setAudioReady]=useState(false);
  const [audioError,setAudioError]=useState(false);
  const [elapsed,setElapsed]=useState(0);
  const [duration,setDuration]=useState(0);
  const formatTime=(value)=>{
    if(!Number.isFinite(value)||value<0)return "0:00";
    return Math.floor(value/60)+":"+String(Math.floor(value%60)).padStart(2,"0");
  };
  const toggleAudio=async()=>{
    const audio=audioRef.current;
    if(!audio||audioError)return;
    if(audio.paused){try{await audio.play()}catch(e){setAudioError(true);setPlaying(false)}}
    else audio.pause();
  };
  const seekAudio=(value)=>{
    const audio=audioRef.current;
    if(!audio||!duration)return;
    const next=Math.min(duration,Math.max(0,Number(value)));
    audio.currentTime=next;
    setElapsed(next);
  };
  const videoRef=React.useRef(null);
  const [videoOpen,setVideoOpen]=useState(false);
  const [playbackBlocked,setPlaybackBlocked]=useState(false);
  const [mediaError,setMediaError]=useState(false);
  const poster="https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-now-01.webp";
  const openVideo=()=>{
    setPlaybackBlocked(false);
    setVideoOpen(true);
    const player=videoRef.current;
    if(player){
      try{player.currentTime=0}catch(e){}
      const promise=player.play();
      if(promise?.catch)promise.catch(()=>setPlaybackBlocked(true));
    }
  };
  const closeVideo=()=>{
    const player=videoRef.current;
    if(player){player.pause();try{player.currentTime=0}catch(e){}}
    setVideoOpen(false);
    setPlaybackBlocked(false);
  };
  useEffect(()=>{
    if(!videoOpen)return;
    const onKey=(event)=>{if(event.key==="Escape")closeVideo()};
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[videoOpen]);
  return <>
    <style>{`\n      .clip-edit-wrap{width:min(100%,760px);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:20px}\n      .clip-cover-frame{position:relative;padding:9px;border-radius:29px;background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(217,184,137,.2) 35%,rgba(255,255,255,.035) 72%);box-shadow:0 32px 90px rgba(0,0,0,.34),0 0 65px rgba(191,137,157,.08)}\n      .clip-cover{position:relative;isolation:isolate;display:block;width:min(calc(100vw - 62px),360px,42.75svh);aspect-ratio:9/16;max-height:76svh;overflow:hidden;border:1px solid rgba(255,250,238,.9);border-radius:21px;padding:0;background:radial-gradient(ellipse at 50% 32%,#fffef9 0%,#f7f0e4 54%,#e9dcc6 100%);color:#55422f;text-align:left;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}\n      .clip-cover:focus-visible{outline:2px solid #f0d3ad;outline-offset:5px}\n            .gift-paper-glow{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(135deg,transparent 0 25px,rgba(174,139,91,.045) 26px 27px,transparent 28px 52px),radial-gradient(ellipse at 50% 55%,rgba(255,255,255,.7),transparent 60%)}
      .gift-cover-top{position:absolute;top:22px;left:20px;right:20px;display:flex;justify-content:space-between;gap:8px;color:#9a805b;font-size:6px;letter-spacing:.2em;font-weight:600}
      .gift-cover-top span:last-child{color:#b59660}
      .gift-spark{position:absolute;color:#c5a36e;text-shadow:0 2px 10px rgba(170,133,81,.25)}
      .gift-spark-one{top:17%;left:15%;font-size:22px}.gift-spark-two{top:23%;right:14%;font-size:13px}.gift-spark-three{top:46%;right:12%;font-size:19px}
      .gift-box-scene{position:absolute;left:50%;top:43%;width:78%;height:39%;transform:translate(-50%,-50%);filter:drop-shadow(0 22px 15px rgba(105,77,43,.2));transition:transform .55s cubic-bezier(.2,.75,.2,1)}
      .clip-cover:hover .gift-box-scene{transform:translate(-50%,-53%) rotate(-1deg) scale(1.035)}
      .gift-box-shadow{position:absolute;left:8%;right:8%;bottom:0;height:17%;border-radius:50%;background:rgba(111,83,48,.18);filter:blur(12px)}
      .gift-box-body{position:absolute;left:8%;right:8%;top:27%;bottom:0;overflow:hidden;border:1px solid #d5c19d;border-radius:3px 3px 7px 7px;background:linear-gradient(110deg,#fffdf7 0%,#f5eddd 48%,#e9dcc5 100%);box-shadow:inset 8px 0 14px rgba(255,255,255,.7),inset -9px 0 15px rgba(158,123,75,.13)}
      .gift-pattern{position:absolute;inset:9% 4%;color:rgba(178,145,96,.35);font-size:clamp(13px,4vw,19px);line-height:2.15;text-align:center;letter-spacing:.22em}
      .gift-ribbon-vertical{position:absolute;top:0;bottom:0;left:40%;width:20%;background:linear-gradient(90deg,#a77b3d,#e8cc91 35%,#fff0c9 52%,#c49a58 100%)}
      .gift-ribbon-horizontal{position:absolute;left:0;right:0;top:38%;height:17%;background:linear-gradient(180deg,#b68b4c,#f3d99e 45%,#c49a58)}
      .gift-box-lid{position:absolute;left:3%;right:3%;top:20%;height:17%;border:1px solid #cbb58e;border-radius:4px;background:linear-gradient(180deg,#fffef8,#e9dcc6);box-shadow:0 5px 8px rgba(103,76,42,.19)}
      .gift-lid-ribbon{position:absolute;left:38%;width:24%;top:0;bottom:0;background:linear-gradient(90deg,#a77b3d,#f4dca4 50%,#bf9554)}
      .gift-bow{position:absolute;z-index:3;top:5%;left:50%;width:48%;height:30%;transform:translateX(-50%)}
      .gift-bow i{position:absolute;top:12%;width:49%;height:65%;border:7px solid #c69d5f;background:linear-gradient(145deg,#f8e5b7,#c69a58);box-shadow:inset 0 0 8px rgba(255,255,255,.7),0 3px 6px rgba(99,68,31,.18)}
      .gift-bow i:first-child{left:0;border-radius:90% 12% 80% 20%;transform:rotate(20deg)}
      .gift-bow i:nth-child(2){right:0;border-radius:12% 90% 20% 80%;transform:rotate(-20deg)}
      .gift-bow b{position:absolute;left:50%;top:38%;width:19%;height:26%;transform:translateX(-50%) rotate(45deg);border-radius:3px;background:linear-gradient(135deg,#f9e4b1,#b48648)}
      .gift-tag{position:absolute;right:0;bottom:1%;z-index:4;width:27%;height:32%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transform:rotate(7deg);background:linear-gradient(135deg,#fffdf8,#e8dcc8);border:1px solid #cdbb9b;box-shadow:0 5px 9px rgba(91,66,35,.16);clip-path:polygon(0 0,100% 0,100% 84%,50% 100%,0 84%)}
      .gift-tag span{font-size:6px;letter-spacing:.2em;color:#a38a64}.gift-tag strong{font:italic 16px var(--serif);color:#765a37}.gift-tag small{font-size:6px;color:#a38a64}
      .gift-cover-copy{position:absolute;left:14px;right:14px;top:68%;text-align:center}
      .gift-kicker{display:block;color:#a38a64;font-size:6px;letter-spacing:.26em;font-weight:600}
      .gift-title{display:block;margin-top:7px;color:#57432f;font:clamp(25px,7.2vw,34px)/1.05 var(--serif);letter-spacing:-.025em}
      .gift-title em{display:block;color:#b28a51;font-weight:400}
      .gift-caption{display:block;margin-top:8px;color:#927d61;font-size:8px;letter-spacing:.07em}
      .gift-open-hint{position:absolute;left:50%;top:84%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:9px;white-space:nowrap;color:#8a6b42;font-size:7px;letter-spacing:.22em;font-weight:700}
      .gift-open-icon{width:24px;height:24px;display:grid;place-items:center;border:1px solid rgba(170,133,76,.55);border-radius:50%;background:rgba(255,255,255,.55)}
      .gift-open-icon svg{width:9px;height:9px;margin-left:2px}
      .gift-open-arrow{font-size:13px;color:#b28a51;transition:transform .3s}.clip-cover:hover .gift-open-arrow{transform:translate(3px,-3px)}
      .gift-cover-bottom{position:absolute;left:20px;right:20px;bottom:18px;display:flex;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid rgba(163,132,89,.35);color:#9b8666;font-size:5px;letter-spacing:.17em}
.clip-cover-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 26%;z-index:-3;filter:saturate(.84) contrast(1.03);transform:scale(1.015);transition:transform 1s cubic-bezier(.2,.7,.2,1),filter .7s}\n      .clip-cover:hover .clip-cover-photo{transform:scale(1.065);filter:saturate(1) contrast(1.04)}\n      .clip-cover-shade{position:absolute;inset:0;z-index:-2;background:linear-gradient(180deg,rgba(13,10,18,.58) 0%,rgba(13,10,18,.08) 29%,rgba(13,10,18,.12) 48%,rgba(13,10,18,.88) 100%),linear-gradient(90deg,rgba(22,12,24,.25),transparent 60%)}\n      .clip-cover-glow{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 43%,rgba(255,220,179,.19),transparent 43%),linear-gradient(135deg,rgba(255,255,255,.12),transparent 32%,transparent 70%,rgba(221,177,147,.12))}\n      .clip-cover-top{position:absolute;top:20px;left:20px;right:20px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n      .clip-cover-brand{display:flex;align-items:center;gap:8px;color:#fff1dc;font-size:7px;letter-spacing:.23em;font-weight:600}\n      .clip-cover-brand i{width:6px;height:6px;border-radius:50%;background:#e6c49b;box-shadow:0 0 13px #e6c49b}\n      .clip-cover-count{color:rgba(255,246,236,.8);font-size:7px;letter-spacing:.2em}\n      .clip-cover-rule{position:absolute;top:62px;left:20px;right:20px;height:1px;background:linear-gradient(90deg,rgba(255,235,211,.65),rgba(255,255,255,.08),transparent)}\n      .clip-cover-center{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:13px;width:100%}\n      .clip-play-ring{width:78px;height:78px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,244,227,.72);background:rgba(29,20,31,.28);backdrop-filter:blur(9px);box-shadow:0 0 0 9px rgba(255,255,255,.055),0 12px 40px rgba(0,0,0,.28);transition:transform .35s,background .35s,box-shadow .35s}\n      .clip-play-ring svg{width:23px;height:23px;margin-left:4px;color:#fff4e6;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}\n      .clip-cover:hover .clip-play-ring{transform:scale(1.08);background:rgba(217,184,137,.28);box-shadow:0 0 0 13px rgba(255,255,255,.06),0 14px 48px rgba(0,0,0,.34)}\n      .clip-tap-label{font-size:7px;letter-spacing:.26em;color:#fff1df;text-shadow:0 2px 10px rgba(0,0,0,.4)}\n      .clip-cover-copy{position:absolute;left:18px;right:18px;bottom:75px;text-align:center}.clip-cover-name{font:clamp(43px,12vw,58px)/.95 var(--serif);letter-spacing:.025em!important;font-weight:600!important;color:#fff7ef!important;text-shadow:0 4px 30px rgba(0,0,0,.5)}.clip-cover-subtitle{display:block;margin-top:8px;color:#f1d0a7;font-size:9px;letter-spacing:.34em;font-weight:600}.clip-cover-caption{margin-top:13px!important;font-size:9px!important;letter-spacing:.1em!important}\n      .clip-cover-kicker{display:block;margin-bottom:13px;color:#f0d2ab;font-size:7px;letter-spacing:.3em;font-weight:500}\n      .clip-cover-title{display:block;font:clamp(31px,8vw,42px)/1.05 var(--serif);letter-spacing:-.035em;color:#fff5ed;text-shadow:0 3px 24px rgba(0,0,0,.32)}\n      .clip-cover-title em{display:block;margin-top:3px;color:#f0d0a8;font-weight:400}\n      .clip-cover-caption{display:block;margin-top:13px;color:rgba(255,245,236,.83);font-size:9px;letter-spacing:.06em}\n      .clip-cover-bottom{position:absolute;left:20px;right:20px;bottom:19px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid rgba(255,239,222,.35);color:rgba(255,242,229,.86);font-size:6px;letter-spacing:.19em}\n      .clip-cover-bottom span:last-child{color:#f0d2ab}\n      .clip-poster-note{display:flex;align-items:center;justify-content:center;gap:13px;color:#a99aaa;font-size:7px;letter-spacing:.2em;text-align:center}\n      .clip-poster-note i{display:block;width:25px;height:1px;background:rgba(217,184,137,.44)}\n      .clip-modal{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:22px;background:rgba(8,6,13,.94);backdrop-filter:blur(22px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .35s,visibility .35s}\n      .clip-modal.is-open{opacity:1;visibility:visible;pointer-events:auto}\n      .clip-modal:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(140,97,124,.2),transparent 58%)}\n      .clip-modal-inner{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:13px;width:100%;max-height:94svh;transform:translateY(18px) scale(.975);transition:transform .45s cubic-bezier(.2,.75,.2,1)}\n      .clip-modal.is-open .clip-modal-inner{transform:translateY(0) scale(1)}\n      .clip-modal-top{width:min(100%,430px);display:flex;align-items:center;justify-content:space-between;padding:0 2px;color:#d9b889;font-size:7px;letter-spacing:.22em}\n      .clip-close{width:37px;height:37px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.23);border-radius:50%;background:rgba(255,255,255,.07);color:#fff;cursor:pointer;transition:transform .25s,background .25s}\n      .clip-close:hover{transform:rotate(90deg);background:rgba(255,255,255,.15)}\n      .clip-video-shell{position:relative;width:min(calc(100vw - 46px),390px,48svh);aspect-ratio:9/16;max-height:88svh;padding:5px;border:1px solid rgba(230,195,157,.45);border-radius:17px;background:linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.025));box-shadow:0 30px 100px rgba(0,0,0,.55),0 0 45px rgba(205,155,166,.09);overflow:hidden}\n      .clip-video{display:block;width:100%;height:100%;aspect-ratio:9/16;object-fit:contain;border-radius:11px;background:#050407}\n      .clip-media-error{position:absolute;inset:5px;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:25px;text-align:center;border-radius:11px;background:rgba(12,9,17,.94);color:#f3e7df}\n      .clip-media-error svg{color:#d9b889}\n      .clip-media-error b{font:24px var(--serif);font-weight:400}\n      .clip-media-error span{max-width:290px;color:#b9a9b7;font-size:11px;line-height:1.8}\n      .clip-play-hint{color:#d3c2d0;font-size:9px;letter-spacing:.08em;text-align:center}\n      .clip-modal-foot{color:#8e7d90;font-size:7px;letter-spacing:.2em;text-align:center}\n      @media(max-width:600px){\n        .clip-cover-frame{padding:7px;border-radius:24px}.gift-cover-top{top:17px;left:15px;right:15px;font-size:5px}.gift-box-scene{width:84%;height:37%;top:42%}.gift-cover-copy{top:67%}.gift-title{font-size:clamp(24px,7.5vw,30px)}.gift-open-hint{top:84%;font-size:6px}.gift-cover-bottom{left:14px;right:14px;bottom:14px;font-size:4.5px}\n        .clip-cover{width:min(calc(100vw - 56px),330px,42.75svh);border-radius:17px}\n        .clip-cover-top{top:16px;left:16px;right:16px}\n        .clip-cover-rule{top:54px;left:16px;right:16px}\n        .clip-cover-copy{left:14px;right:14px;bottom:65px}.clip-cover-name{font-size:clamp(42px,13vw,52px)}.clip-cover-subtitle{font-size:8px}\n        .clip-cover-title{font-size:clamp(30px,9vw,37px)}\n        .clip-cover-bottom{left:16px;right:16px;bottom:15px;font-size:5.5px}\n        .clip-play-ring{width:68px;height:68px}\n        .clip-poster-note{font-size:6px;letter-spacing:.16em;gap:9px}\n        .clip-modal{padding:12px}\n        .clip-modal-inner{gap:9px}\n        .clip-modal-top{font-size:6px}\n        .clip-video-shell{width:min(calc(100vw - 30px),360px,48svh);border-radius:13px}\n      }\n      @media(prefers-reduced-motion:reduce){\n        .gift-box-scene,.gift-open-arrow,.clip-modal,.clip-modal-inner,.clip-close{transition:none!important}\n      }\n
      .birthday-player{position:relative;width:min(100%,900px);margin:0 auto;padding:clamp(19px,4vw,34px);overflow:hidden;border:1px solid rgba(221,187,151,.24);border-radius:25px;background:radial-gradient(ellipse at 15% 0%,rgba(193,143,159,.15),transparent 46%),linear-gradient(145deg,rgba(37,28,47,.96),rgba(18,14,27,.98));box-shadow:0 32px 90px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.06)}
      .birthday-player:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.025) 48%,transparent 72%)}
      .birthday-player-head,.birthday-player-foot{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px}
      .birthday-player-head{padding-bottom:17px;border-bottom:1px solid rgba(224,190,153,.15)}
      .birthday-player-label,.birthday-player-tag,.birthday-player-foot{font-size:7px;letter-spacing:.2em;color:#b7a5b4}
      .birthday-player-label{display:flex;align-items:center;gap:9px;color:#e3c49f}
      .birthday-player-label i{width:6px;height:6px;border-radius:50%;background:#d9b889;box-shadow:0 0 12px #d9b889}
      .birthday-player-tag{padding:8px 11px;border:1px solid rgba(217,184,137,.22);border-radius:30px;color:#d7bd9b}
      .birthday-player-body{position:relative;display:grid;grid-template-columns:.78fr 1.22fr;align-items:center;gap:clamp(20px,5vw,58px);padding:clamp(25px,5vw,48px) 0}
      .birthday-record-wrap{position:relative;width:min(100%,265px);aspect-ratio:1;margin:auto;display:grid;place-items:center}
      .birthday-record-glow{position:absolute;inset:9%;border-radius:50%;background:rgba(200,151,159,.16);filter:blur(28px);pointer-events:none}
      .birthday-record{position:relative;width:100%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:repeating-radial-gradient(circle,#110e18 0 3px,#282032 4px 5px,#17121e 6px 8px);border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 40px rgba(0,0,0,.42),inset 0 0 0 7px rgba(255,255,255,.018);animation:birthdayRecordSpin 18s linear infinite;animation-play-state:paused}
      .birthday-record:before{content:"";position:absolute;inset:8%;border:1px solid rgba(255,255,255,.05);border-radius:50%}
      .birthday-record-center{width:31%;aspect-ratio:1;border:6px solid #292135;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#4b3546;background:radial-gradient(circle at 35% 28%,#f5ddc9,#c99d9d 80%);box-shadow:0 0 22px rgba(226,181,158,.16)}
      .birthday-record-center span{font:italic 11px var(--serif);color:#705064}
      .birthday-record-wrap.is-playing .birthday-record{animation-play-state:running}
      .birthday-player-info{min-width:0}
      .birthday-player-info>.eyebrow{font-size:7px;letter-spacing:.24em;color:#d9b889}
      .birthday-player-info h3{margin:10px 0 7px;font:clamp(25px,4vw,38px)/1.12 var(--serif);font-weight:400;color:#f6eae5}
      .birthday-player-info>p{margin:0;color:#b7a8b7;font-size:12px;line-height:1.7}
      .birthday-wave{height:48px;display:flex;align-items:center;justify-content:space-between;gap:3px;margin:21px 0 11px;overflow:hidden}
      .birthday-wave i{display:block;flex:1;max-width:5px;height:var(--wave-height);min-width:2px;border-radius:5px;background:linear-gradient(180deg,#e8c99d,#ae8091);opacity:.67;transform:scaleY(.38);transform-origin:center;transition:opacity .3s}
      .birthday-wave.is-playing i{opacity:1;animation:waveDance .82s ease-in-out var(--wave-delay) infinite alternate}
      .birthday-timeline{display:grid;grid-template-columns:34px minmax(0,1fr) 34px;align-items:center;gap:10px;color:#a99aa9;font-size:9px;font-variant-numeric:tabular-nums}
      .birthday-timeline input{appearance:none;width:100%;height:4px;border-radius:9px;background:linear-gradient(90deg,#d9b889,#a77e91);cursor:pointer;outline:none}
      .birthday-timeline input::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border:2px solid #f8eadb;border-radius:50%;background:#ba91a1;box-shadow:0 0 0 4px rgba(217,184,137,.12)}
      .birthday-timeline input::-moz-range-thumb{width:9px;height:9px;border:2px solid #f8eadb;border-radius:50%;background:#ba91a1}
      .birthday-timeline input:disabled{opacity:.42;cursor:default}
      .birthday-player-controls{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px}
      .birthday-track-state,.birthday-sound-note{font-size:7px;letter-spacing:.16em;color:#a99aaa}
      .birthday-sound-note{display:flex;align-items:center;gap:6px;color:#d7bd9b}
      .birthday-play-button{width:54px;height:54px;flex:0 0 54px;display:grid;place-items:center;border:1px solid rgba(255,237,213,.85);border-radius:50%;background:linear-gradient(145deg,#f1d9b8,#c49a6d);color:#332638;box-shadow:0 0 0 7px rgba(221,187,151,.08),0 10px 24px rgba(0,0,0,.24);cursor:pointer;transition:transform .25s,box-shadow .25s,opacity .25s}
      .birthday-play-button:not(:disabled):hover{transform:scale(1.07);box-shadow:0 0 0 10px rgba(221,187,151,.1),0 13px 30px rgba(0,0,0,.3)}
      .birthday-play-button:disabled{opacity:.4;cursor:default}
      .birthday-audio-error{margin:13px 0 0!important;padding:10px 12px;border:1px solid rgba(224,166,155,.2);border-radius:9px;background:rgba(224,166,155,.055);color:#d9b4ad!important;font-size:10px!important;line-height:1.6}
      .birthday-audio-error code{color:#f1d5b4;font-size:9px}
      .birthday-player-foot{padding-top:15px;border-top:1px solid rgba(224,190,153,.15);font-size:6px;letter-spacing:.18em}
      .birthday-player-foot span:last-child{color:#d3b58f}
      @keyframes birthdayRecordSpin{to{transform:rotate(360deg)}}
      @keyframes waveDance{from{transform:scaleY(.3)}to{transform:scaleY(1)}}
      @media(max-width:650px){
        .birthday-player{padding:17px 15px 14px;border-radius:20px}
        .birthday-player-head{padding-bottom:13px}
        .birthday-player-label,.birthday-player-tag{font-size:5.5px;letter-spacing:.14em}
        .birthday-player-body{grid-template-columns:1fr;gap:19px;padding:23px 0 19px}
        .birthday-record-wrap{width:min(48vw,178px)}
        .birthday-player-info h3{font-size:29px}
        .birthday-player-info>p{font-size:11px}
        .birthday-wave{margin:15px 0 9px;height:38px}
        .birthday-player-controls{margin-top:16px}
        .birthday-play-button{width:50px;height:50px;flex-basis:50px}
        .birthday-track-state,.birthday-sound-note{font-size:6px}
        .birthday-player-foot{font-size:5px;letter-spacing:.12em}
      }
      @media(prefers-reduced-motion:reduce){.birthday-record,.birthday-wave.is-playing i{animation:none!important}}
.birthday-audio-source{display:none!important}
`}</style>
    <section className="creator-section section-pad" id="your-film">
      <div className="section-index"><span>05</span><i/></div>
      <Reveal className="section-title">
        <p className="eyebrow">A LITTLE BIRTHDAY SURPRISE</p>
        <h2>Made just <em>for you.</em></h2>
        <p>Tap the cover. Your little birthday edit is waiting inside.</p>
      </Reveal>
      <div className="clip-edit-wrap">
        <div className="clip-cover-frame">
          <button className="clip-cover" type="button" onClick={openVideo} aria-label="Open and play Prachi's birthday video edit">
            <span className="gift-paper-glow"/>
            <span className="gift-cover-top"><span>WRAPPED WITH CARE</span><span>✦ A SPECIAL DAY ✦</span></span>
            <span className="gift-spark gift-spark-one">✧</span><span className="gift-spark gift-spark-two">✦</span><span className="gift-spark gift-spark-three">✧</span>
            <span className="gift-box-scene"><span className="gift-box-shadow"/><span className="gift-box-body"><span className="gift-pattern">✦　✧　✦<br/>　✧　✦　✧<br/>✦　✧　✦</span><span className="gift-ribbon-vertical"/><span className="gift-ribbon-horizontal"/></span><span className="gift-box-lid"><span className="gift-lid-ribbon"/></span><span className="gift-bow"><i/><i/><b/></span><span className="gift-tag"><span>TO</span><strong>Prachi</strong><small>with love ♡</small></span></span>
            <span className="gift-cover-copy"><span className="gift-kicker">A LITTLE SOMETHING FOR YOU</span><span className="gift-title">A gift,<em>just for you.</em></span><span className="gift-caption">There's a little surprise inside</span></span>
            <span className="gift-open-hint"><span className="gift-open-icon"><Play fill="currentColor"/></span><span>TAP TO UNWRAP</span><span className="gift-open-arrow">↗</span></span>
            <span className="gift-cover-bottom"><span>ONE SPECIAL DAY</span><span>SEALED WITH A SMILE · 01/01</span></span>
          </button>
        </div>
        <div className="clip-poster-note"><i/> YOUR BIRTHDAY SURPRISE IS ONE TAP AWAY <i/></div>
      </div>
    </section>

    <div className={"clip-modal"+(videoOpen?" is-open":"")} role="dialog" aria-modal={videoOpen?"true":"false"} aria-hidden={!videoOpen} onClick={e=>{if(e.target===e.currentTarget)closeVideo()}}>
      <div className="clip-modal-inner">
        <div className="clip-modal-top"><span>PRACHI · A LITTLE VIDEO EDIT</span><button className="clip-close" type="button" onClick={closeVideo} aria-label="Close video"><X size={18}/></button></div>
        <div className="clip-video-shell">
          <video ref={videoRef} className="clip-video" src="https://raw.githubusercontent.com/ajay277-1/prachi-celestial/main/prachi-birthday-film.mp4" controls playsInline preload="metadata" poster={poster} onError={()=>setMediaError(true)} onCanPlay={()=>setMediaError(false)}>Your browser does not support video playback.</video>
          {mediaError&&<div className="clip-media-error"><Play size={24}/><b>Video file not found yet</b><span>The video could not be loaded. Check your internet connection and make sure prachi-birthday-film.mp4 is uploaded in the repository.</span></div>}
        </div>
        {playbackBlocked&&!mediaError&&<p className="clip-play-hint">Tap the play button below to start the video. Sound is on.</p>}
        <span className="clip-modal-foot">VERTICAL VIDEO · SOUND INCLUDED</span>
      </div>
    </div>
    <section className="creator-section song-section section-pad" id="your-song">
      <div className="section-index"><span>06</span><i/></div>
      <Reveal className="section-title">
        <p className="eyebrow">A LITTLE BIRTHDAY TUNE</p>
        <h2>A song <em>for your day.</em></h2>
        <p>Bas ek chhota sa birthday surprise. Hope u enjoy it!</p>
      </Reveal>
      <div className="birthday-player">
        <div className="birthday-player-head">
          <span className="birthday-player-label"><i/> BIRTHDAY SPECIAL · TRACK 01</span>
          <span className="birthday-player-tag">MADE FOR PRACHI</span>
        </div>
        <div className="birthday-player-body">
          <div className={"birthday-record-wrap"+(playing?" is-playing":"")}>
            <div className="birthday-record">
              <div className="birthday-record-center"><Music2 size={27}/><span>P</span></div>
            </div>
            <span className="birthday-record-glow"/>
          </div>
          <div className="birthday-player-info">
            <span className="eyebrow">YOUR BIRTHDAY MIX</span>
            <h3>A little birthday tune</h3>
            <p>Something to play while u enjoy ur day.</p>
            <div className={"birthday-wave"+(playing?" is-playing":"")} aria-label={playing?"Audio is playing":"Audio player"}>
              {Array.from({length:42},(_,i)=><i key={i} style={{"--wave-height":(16+((i*17+11)%29))+"px","--wave-delay":(i%13)*-.11+"s"}}/>)}
            </div>
            <div className="birthday-timeline">
              <span>{formatTime(elapsed)}</span>
              <input aria-label="Seek through birthday track" type="range" min="0" max={duration||1} step="0.1" value={Math.min(elapsed,duration||1)} disabled={!audioReady||audioError} onChange={e=>seekAudio(e.target.value)}/>
              <span>{formatTime(duration)}</span>
            </div>
            <div className="birthday-player-controls">
              <span className="birthday-track-state">{audioError?"TRACK NOT AVAILABLE":playing?"NOW PLAYING":audioReady?"READY WHEN U ARE":"LOADING TRACK"}</span>
              <button className="birthday-play-button" type="button" onClick={toggleAudio} disabled={audioError} aria-label={playing?"Pause birthday track":"Play birthday track"}>
                {playing?<Pause fill="currentColor" size={22}/>:<Play fill="currentColor" size={22}/>}
              </button>
              <span className="birthday-sound-note"><Volume2 size={16}/> SOUND ON</span>
            </div>
            {audioError&&<p className="birthday-audio-error">Song file abhi website par nahi mila. MP3 ko <code>public/media/prachi-original-song.mp3</code> par upload karna hoga.</p>}
          </div>
        </div>
        <div className="birthday-player-foot"><span>PRESS PLAY & ENJOY</span><span>♫ &nbsp; A LITTLE BIRTHDAY SURPRISE</span></div>
        <audio className="birthday-audio-source" ref={audioRef} src={base+"media/prachi-original-song.mp3"} preload="metadata"
          onLoadedMetadata={e=>{setDuration(e.currentTarget.duration||0);setAudioReady(true);setAudioError(false)}}
          onDurationChange={e=>setDuration(e.currentTarget.duration||0)}
          onTimeUpdate={e=>setElapsed(e.currentTarget.currentTime||0)}
          onPlay={()=>setPlaying(true)}
          onPause={()=>setPlaying(false)}
          onEnded={()=>{setPlaying(false);setElapsed(0)}}
          onError={()=>{setAudioError(true);setAudioReady(false);setPlaying(false)}}/>
      </div>
    </section>
  </>;
}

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
