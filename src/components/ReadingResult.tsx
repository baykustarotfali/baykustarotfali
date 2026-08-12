import type { DrawnCard, NarrativeReadingResult } from '../types/tarot';

export function ReadingResult({cards,result,title,kicker,onContinue,onRestart,continueLabel}:{
  cards:DrawnCard[];
  result:NarrativeReadingResult;
  title:string;
  kicker:string;
  onContinue?:()=>void;
  onRestart:()=>void;
  continueLabel?:string;
}) {
 return <section className="reading">
   <div className={`reveal-row ${cards.length>5?'many':''}`}>{cards.map((c,i)=><figure className="revealed" key={`${c.id}-${i}`} style={{animationDelay:`${i*.09}s`}}><img src={c.image} alt={c.name}/><figcaption><span>{i+1}. kart</span><b>{c.name}</b></figcaption></figure>)}</div>
   <div className="reading-paper narrative">
     <div className="section-kicker">{kicker}</div><h2>{title}</h2>
     {result.paragraphs.map((p,i)=><p key={i}>{p}</p>)}
     <blockquote>“{result.quote}”</blockquote>
     <p className="source-note">Yorum motoru: {result.source === 'groq' ? 'Groq AI' : 'Yerel yedek motor'}</p>
   </div>
   <div className="action-row">{onContinue&&<button className="primary" onClick={onContinue}>{continueLabel ?? 'Devam Et'}</button>}<button className="ghost" onClick={onRestart}>Yeniden Başla</button></div>
 </section>
}
