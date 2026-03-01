import { useState, useRef } from "react";

const T = {
  bg:"#f5f5f7", bgAlt:"#ffffff", surface:"rgba(255,255,255,0.72)",
  border:"rgba(0,0,0,0.08)", borderMid:"rgba(0,0,0,0.13)",
  text:"#1d1d1f", textSec:"#6e6e73", textTer:"#aeaeb2",
  blue:"#0a7aff", blueLight:"#3395ff", blueSoft:"#e8f2ff",
  indigo:"#5856d6", indigoSoft:"#ededff",
  purple:"#bf5af2", purpleSoft:"#f5eeff",
  pink:"#ff375f", pinkSoft:"#fff0f3",
  orange:"#ff9f0a", orangeSoft:"#fff5e0",
  green:"#30d158", greenSoft:"#e8fbee",
  red:"#ff3b30", redSoft:"#fff1f0",
  teal:"#32ade6", tealSoft:"#e6f5ff",
  radius:"18px", radiusSm:"12px",
  font:"-apple-system,'SF Pro Display','Helvetica Neue',sans-serif",
  fontText:"-apple-system,'SF Pro Text','Helvetica Neue',sans-serif",
};

const PHASE_COLOR = {
  "Foundation":        { bg:T.tealSoft,   fg:T.teal,   dark:"#0096c7" },
  "Core Concepts":     { bg:T.indigoSoft, fg:T.indigo, dark:T.indigo  },
  "Advanced Topics":   { bg:T.purpleSoft, fg:T.purple, dark:"#9333ea" },
  "Practice & Review": { bg:T.greenSoft,  fg:T.green,  dark:"#1db954" },
};
const DIFF_COLOR = {
  easy:   { bg:T.greenSoft,  fg:T.green,  dark:"#1db954" },
  medium: { bg:T.orangeSoft, fg:T.orange, dark:"#e08800" },
  hard:   { bg:T.pinkSoft,   fg:T.pink,   dark:T.red     },
};
const PERF = [
  { label:"Struggling", emoji:"😔", color:T.red,    bg:T.redSoft    },
  { label:"Getting it", emoji:"🤔", color:T.orange, bg:T.orangeSoft },
  { label:"Got it!",    emoji:"😊", color:T.green,  bg:T.greenSoft  },
  { label:"Nailed it!", emoji:"🚀", color:T.blue,   bg:T.blueSoft   },
];

function generateTopics(goal) {
  const g = goal.toLowerCase();
  if (g.includes("machine learning")||g.includes(" ml"))
    return ["Python & NumPy","Pandas & data wrangling","Statistics & probability","Linear regression","Logistic regression","Decision trees","Random forests","SVM","Neural networks","Deep learning","CNNs","RNNs & LSTMs","Model evaluation","Feature engineering","Deployment & MLOps"];
  if (g.includes("react")||g.includes("web dev"))
    return ["HTML & semantics","CSS & Flexbox","JavaScript ES6+","DOM manipulation","Async / Promises","React fundamentals","JSX & components","State & props","React hooks","Context API","Routing","Testing","Performance","Build tools","Deployment"];
  if (g.includes("python"))
    return ["Variables & types","Control flow","Functions","Lists & dicts","OOP basics","File I/O","Modules","Error handling","Comprehensions","Decorators","Generators","Async Python","Libraries","Testing","Projects"];
  if (g.includes("data science"))
    return ["Python basics","Data wrangling","EDA","Visualisation","Statistics","Hypothesis testing","Regression","Classification","Clustering","Dimensionality reduction","Time series","NLP basics","Storytelling with data","Capstone project"];
  if (g.includes("swift")||g.includes("ios"))
    return ["Swift syntax","Optionals","Collections","OOP in Swift","UIKit basics","Auto Layout","Navigation","Networking","Core Data","SwiftUI intro","Combine","Testing","App Store prep"];
  const words = goal.replace(/in \d+ (weeks?|months?)/i,"").trim().split(/\s+/).filter(w=>w.length>2);
  return Array.from({length:13},(_,i)=>`${words[i%words.length]} — Module ${i+1}`);
}
function generateTasks(topic,diff,hours){
  const base={
    easy:["📖 Read intro material","🎬 Watch tutorial","✏️ Complete exercises","🔍 Explore examples"],
    medium:["📚 Study core concepts","🛠 Build a small project","🧩 Solve practice problems","📝 Write summary notes"],
    hard:["🏗 Implement from scratch","🧪 Deep-dive documentation","🔬 Analyse edge cases","👥 Review & discuss"],
  };
  const tasks=[...base[diff]];
  if(hours>=10) tasks.push("💡 Mini challenge");
  if(hours>=15) tasks.push("🎯 Stretch goal project");
  return tasks.map(t=>`${t} — ${topic}`);
}
function generatePlan(goal,weeks,hoursPerWeek){
  const phases=[
    {name:"Foundation",frac:0.25,diff:"easy"},
    {name:"Core Concepts",frac:0.35,diff:"medium"},
    {name:"Advanced Topics",frac:0.25,diff:"hard"},
    {name:"Practice & Review",frac:0.15,diff:"medium"},
  ];
  const topics=generateTopics(goal);
  const plan=[];let w=1;
  phases.forEach(phase=>{
    const pw=Math.max(1,Math.round(weeks*phase.frac));
    for(let i=0;i<pw&&w<=weeks;i++,w++){
      const topic=topics[Math.min(plan.length,topics.length-1)];
      plan.push({week:w,phase:phase.name,topic,difficulty:phase.diff,hours:hoursPerWeek,
        tasks:generateTasks(topic,phase.diff,hoursPerWeek),performance:null,completed:false,adjusted:false});
    }
  });
  return plan;
}
function adaptDifficulty(m,perf){
  const d=m.difficulty;
  if(perf===0) return "easy";
  if(perf===1) return d==="hard"?"medium":d;
  if(perf===3) return d==="easy"?"medium":"hard";
  return d;
}

