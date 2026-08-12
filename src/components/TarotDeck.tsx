import type { TarotCardData } from '../types/tarot';
import { tarotCardBack } from '../data/tarotCards';
export function TarotDeck({cards,selected,onToggle}:{cards:TarotCardData[]; selected:string[]; onToggle:(id:string)=>void}) {
 return <div className="deck" aria-label="Kapalı tarot kartları">{cards.map((c,i)=>{const sel=selected.includes(c.id); const order=selected.indexOf(c.id)+1; return <button key={c.id} className={`deck-card ${sel?'selected':''}`} onClick={()=>onToggle(c.id)} aria-pressed={sel} aria-label={`${i+1}. kapalı kart${sel?`, ${order}. seçim`:''}`}><img src={tarotCardBack} alt=""/>{sel&&<em>{order}</em>}</button>})}</div>
}
