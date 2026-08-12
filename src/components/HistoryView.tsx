import type { SavedReading } from '../types/tarot';

export function HistoryView({items,onBack,onClear}:{items:SavedReading[];onBack:()=>void;onClear:()=>void}){
  return <section className="panel history-panel">
    <div className="history-head"><div><div className="section-kicker">GEÇMİŞ FALLARIM</div><h2>Daha önce baktığın fallar</h2><p className="muted">Bu kayıtlar yalnızca bu tarayıcıda tutulur.</p></div><button className="ghost" onClick={onBack}>Ana Sayfa</button></div>
    {items.length===0?<div className="empty-history">Henüz kayıtlı bir falın yok.</div>:<div className="history-list">{items.map(item=><details className="history-item" key={item.id}>
      <summary><div><b>{item.topic} · {item.profileName}</b><span>{new Date(item.createdAt).toLocaleString('tr-TR')}</span></div><em>{item.majorCards.length}+5 kart</em></summary>
      <div className="history-body"><p className="question-preview">“{item.question}”</p><div className="history-cards">{[...item.majorCards,...item.minorCards].map((c,i)=><img key={`${c.id}-${i}`} src={c.image} alt={c.name} title={c.name}/>)}</div>
      <h3>Ana açılım</h3>{item.majorReading.paragraphs.map((p,i)=><p key={`m-${i}`}>{p}</p>)}<blockquote>“{item.majorReading.quote}”</blockquote>
      <h3>Soruya cevap</h3>{item.minorReading.paragraphs.map((p,i)=><p key={`n-${i}`}>{p}</p>)}<blockquote>“{item.minorReading.quote}”</blockquote></div>
    </details>)}</div>}
    {items.length>0&&<button className="danger-link" onClick={onClear}>Geçmişi temizle</button>}
  </section>
}