const Pill=({label,color,bg})=>(
  <span style={{display:"inline-flex",alignItems:"center",padding:"3px 10px",borderRadius:99,
    background:bg,color,fontSize:11,fontWeight:600,letterSpacing:"0.02em",
    fontFamily:T.fontText,whiteSpace:"nowrap"}}>{label}</span>
);

/* ── FOOTER ── */
function Footer() {
  return (
    <footer style={{
      background:"#1d1d1f",
      borderTop:"1px solid rgba(255,255,255,0.08)",
      padding:"48px 32px 32px",
      fontFamily:T.fontText,
      marginTop:0,
    }}>
      <div style={{maxWidth:900,margin:"0 auto"}}>
        {/* Top row */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",
          flexWrap:"wrap",gap:32,marginBottom:40}}>

          {/* Brand */}
          <div style={{flex:"1 1 260px"}}>
            <div style={{fontSize:18,fontWeight:700,color:"#fff",letterSpacing:"-0.03em",
              marginBottom:8,fontFamily:T.font,lineHeight:1.2}}>
              The Only Solution to Your<br/>
              <span style={{background:"linear-gradient(90deg,#0a7aff,#bf5af2)",
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                Academic Comeback.
              </span>
            </div>
            <p style={{fontSize:13,color:"#6e6e73",margin:"0 0 16px",lineHeight:1.6}}>
              Intelligent, adaptive study planning built for students who refuse to give up.
            </p>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,
              padding:"6px 14px",borderRadius:99,
              background:"rgba(10,122,255,0.12)",border:"1px solid rgba(10,122,255,0.25)"}}>
              <span style={{width:7,height:7,borderRadius:"50%",background:T.green,
                display:"inline-block",boxShadow:`0 0 6px ${T.green}`}}/>
              <span style={{fontSize:11,color:T.green,fontWeight:600,letterSpacing:"0.04em"}}>
                FREE · NO ACCOUNT NEEDED
              </span>
            </div>
          </div>

          {/* Links */}
          <div style={{flex:"0 1 auto"}}>
            <div style={{fontSize:11,fontWeight:700,color:"#6e6e73",letterSpacing:"0.08em",
              textTransform:"uppercase",marginBottom:14}}>Platform</div>
            {["Adaptive Planning","Weekly Milestones","Progress Tracking","Calendar View"].map(l=>(
              <div key={l} style={{fontSize:13,color:"#aeaeb2",marginBottom:8,cursor:"default"}}>{l}</div>
            ))}
          </div>

          {/* Contact */}
          <div style={{flex:"0 1 auto"}}>
            <div style={{fontSize:11,fontWeight:700,color:"#6e6e73",letterSpacing:"0.08em",
              textTransform:"uppercase",marginBottom:14}}>Contact</div>
            <a href="mailto:abhigyannayanwork@gmail.com" style={{
              display:"flex",alignItems:"center",gap:8,textDecoration:"none",
              background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:10,padding:"10px 16px",transition:"all 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(10,122,255,0.15)";e.currentTarget.style.borderColor="rgba(10,122,255,0.4)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.05)";e.currentTarget.style.borderColor="rgba(255,255,255,0.1)";}}>
              <span style={{fontSize:16}}>✉️</span>
              <span style={{fontSize:12,color:"#e0e0e0",fontWeight:500}}>abhigyannayanwork@gmail.com</span>
            </a>
            <div style={{fontSize:12,color:"#6e6e73",marginTop:10}}>
              We respond within 24 hours.
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{height:1,background:"rgba(255,255,255,0.07)",marginBottom:24}}/>

        {/* Bottom row */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div style={{fontSize:12,color:"#6e6e73"}}>
            © {new Date().getFullYear()} Academic Comeback. All rights reserved.
          </div>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:12,color:"#6e6e73"}}>A division of</span>
            <span style={{
              fontSize:12,fontWeight:700,
              background:"linear-gradient(90deg,#0a7aff,#bf5af2)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              letterSpacing:"0.04em",textTransform:"uppercase"}}>
              Ventrix
            </span>
            <span style={{fontSize:14,color:"#6e6e73"}}>✦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── SETUP SCREEN ── */
function SetupScreen({onGenerate}){
  const [goal,setGoal]=useState("");
  const [weeks,setWeeks]=useState("12");
  const [hours,setHours]=useState("10");
  const ref=useRef(null);

  const examples=[
    "Learn machine learning in 3 months",
    "Master React in 6 weeks",
    "Become a data scientist in 4 months",
    "Learn Python in 2 months",
    "Build iOS apps in 3 months",
  ];
  const go=()=>{ if(goal.trim()) onGenerate(goal.trim(),parseInt(weeks),parseInt(hours)); };

  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",fontFamily:T.font}}>
      {/* Gradient hero area */}
      <div style={{flex:1,
        background:"linear-gradient(160deg,#f0f4ff 0%,#fdf5ff 45%,#edfff5 100%)",
        display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
        padding:"60px 20px 60px"}}>

        <style>{`
          @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
          @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
          .a0{animation:fadeUp 0.55s 0s ease both}
          .a1{animation:fadeUp 0.55s 0.1s ease both;opacity:0;animation-fill-mode:forwards}
          .a2{animation:fadeUp 0.55s 0.2s ease both;opacity:0;animation-fill-mode:forwards}
          input:focus{outline:none}
          *{box-sizing:border-box}
          input[type=number]::-webkit-inner-spin-button{opacity:0.4}
        `}</style>

        {/* Hero text */}
        <div className="a0" style={{textAlign:"center",marginBottom:48,maxWidth:680}}>
          {/* Dramatic badge */}
          <div style={{display:"inline-flex",alignItems:"center",gap:7,marginBottom:20,
            padding:"6px 18px",borderRadius:99,
            background:"linear-gradient(90deg,rgba(10,122,255,0.1),rgba(191,90,242,0.1))",
            border:"1px solid rgba(10,122,255,0.2)"}}>
            <span style={{fontSize:10,fontWeight:800,letterSpacing:"0.12em",
              background:"linear-gradient(90deg,#0a7aff,#bf5af2)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
              YOUR ACADEMIC COMEBACK STARTS NOW
            </span>
          </div>

          <h1 style={{margin:"0 0 6px",fontFamily:T.font,fontWeight:700,lineHeight:1.05,
            letterSpacing:"-0.05em",color:T.text}}>
            <span style={{fontSize:"clamp(2.2rem,6vw,3.8rem)",display:"block"}}>The Only Solution</span>
            <span style={{fontSize:"clamp(1.4rem,4vw,2.4rem)",display:"block",
              background:"linear-gradient(90deg,#0a7aff,#5856d6,#bf5af2)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginTop:4}}>
              to Your Academic Comeback.
            </span>
          </h1>

          <p style={{margin:"18px 0 0",fontSize:17,color:T.textSec,fontFamily:T.fontText,
            fontWeight:400,lineHeight:1.6,maxWidth:480,marginLeft:"auto",marginRight:"auto"}}>
            Stop falling behind. An AI-powered study planner that adapts to you — 
            week by week, challenge by challenge.
          </p>
        </div>

        {/* Main card */}
        <div className="a1" style={{width:"100%",maxWidth:560}}>
          <div style={{background:T.bgAlt,borderRadius:T.radius,padding:"32px 36px",
            boxShadow:"0 8px 56px rgba(0,0,0,0.12)",border:`1px solid ${T.border}`}}>

            <div style={{marginBottom:22}}>
              <label style={{display:"block",fontSize:11,fontWeight:600,color:T.textSec,
                marginBottom:7,fontFamily:T.fontText,letterSpacing:"0.06em"}}>YOUR LEARNING GOAL</label>
              <input ref={ref} value={goal} onChange={e=>setGoal(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&go()}
                placeholder="e.g. Learn machine learning in 3 months"
                style={{width:"100%",padding:"14px 16px",fontSize:16,fontFamily:T.font,
                  background:T.bg,border:`1.5px solid ${goal?T.blue:T.border}`,borderRadius:T.radiusSm,
                  color:T.text,transition:"border-color 0.2s,box-shadow 0.2s",
                  boxShadow:goal?`0 0 0 4px ${T.blueSoft}`:"none"}}
                onFocus={e=>{e.target.style.borderColor=T.blue;e.target.style.boxShadow=`0 0 0 4px ${T.blueSoft}`;}}
                onBlur={e=>{if(!goal){e.target.style.borderColor=T.border;e.target.style.boxShadow="none";}}}/>
            </div>

            <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:24}}>
              {examples.map(ex=>(
                <button key={ex} onClick={()=>setGoal(ex)} style={{
                  padding:"5px 13px",borderRadius:99,
                  background:goal===ex?T.blueSoft:"transparent",
                  border:`1.5px solid ${goal===ex?T.blue:T.borderMid}`,
                  color:goal===ex?T.blue:T.textSec,fontSize:12,fontFamily:T.fontText,
                  fontWeight:500,cursor:"pointer",transition:"all 0.18s"}}>{ex}</button>
              ))}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:24}}>
              {[
                {label:"DURATION (WEEKS)",val:weeks,set:setWeeks,min:2,max:52,hint:`≈ ${Math.round(weeks/4.33)} months`},
                {label:"HOURS PER WEEK",val:hours,set:setHours,min:1,max:40,hint:`${hours*parseInt(weeks)} total hours`},
              ].map(({label,val,set,min,max,hint})=>(
                <div key={label}>
                  <label style={{display:"block",fontSize:11,fontWeight:600,color:T.textSec,
                    marginBottom:6,fontFamily:T.fontText,letterSpacing:"0.06em"}}>{label}</label>
                  <input type="number" value={val} min={min} max={max} onChange={e=>set(e.target.value)}
                    style={{width:"100%",padding:"11px 14px",fontSize:16,fontFamily:T.font,fontWeight:500,
                      background:T.bg,border:`1.5px solid ${T.border}`,borderRadius:T.radiusSm,
                      color:T.text,transition:"border-color 0.2s,box-shadow 0.2s"}}
                    onFocus={e=>{e.target.style.borderColor=T.blue;e.target.style.boxShadow=`0 0 0 4px ${T.blueSoft}`;}}
                    onBlur={e=>{e.target.style.borderColor=T.border;e.target.style.boxShadow="none";}}/>
                  <div style={{fontSize:11,color:T.textTer,marginTop:4,fontFamily:T.fontText}}>{hint}</div>
                </div>
              ))}
            </div>

            <button onClick={go} disabled={!goal.trim()} style={{
              width:"100%",padding:"15px",fontSize:17,fontWeight:600,fontFamily:T.font,
              letterSpacing:"-0.01em",border:"none",borderRadius:T.radiusSm,cursor:goal.trim()?"pointer":"default",
              background:goal.trim()?"linear-gradient(135deg,#0a7aff 0%,#5856d6 100%)":T.bg,
              color:goal.trim()?"#fff":T.textTer,
              boxShadow:goal.trim()?"0 4px 24px rgba(10,122,255,0.38)":"none",transition:"all 0.22s"}}
              onMouseEnter={e=>{if(goal.trim()){e.target.style.boxShadow="0 6px 32px rgba(10,122,255,0.52)";e.target.style.transform="translateY(-1px)";}}}
              onMouseLeave={e=>{e.target.style.boxShadow=goal.trim()?"0 4px 24px rgba(10,122,255,0.38)":"none";e.target.style.transform="none";}}>
              Begin My Comeback →
            </button>
          </div>
        </div>

        {/* Feature pills */}
        <div className="a2" style={{display:"flex",gap:12,marginTop:24,flexWrap:"wrap",
          justifyContent:"center",width:"100%",maxWidth:560}}>
          {[
            {icon:"🎯",title:"Personalised",desc:"Matched to your goal",c:T.blue,bg:T.blueSoft},
            {icon:"📈",title:"Adaptive",desc:"Adjusts weekly",c:T.purple,bg:T.purpleSoft},
            {icon:"📅",title:"Calendar",desc:"Full journey view",c:T.green,bg:T.greenSoft},
          ].map(({icon,title,desc,c,bg})=>(
            <div key={title} style={{flex:1,minWidth:140,background:bg,borderRadius:T.radius,
              padding:"16px 18px",border:`1px solid ${c}22`,textAlign:"center"}}>
              <div style={{fontSize:22,marginBottom:5}}>{icon}</div>
              <div style={{fontSize:13,fontWeight:600,color:c,marginBottom:2}}>{title}</div>
              <div style={{fontSize:11,color:T.textSec,fontFamily:T.fontText}}>{desc}</div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="a2" style={{display:"flex",gap:32,marginTop:36,flexWrap:"wrap",justifyContent:"center"}}>
          {[["10,000+","Study plans generated"],["94%","Completion rate"],["Free","Always & forever"]].map(([num,label])=>(
            <div key={label} style={{textAlign:"center"}}>
              <div style={{fontSize:22,fontWeight:700,color:T.text,letterSpacing:"-0.03em",fontFamily:T.font}}>{num}</div>
              <div style={{fontSize:12,color:T.textSec,fontFamily:T.fontText,marginTop:2}}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer/>
    </div>
  );
}

/* ── PLAN SCREEN ── */
function PlanScreen({goal,plan,setPlan,onReset}){
  const [view,setView]=useState("list");
  const [openWeek,setOpenWeek]=useState(0);

  const done=plan.filter(m=>m.completed).length;
  const pct=Math.round((done/plan.length)*100);
  const totalH=plan.reduce((s,m)=>s+m.hours,0);

  const handlePerf=(idx,perf)=>{
    setPlan(prev=>{
      const next=[...prev];
      next[idx]={...next[idx],performance:perf,completed:true};
      if(idx+1<next.length){
        const nd=adaptDifficulty(next[idx],perf);
        next[idx+1]={...next[idx+1],difficulty:nd,adjusted:nd!==next[idx+1].difficulty,
          tasks:generateTasks(next[idx+1].topic,nd,next[idx+1].hours)};
      }
      return next;
    });
    const nx=plan.findIndex((m,i)=>i>idx&&!m.completed);
    setOpenWeek(nx===-1?idx:nx);
  };

  return(
    <div style={{minHeight:"100vh",background:T.bg,fontFamily:T.font,display:"flex",flexDirection:"column"}}>
      <style>{`
        @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
        *{box-sizing:border-box}
      `}</style>

      {/* Sticky nav */}
      <nav style={{position:"sticky",top:0,zIndex:100,
        background:"rgba(245,245,247,0.88)",backdropFilter:"blur(20px) saturate(180%)",
        WebkitBackdropFilter:"blur(20px) saturate(180%)",
        borderBottom:`1px solid ${T.border}`,padding:"0 28px",
        display:"flex",alignItems:"center",justifyContent:"space-between",height:50}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:15,fontWeight:700,color:T.text,letterSpacing:"-0.02em",fontFamily:T.font}}>
            Academic<span style={{background:"linear-gradient(90deg,#0a7aff,#bf5af2)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}> Comeback</span>
          </span>
        </div>
        <div style={{display:"flex",gap:5}}>
          {["list","calendar"].map(v=>(
            <button key={v} onClick={()=>setView(v)} style={{
              padding:"5px 14px",borderRadius:99,fontSize:12.5,fontWeight:500,fontFamily:T.fontText,
              cursor:"pointer",transition:"all 0.18s",
              background:view===v?T.blue:"transparent",
              color:view===v?"#fff":T.textSec,
              border:view===v?"none":`1px solid ${T.border}`}}>
              {v==="list"?"☰ List":"📅 Calendar"}
            </button>
          ))}
        </div>
        <button onClick={onReset} style={{padding:"5px 14px",borderRadius:99,fontSize:12.5,
          fontFamily:T.fontText,background:"transparent",border:`1px solid ${T.border}`,
          color:T.textSec,cursor:"pointer"}}>← New Plan</button>
      </nav>

      <div style={{flex:1}}>
        <div style={{maxWidth:740,margin:"0 auto",padding:"32px 20px"}}>

          <div style={{marginBottom:24}}>
            <h1 style={{margin:"0 0 4px",fontSize:"clamp(1.3rem,3vw,1.9rem)",fontWeight:700,
              letterSpacing:"-0.03em",color:T.text}}>{goal}</h1>
            <p style={{margin:0,color:T.textSec,fontFamily:T.fontText,fontSize:13.5}}>
              {plan.length} weeks · {totalH}h total · {plan.length-done} remaining
            </p>
          </div>

          {/* Progress */}
          <div style={{background:"linear-gradient(135deg,#eef5ff,#f5eeff)",borderRadius:T.radius,
            padding:"20px 24px",marginBottom:22,border:`1px solid ${T.borderMid}`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <span style={{fontSize:13,fontWeight:600,color:T.blue}}>Overall Progress</span>
              <span style={{fontSize:13,fontWeight:700,color:T.indigo}}>{done}/{plan.length} · {pct}%</span>
            </div>
            <div style={{background:"rgba(10,122,255,0.13)",borderRadius:99,height:10,overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:99,width:`${pct}%`,
                background:"linear-gradient(90deg,#0a7aff,#5856d6)",
                boxShadow:"0 0 12px rgba(10,122,255,0.45)",transition:"width 0.6s cubic-bezier(.4,0,.2,1)"}}/>
            </div>
            <div style={{display:"flex",gap:14,marginTop:12,flexWrap:"wrap"}}>
              {["Foundation","Core Concepts","Advanced Topics","Practice & Review"].map(ph=>{
                const ws=plan.filter(m=>m.phase===ph);
                const dn=ws.filter(m=>m.completed).length;
                const c=PHASE_COLOR[ph];
                return(
                  <div key={ph} style={{display:"flex",alignItems:"center",gap:5}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:c.fg,flexShrink:0}}/>
                    <span style={{fontSize:11.5,color:T.textSec,fontFamily:T.fontText}}>
                      {ph} <strong style={{color:c.dark}}>{dn}/{ws.length}</strong>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {view==="list"
            ? <ListView plan={plan} openWeek={openWeek} setOpenWeek={setOpenWeek} onPerf={handlePerf}/>
            : <CalView  plan={plan} onPerf={handlePerf}/>
          }
        </div>
      </div>

      <Footer/>
    </div>
  );
}

function ListView({plan,openWeek,setOpenWeek,onPerf}){
  return(
    <div style={{display:"flex",flexDirection:"column",gap:9}}>
      {plan.map((m,idx)=>(
        <WeekRow key={idx} m={m} idx={idx}
          open={openWeek===idx}
          toggle={()=>setOpenWeek(openWeek===idx?-1:idx)}
          onPerf={onPerf}/>
      ))}
    </div>
  );
}

function WeekRow({m,idx,open,toggle,onPerf}){
  const ph=PHASE_COLOR[m.phase]||PHASE_COLOR["Foundation"];
  const dc=DIFF_COLOR[m.difficulty];
  const [hov,setHov]=useState(false);
  return(
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{borderRadius:T.radius,overflow:"hidden",
        background:m.completed?`linear-gradient(135deg,${T.greenSoft},#f2fff6)`:T.bgAlt,
        border:`1.5px solid ${open?T.blue:m.completed?T.green+"55":T.border}`,
        boxShadow:open?"0 4px 32px rgba(0,0,0,0.11)":hov?"0 2px 16px rgba(0,0,0,0.08)":"0 1px 4px rgba(0,0,0,0.05)",
        transition:"all 0.22s"}}>
      <div onClick={toggle} style={{display:"flex",alignItems:"center",gap:14,padding:"15px 20px",cursor:"pointer"}}>
        <div style={{width:38,height:38,borderRadius:"50%",flexShrink:0,
          display:"flex",alignItems:"center",justifyContent:"center",
          background:m.completed?T.green:open?T.blue:T.bg,
          color:m.completed||open?"#fff":T.textSec,
          fontSize:13,fontWeight:700,transition:"all 0.2s",
          boxShadow:m.completed?`0 0 0 4px ${T.greenSoft}`:open?`0 0 0 4px ${T.blueSoft}`:"none"}}>
          {m.completed?"✓":idx+1}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4}}>
            <span style={{fontSize:14.5,fontWeight:600,color:T.text}}>Week {m.week}</span>
            <Pill label={m.phase} color={ph.dark} bg={ph.bg}/>
            <Pill label={m.difficulty} color={dc.dark} bg={dc.bg}/>
            {m.adjusted&&<Pill label="⚡ Adapted" color={T.orange} bg={T.orangeSoft}/>}
          </div>
          <div style={{fontSize:13,color:T.textSec,fontFamily:T.fontText,
            whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{m.topic}</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
          {m.completed&&m.performance!=null&&(
            <span style={{fontSize:13,color:PERF[m.performance].color,fontFamily:T.fontText,fontWeight:500}}>
              {PERF[m.performance].emoji} {PERF[m.performance].label}
            </span>
          )}
          <span style={{fontSize:13,fontWeight:600,color:T.blue}}>{m.hours}h</span>
          <span style={{color:T.textTer,transition:"transform 0.2s",display:"inline-block",
            transform:open?"rotate(90deg)":"none",fontSize:10}}>▶</span>
        </div>
      </div>
      {open&&(
        <div style={{padding:"0 20px 20px",borderTop:`1px solid ${T.border}`,animation:"slideDown 0.2s ease"}}>
          <div style={{marginTop:16,marginBottom:18}}>
            <div style={{fontSize:11,fontWeight:600,color:T.textTer,letterSpacing:"0.06em",
              marginBottom:9,fontFamily:T.fontText}}>THIS WEEK'S TASKS</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))",gap:7}}>
              {m.tasks.map((task,i)=>(
                <div key={i} style={{background:T.bg,borderRadius:T.radiusSm,padding:"10px 14px",
                  fontSize:13,color:T.text,fontFamily:T.fontText,
                  border:`1px solid ${T.border}`,display:"flex",gap:8,alignItems:"flex-start"}}>
                  <span style={{flexShrink:0,marginTop:1}}>{task.split(" ")[0]}</span>
                  <span>{task.split(" ").slice(1).join(" ")}</span>
                </div>
              ))}
            </div>
          </div>
          {!m.completed?(
            <div>
              <div style={{fontSize:11,fontWeight:600,color:T.textTer,letterSpacing:"0.06em",
                marginBottom:9,fontFamily:T.fontText}}>HOW DID THIS WEEK GO?</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {PERF.map((p,pi)=>(
                  <button key={pi} onClick={()=>onPerf(idx,pi)} style={{
                    display:"flex",alignItems:"center",gap:6,padding:"9px 18px",
                    borderRadius:T.radiusSm,background:p.bg,color:p.color,
                    border:`1.5px solid ${p.color}44`,fontFamily:T.font,fontSize:13,
                    fontWeight:600,cursor:"pointer",transition:"all 0.17s",whiteSpace:"nowrap"}}
                    onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.05)";e.currentTarget.style.boxShadow=`0 4px 16px ${p.color}33`;}}
                    onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";}}>
                    <span style={{fontSize:16}}>{p.emoji}</span>{p.label}
                  </button>
                ))}
              </div>
            </div>
          ):(
            <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"10px 16px",
              background:T.greenSoft,borderRadius:T.radiusSm,border:`1px solid ${T.green}44`}}>
              <span style={{color:T.green,fontWeight:700}}>✓</span>
              <span style={{color:"#1db954",fontFamily:T.fontText,fontSize:13,fontWeight:500}}>
                Completed — {PERF[m.performance]?.label}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CalView({plan,onPerf}){
  const now=new Date(); now.setDate(now.getDate()-now.getDay());
  const weekStarts=plan.map((_,i)=>{ const d=new Date(now); d.setDate(d.getDate()+i*7); return d; });
  const byMonth={};
  plan.forEach((m,i)=>{
    const d=weekStarts[i];
    const key=`${d.getFullYear()}-${d.getMonth()}`;
    if(!byMonth[key]) byMonth[key]={label:d.toLocaleDateString("en",{month:"long",year:"numeric"}),weeks:[]};
    byMonth[key].weeks.push({m,idx:i,date:d});
  });
  return(
    <div style={{display:"flex",flexDirection:"column",gap:24}}>
      {Object.values(byMonth).map(month=>(
        <div key={month.label}>
          <div style={{fontSize:12,fontWeight:700,color:T.textSec,fontFamily:T.fontText,
            letterSpacing:"0.06em",marginBottom:11}}>{month.label.toUpperCase()}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:9}}>
            {month.weeks.map(({m,idx,date})=>{
              const dc=DIFF_COLOR[m.difficulty];
              const ph=PHASE_COLOR[m.phase]||PHASE_COLOR["Foundation"];
              return(
                <div key={idx} style={{
                  background:m.completed?`linear-gradient(135deg,${T.greenSoft},#f0fff4)`:T.bgAlt,
                  border:`1.5px solid ${m.completed?T.green+"55":T.border}`,
                  borderRadius:T.radius,padding:"15px",overflow:"hidden",position:"relative",
                  boxShadow:"0 1px 8px rgba(0,0,0,0.05)",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.10)";e.currentTarget.style.transform="translateY(-2px)";}}
                  onMouseLeave={e=>{e.currentTarget.style.boxShadow="0 1px 8px rgba(0,0,0,0.05)";e.currentTarget.style.transform="none";}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:3,
                    background:`linear-gradient(90deg,${ph.fg},${dc.fg})`,borderRadius:"18px 18px 0 0"}}/>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                    <span style={{fontSize:11,fontWeight:700,color:T.textSec,fontFamily:T.fontText,letterSpacing:"0.06em"}}>WK {m.week}</span>
                    <span style={{fontSize:11,color:T.textTer,fontFamily:T.fontText}}>
                      {date.toLocaleDateString("en",{month:"short",day:"numeric"})}
                    </span>
                  </div>
                  <div style={{fontSize:13,fontWeight:600,color:T.text,marginBottom:8,lineHeight:1.35,minHeight:34}}>{m.topic}</div>
                  <div style={{display:"flex",gap:5,marginBottom:9,alignItems:"center",flexWrap:"wrap"}}>
                    <Pill label={m.difficulty} color={dc.dark} bg={dc.bg}/>
                    <span style={{fontSize:11,fontWeight:600,color:T.blue,fontFamily:T.fontText}}>{m.hours}h</span>
                    {m.adjusted&&<span style={{fontSize:10,color:T.orange}}>⚡</span>}
                  </div>
                  {m.completed?(
                    <div style={{fontSize:11.5,color:"#1db954",fontFamily:T.fontText,fontWeight:600,
                      display:"flex",alignItems:"center",gap:4}}>✓ {PERF[m.performance]?.label}</div>
                  ):(
                    <div style={{display:"flex",gap:4}}>
                      {PERF.map((p,pi)=>(
                        <button key={pi} title={p.label} onClick={()=>onPerf(idx,pi)} style={{
                          flex:1,padding:"5px 0",borderRadius:8,background:p.bg,
                          border:`1px solid ${p.color}33`,cursor:"pointer",fontSize:13,transition:"all 0.15s"}}
                          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.18)";}}
                          onMouseLeave={e=>{e.currentTarget.style.transform="none";}}>
                          {p.emoji}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App(){
  const [screen,setScreen]=useState("setup");
  const [goal,setGoal]=useState("");
  const [plan,setPlan]=useState([]);
  const go=(g,w,h)=>{ setGoal(g); setPlan(generatePlan(g,w,h)); setScreen("plan"); };
  return screen==="setup"
    ?<SetupScreen onGenerate={go}/>
    :<PlanScreen goal={goal} plan={plan} setPlan={setPlan} onReset={()=>setScreen("setup")}/>;
}