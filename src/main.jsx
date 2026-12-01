import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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

function CreativeKeepsakes() {
  const [videoUrl,setVideoUrl]=useState("");
  const [audioUrl,setAudioUrl]=useState("");
  const [videoName,setVideoName]=useState("");
  const [audioName,setAudioName]=useState("");
  useEffect(()=>()=>{if(videoUrl)URL.revokeObjectURL(videoUrl);if(audioUrl)URL.revokeObjectURL(audioUrl)},[videoUrl,audioUrl]);
  return <>
    <section className="creator-section section-pad" id="your-film">
      <div className="section-index"><span>05</span><i/></div>
      <Reveal className="section-title"><p className="eyebrow">A MEMORY IN MOTION</p><h2>Your little <em>birthday film.</em></h2><p>A place for the video you are going to make for her. Upload it here when it is ready.</p></Reveal>
      <div className="creator-frame video-frame">
        {videoUrl?<video className="uploaded-video" src={videoUrl} controls playsInline/>:<div className="upload-placeholder"><div className="upload-orbit"><Camera size={27}/></div><span className="eyebrow">THE PREMIERE</span><h3>A story only you could make.</h3><p>Your edited birthday video will live right here.</p><label className="upload-button">Add your video <ArrowUpRight size={15}/><input type="file" accept="video/*" onChange={e=>{const f=e.target.files?.[0];if(f){setVideoUrl(URL.createObjectURL(f));setVideoName(f.name)}}}/></label></div>}
        {videoUrl&&<div className="media-caption"><span>{videoName}</span><button onClick={()=>{URL.revokeObjectURL(videoUrl);setVideoUrl("");setVideoName("")}}>Replace video</button></div>}
      </div>
    </section>
    <section className="creator-section song-section section-pad" id="your-song">
      <div className="section-index"><span>06</span><i/></div>
      <Reveal className="section-title"><p className="eyebrow">A SOUNDTRACK FOR HER DAY</p><h2>A song made <em>with feeling.</em></h2><p>When your original song is ready, add the audio here. It will have its own little listening room.</p></Reveal>
      <div className="song-card">
        <div className="vinyl-art"><div className="vinyl-disc"><div className="vinyl-label"><Music2 size={22}/></div></div></div>
        <div className="song-details"><span className="eyebrow">AN ORIGINAL, JUST FOR PRACHI</span><h3>{audioName||"The song is still being written."}</h3><p>A melody to keep long after today.</p>
          {audioUrl?<audio className="audio-player" src={audioUrl} controls/>:<label className="upload-button">Add your song <Music2 size={15}/><input type="file" accept="audio/*" onChange={e=>{const f=e.target.files?.[0];if(f){setAudioUrl(URL.createObjectURL(f));setAudioName(f.name)}}}/></label>}
          {audioUrl&&<button className="replace-audio" onClick={()=>{URL.revokeObjectURL(audioUrl);setAudioUrl("");setAudioName("")}}>Replace audio</button>}
        </div>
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
      <div className="cake-body"><div className="cake-icing"/><div className="cake-drip d1"/><div className="cake-drip d2"/><div className="cake-drip d3"/><div className="cake-drip d4"/><div className="cake-decoration" aria-hidden="true"/></div>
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
