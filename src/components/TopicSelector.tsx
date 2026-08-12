import { useState } from 'react';
import type { Topic } from '../types/tarot';

const topics: {name:Topic; icon:string; text:string}[] = [
  {name:'Aşk',icon:'♡',text:'Kalp, çekim, yakınlık ve duygusal döngüler'},
  {name:'Kariyer',icon:'✦',text:'İş, yön, emek ve fırsatlar'},
  {name:'Kendim',icon:'☾',text:'İç dünya, seçimler ve kişisel dönüşüm'},
  {name:'Aile',icon:'⌂',text:'Aile bağları, sınırlar ve ortak düzen'},
  {name:'Genel',icon:'◈',text:'Hayatındaki baskın tema ve genel akış'}
];

export function TopicSelector({onContinue}:{onContinue:(topic:Topic,count:number)=>void}) {
  const [topic,setTopic]=useState<Topic>('Aşk');
  const [count,setCount]=useState(5);
  return <section className="panel">
    <div className="section-kicker">1. AŞAMA · BÜYÜK ARKANA</div>
    <h2>Niyetini belirle</h2>
    <p className="muted">Önce ana hikâyeyi açacağız. Büyük Arkana kartları olayın kökünü, düğümünü ve yönünü birlikte anlatacak.</p>
    <div className="topic-grid">{topics.map(t=><button type="button" className={`topic ${topic===t.name?'chosen':''}`} key={t.name} onClick={()=>setTopic(t.name)}><span>{t.icon}</span><b>{t.name}</b><small>{t.text}</small></button>)}</div>
    <label className="count-control"><span>Kaç Büyük Arkana kartı seçmek istiyorsun?</span><input type="number" min={1} max={12} value={count} onChange={e=>setCount(Math.max(1,Math.min(12,Number(e.target.value)||1)))}/><small>1–12 kart seçebilirsin. Varsayılan 5 karttır.</small></label>
    <button className="primary full" onClick={()=>onContinue(topic,count)}>Kartları Seçmeye Geç</button>
  </section>
}
