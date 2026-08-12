import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { UserProfile } from '../types/tarot';

type Props = { onSubmit: (profile: UserProfile) => void };
type Draft = Omit<UserProfile, 'age'> & { age: string };
const empty: Draft = { name:'', relationship:'', age:'', work:'', zodiac:'', gender:'' };

export function UserProfileForm({ onSubmit }: Props) {
  const [form, setForm] = useState<Draft>(empty);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const refs = useRef<Record<string, HTMLInputElement | HTMLSelectElement | null>>({});
  const set = (key: keyof Draft, value: string) => { setForm(v => ({...v,[key]:value})); setErrors(e => ({...e,[key]:''})); };
  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.name.trim()) e.name = 'Bu alanı doldurmanız gerekiyor.';
    if (!form.relationship) e.relationship = 'Bu alanı doldurmanız gerekiyor.';
    const age = Number(form.age);
    if (!form.age || !Number.isInteger(age) || age < 1 || age > 120) e.age = 'Geçerli bir yaş girmeniz gerekiyor.';
    if (!form.work) e.work = 'Bu alanı doldurmanız gerekiyor.';
    if (!form.zodiac) e.zodiac = 'Bu alanı doldurmanız gerekiyor.';
    if (!form.gender) e.gender = 'Bu alanı doldurmanız gerekiyor.';
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) refs.current[first]?.focus();
    return Object.keys(e).length === 0;
  };
  const submit = (ev: FormEvent) => { ev.preventDefault(); if (!validate()) return; onSubmit({...form, name:form.name.trim(), age:Number(form.age)}); };
  const field = (key:string, label:string, control:ReactNode) => <label className="field"><span>{label}<b aria-hidden="true">*</b></span>{control}{errors[key] && <small id={`${key}-error`} className="error">{errors[key]}</small>}</label>;
  const propsFor = (key:string) => ({ 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `${key}-error` : undefined, className: errors[key] ? 'invalid' : '' });
  return <form className="profile-card" onSubmit={submit} noValidate>
    <div className="section-kicker">ÖNCE SENİ TANIYALIM</div><h2>Falın sana göre şekillensin</h2><p className="muted">Bilgilerin kalıcı olarak saklanmaz. Groq etkinse yorum üretimi için Netlify Function üzerinden işlenir.</p>
    <div className="form-grid">
      {field('name','Adı',<input ref={el=>{refs.current.name=el}} value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Adın" {...propsFor('name')}/>) }
      {field('relationship','İlişki durumu',<select ref={el=>{refs.current.relationship=el}} value={form.relationship} onChange={e=>set('relationship',e.target.value)} {...propsFor('relationship')}><option value="">Seç</option>{['Bekar','İlişkisi var','Evli','Ayrı','Karmaşık','Belirtmek istemiyorum'].map(x=><option key={x}>{x}</option>)}</select>)}
      {field('age','Yaş',<input ref={el=>{refs.current.age=el}} type="number" min="1" max="120" value={form.age} onChange={e=>set('age',e.target.value)} placeholder="Yaşın" {...propsFor('age')}/>) }
      {field('work','Çalışma hayatın',<select ref={el=>{refs.current.work=el}} value={form.work} onChange={e=>set('work',e.target.value)} {...propsFor('work')}><option value="">Seç</option>{['Çalışıyorum','İş arıyorum','Öğrenciyim','Serbest çalışıyorum','Kendi işim var','Çalışmıyorum','Diğer'].map(x=><option key={x}>{x}</option>)}</select>)}
      {field('zodiac','Burç',<select ref={el=>{refs.current.zodiac=el}} value={form.zodiac} onChange={e=>set('zodiac',e.target.value)} {...propsFor('zodiac')}><option value="">Seç</option>{['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'].map(x=><option key={x}>{x}</option>)}</select>)}
      {field('gender','Cinsiyet',<select ref={el=>{refs.current.gender=el}} value={form.gender} onChange={e=>set('gender',e.target.value)} {...propsFor('gender')}><option value="">Seç</option>{['Kadın','Erkek','Non-binary','Belirtmek istemiyorum'].map(x=><option key={x}>{x}</option>)}</select>)}
    </div>
    {Object.keys(errors).length > 0 && <div className="form-summary" role="alert">Lütfen tüm zorunlu alanları doldurun.</div>}
    <button className="primary full" type="submit">Kartlara Geç <span>→</span></button>
  </form>;
}
