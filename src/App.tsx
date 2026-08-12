import { useEffect, useMemo, useState } from 'react';
import './styles/app.css';
import { owlLogo, tarotCards } from './data/tarotCards';
import type { DrawnCard, NarrativeReadingResult, QuotaState, SavedReading, Topic, UserProfile } from './types/tarot';
import { shuffle } from './engine/randomizer';
import { requestReading } from './services/tarotApi';
import { UserProfileForm } from './components/UserProfileForm';
import { TopicSelector } from './components/TopicSelector';
import { TarotDeck } from './components/TarotDeck';
import { ReadingResult } from './components/ReadingResult';
import { HistoryView } from './components/HistoryView';
import { clearHistory, consumeQuota, DAILY_LIMIT, getQuota, loadHistory, quotaResetAt, saveHistory } from './utils/storage';

type Step='profile'|'setup'|'majorDeck'|'loadingMajor'|'majorReading'|'question'|'loadingMinor'|'complete'|'history';
const majorArcana=tarotCards.filter(c=>c.category==='major');
const minorArcana=tarotCards.filter(c=>c.category==='minor');

export default function App(){
 const [step,setStep]=useState<Step>('profile');
 const [profile,setProfile]=useState<UserProfile|null>(null);
 const [topic,setTopic]=useState<Topic>('Aşk');
 const [majorCount,setMajorCount]=useState(5);
 const [majorSeed,setMajorSeed]=useState(0);
 const [selectedMajor,setSelectedMajor]=useState<string[]>([]);
 const [majorCards,setMajorCards]=useState<DrawnCard[]>([]);
 const [minorCards,setMinorCards]=useState<DrawnCard[]>([]);
 const [majorReading,setMajorReading]=useState<NarrativeReadingResult|null>(null);
 const [minorReading,setMinorReading]=useState<NarrativeReadingResult|null>(null);
 const [question,setQuestion]=useState('');
 const [questionError,setQuestionError]=useState(false);
 const [quota,setQuota]=useState<QuotaState>(()=>getQuota());
 const [quotaNotice,setQuotaNotice]=useState('');
 const [history,setHistory]=useState<SavedReading[]>(()=>loadHistory());
 const majorDeck=useMemo(()=>shuffle(majorArcana),[majorSeed]);
 const remaining=Math.max(0,DAILY_LIMIT-quota.used);
 const resetAt=quotaResetAt();

 useEffect(()=>{const id=window.setInterval(()=>setQuota(getQuota()),60000);return()=>window.clearInterval(id)},[]);

 const refreshQuota=()=>setQuota(getQuota());
 const toggleMajor=(id:string)=>setSelectedMajor(current=>current.includes(id)?current.filter(x=>x!==id):current.length<majorCount?[...current,id]:current);

 const revealMajor=async()=>{
   if(!profile||selectedMajor.length!==majorCount)return;
   if(!consumeQuota()){refreshQuota();setQuotaNotice('Bugünkü 3 fal hakkını kullandın. Hakların 24 saatlik pencere dolunca yenilenecek.');return;}
   refreshQuota();setQuotaNotice('');
   const cards=selectedMajor.map((id,i)=>({...majorArcana.find(c=>c.id===id)!,order:i+1}));
   setMajorCards(cards);setStep('loadingMajor');
   const reading=await requestReading({phase:'major',profile,topic,cards});
   setMajorReading(reading);setStep('majorReading');
 };

 const drawMinorAndRead=async()=>{
   if(!question.trim()){setQuestionError(true);return;}
   if(!profile||!majorReading)return;
   setQuestionError(false);
   const cards=shuffle(minorArcana).slice(0,5).map((c,i)=>({...c,order:i+1}));
   setMinorCards(cards);setStep('loadingMinor');
   const reading=await requestReading({phase:'minor',profile,topic,question:question.trim(),cards,majorCards,majorReading:majorReading.paragraphs});
   setMinorReading(reading);
   const saved:SavedReading={id:globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random()}`,createdAt:Date.now(),profileName:profile.name,topic,question:question.trim(),majorCards,minorCards:cards,majorReading,minorReading:reading};
   saveHistory(saved);setHistory(loadHistory());setStep('complete');
 };

 const restart=()=>{
   setSelectedMajor([]);setMajorCards([]);setMinorCards([]);setMajorReading(null);setMinorReading(null);setQuestion('');setQuestionError(false);setQuotaNotice('');setMajorSeed(s=>s+1);refreshQuota();setStep(profile?'setup':'profile');
 };
 const goHome=()=>{setQuotaNotice('');setStep(profile?'setup':'profile');window.scrollTo({top:0,behavior:'smooth'})};
 const resetProfile=()=>{setProfile(null);setSelectedMajor([]);setMajorCards([]);setMinorCards([]);setMajorReading(null);setMinorReading(null);setQuestion('');setStep('profile')};
 const openHistory=()=>{setHistory(loadHistory());setStep('history');window.scrollTo({top:0,behavior:'smooth'})};
 const progressIndex=step==='profile'?0:step==='setup'||step==='majorDeck'?1:step==='loadingMajor'||step==='majorReading'?2:step==='question'||step==='loadingMinor'?3:4;
 const resetText=new Date(resetAt).toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});

 return <main className="app-shell"><div className="stars"/>
 <header className="site-header"><button className="logo-button" onClick={goHome} aria-label="Ana sayfaya dön"><img src={owlLogo} className="logo" alt="Tarot gözlü bilge baykuş logosu"/></button><div className="brand-copy"><div className="eyebrow">GÖRÜNMEYENİ FARK ET</div><h1>Baykuş Açısı</h1><p>{profile?`Hoş geldin, ${profile.name}.`:'Önce ana hikâyeyi gör, sonra sorunu netleştir.'}</p></div>
 <div className="header-actions"><div className={`quota-pill ${remaining===0?'empty':''}`}><b>{remaining}/{DAILY_LIMIT}</b><span>fal hakkı</span></div><button className="nav-button" onClick={openHistory}>Geçmiş Fallarım</button></div></header>
 {step!=='history'&&<nav className="progress" aria-label="Fal adımları">{['Profil','Niyet','Büyük Arkana','Sorun','Cevap'].map((x,i)=><span key={x} className={progressIndex>=i?'active':''}><i>{i+1}</i>{x}</span>)}</nav>}
 <div className="content">
  {step==='history'&&<HistoryView items={history} onBack={goHome} onClear={()=>{clearHistory();setHistory([])}}/>}
  {step==='profile'&&<UserProfileForm onSubmit={p=>{setProfile(p);setStep('setup')}}/>}
  {step==='setup'&&<><div className="quota-banner"><strong>Bugün {remaining} fal hakkın kaldı.</strong><span>{remaining===0?`Yeni haklar yaklaşık ${resetText} tarihinde açılır.`:'Bir fal hakkı, Büyük Arkana yorumunu başlattığında kullanılır.'}</span></div><TopicSelector onContinue={(t,c)=>{if(remaining===0){setQuotaNotice(`Bugünkü 3 hakkın doldu. Yenilenme: ${resetText}`);return;}setTopic(t);setMajorCount(c);setSelectedMajor([]);setMajorSeed(s=>s+1);setQuotaNotice('');setStep('majorDeck')}}/>{quotaNotice&&<div className="quota-warning">{quotaNotice}</div>}</>}
  {step==='majorDeck'&&<section className="panel deck-panel"><div className="deck-head"><div><div className="section-kicker">1. AŞAMA · BÜYÜK ARKANA</div><h2>İçinden gelen {majorCount} kartı seç</h2><p className="muted">Kartları görmeden, yalnızca içinden gelen sırayla seç. Ters ya da düz olmaları anlamı değiştirmez.</p></div><strong>{selectedMajor.length} / {majorCount}</strong></div><TarotDeck cards={majorDeck} selected={selectedMajor} onToggle={toggleMajor}/>{quotaNotice&&<div className="quota-warning">{quotaNotice}</div>}<button className="primary full" disabled={selectedMajor.length!==majorCount||remaining===0} onClick={revealMajor}>Kartları Aç ve Ortak Hikâyeyi Oku</button></section>}
  {step==='loadingMajor'&&<Loading text="Ana hikâye okunuyor..."/>}
  {step==='majorReading'&&majorReading&&<ReadingResult cards={majorCards} result={majorReading} kicker="ORTAK AÇILIM" title="Gel, kartların ne dediğine beraber bakalım" onContinue={()=>setStep('question')} continueLabel="Şimdi Sorumu Netleştireyim" onRestart={restart}/>} 
  {step==='question'&&<section className="panel question-panel"><div className="section-kicker">2. AŞAMA · KÜÇÜK ARKANA</div><h2>Şimdi sorunu netleştir</h2><p className="muted">Ana açılımla ilgili tek ve açık bir soru yaz. Bu kez kartları sen seçmeyeceksin; sistem Küçük Arkana’dan 5 kartı rastgele çekecek ve doğrudan soruna bakacak.</p><label className="question-field"><span>Bu açılımla ilgili tek ve açık sorun</span><textarea className={questionError?'invalid':''} value={question} onChange={e=>{setQuestion(e.target.value);setQuestionError(false)}} placeholder="Örneğin: Eski döngüyü kapatmalı mıyım?" rows={4}/>{questionError&&<small className="error">Sorunu tek ve açık bir cümleyle yazman gerekiyor.</small>}</label><button className="primary full" onClick={drawMinorAndRead}>5 Kartı Rastgele Çek ve Soruma Bak</button></section>}
  {step==='loadingMinor'&&<Loading text="5 Küçük Arkana kartın rastgele çekiliyor ve sorun okunuyor..."/>}
  {step==='complete'&&minorReading&&<><ReadingResult cards={minorCards} result={minorReading} kicker="KÜÇÜK ARKANA · SORUNA CEVAP" title={question} onRestart={restart}/><section className="new-reading-card"><div><div className="section-kicker">YENİ BİR AÇILIM</div><h2>Yeni fal bakmak istiyor musun?</h2><p>{remaining>0?`Bugün ${remaining} hakkın daha var.`:`Bugünkü 3 hakkın doldu. Yeni hakların ${resetText} civarında açılır.`}</p></div><button className="primary" disabled={remaining===0} onClick={restart}>Yeni Fal Bak</button></section></>} 
 </div><footer><span>☾</span> Tarot bir farkındalık aracıdır; kararlarının sorumluluğu her zaman sana aittir. <button className="footer-link" onClick={resetProfile}>Bilgileri değiştir</button></footer></main>
}

function Loading({text}:{text:string}){return <section className="loading panel"><div className="orb">✦</div><h2>{text}</h2><p className="muted">Groq yanıt vermezse yerel yorum motoru otomatik devreye girer.</p></section>}
