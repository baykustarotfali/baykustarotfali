type Profile={name?:string;relationship?:string;age?:number;work?:string;zodiac?:string;gender?:string};
type Card={name?:string;order?:number;keywords?:string[];themes?:string[];core?:string;challenge?:string;advice?:string};
type Incoming={phase?:'major'|'minor';profile?:Profile;topic?:string;question?:string;cards?:Card[];majorCards?:Card[];majorReading?:string[]};

const headers={'content-type':'application/json; charset=utf-8'};
const fail=(status:number,message:string)=>new Response(JSON.stringify({error:message}),{status,headers});

function validProfile(p?:Profile){return Boolean(p&&p.name?.trim()&&p.relationship?.trim()&&Number.isInteger(p.age)&&(p.age??0)>0&&(p.age??0)<=120&&p.work?.trim()&&p.zodiac?.trim()&&p.gender?.trim());}
function valid(body:Incoming){
 if(!validProfile(body.profile)||!body.topic?.trim()||!Array.isArray(body.cards))return false;
 if(body.phase==='major')return body.cards.length>=1&&body.cards.length<=12&&body.cards.every(c=>c.name?.trim());
 if(body.phase==='minor')return Boolean(body.question?.trim()&&body.cards.length===5&&body.cards.every(c=>c.name?.trim())&&Array.isArray(body.majorCards)&&body.majorCards.length>=1);
 return false;
}
function extractJson(text:string){const clean=text.replace(/^```json\s*/i,'').replace(/```$/i,'').trim();const a=clean.indexOf('{'),b=clean.lastIndexOf('}');if(a<0||b<=a)throw new Error('No JSON');return JSON.parse(clean.slice(a,b+1)) as Record<string,unknown>;}

export async function onRequestPost(context:any){
 const request: Request = context.request;
 if(request.method!=='POST')return fail(405,'Method not allowed');
 const length=Number(request.headers.get('content-length')??0);if(length>30000)return fail(413,'Payload too large');
 let body:Incoming;try{body=await request.json();}catch{return fail(400,'Invalid JSON');}
 if(!valid(body))return fail(400,'Eksik veya geçersiz okuma bilgileri.');
 const apiKey=context.env.GROQ_API_KEY;if(!apiKey)return fail(503,'AI service not configured');
 const model=context.env.GROQ_MODEL||'llama-3.3-70b-versatile';
 const p=body.profile!;
 const style=`Sen Türkçe konuşan, kullanıcıyla karşılıklı oturmuş gibi doğal ve sıcak anlatan bir tarot yorumcususun. Sözlük gibi kart kart açıklama yapma. Kartları seçildikleri sırada tek bir hikâye halinde birbirine bağla. Tonun samimi, psikolojik, sezgisel ve yer yer şiirsel olsun; gerektiğinde 'Bak şimdi', 'İşin düğüm olduğu yer şu', 'Burada bana gelen şey' gibi konuşma dili kullanabilirsin ama bunları mekanik biçimde tekrarlama. Kullanıcıya yüklenme, korkutma, kesin gelecek kehaneti verme. Tarot'u sembolik farkındalık ve eğlence aracı olarak tut. Tıbbi, hukuki, finansal kesinlik; ölüm, hastalık, hamilelik, evlilik, piyango gibi olaylarda garanti verme. Ters/düz kart ayrımı yapma. Yalnızca geçerli JSON döndür. JSON alanları tam olarak paragraphs (3-5 elemanlı string dizisi) ve quote (string) olsun.`;
 const profile=`Kişi: adı=${p.name}, ilişki durumu=${p.relationship}, yaş=${p.age}, çalışma hayatı=${p.work}, burç=${p.zodiac}, cinsiyet=${p.gender}. Bu bilgileri yalnızca ilgili olduğu yerde, doğal ve seyrek kullan.`;
 const cardText=body.cards!.map((c,i)=>`${i+1}. ${c.name}; anahtarlar=${(c.keywords??[]).join(', ')}; temalar=${(c.themes??[]).join(', ')}`).join('\n');
 let user='';
 if(body.phase==='major'){
   user=`1. AŞAMA / BÜYÜK ARKANA ORTAK AÇILIMI\nKonu: ${body.topic}\n${profile}\nSeçilen kartlar sırayla:\n${cardText}\n\nBu aşamada kartları tek tek başlıklara bölme. 3-5 akıcı paragrafta ortak hikâyeyi anlat: ilk kartların açtığı enerji, ortadaki düğüm/çatışma, son kartların açtığı yön. Kullanıcının ne istediği, neden çekindiği, hangi döngüde kaldığı gibi psikolojik bağlantıları gerektiğinde kur. Son paragrafta ana mesajı netleştir. quote alanına kısa, özgün, vurucu tek cümle yaz.`;
 }else{
   const majorNames=(body.majorCards??[]).map(c=>c.name).join(', ');
   const context=(body.majorReading??[]).join(' ');
   user=`2. AŞAMA / KÜÇÜK ARKANA - TEK SORUYA CEVAP\nKonu: ${body.topic}\n${profile}\nAna Büyük Arkana kartları: ${majorNames}\nAna açılım özeti: ${context}\nKullanıcının tek ve açık sorusu: ${body.question}\nKüçük Arkana kartları sırayla:\n${cardText}\n\nSoruyu tekrar edip kaçamak konuşma. Beş kartı ana açılımın bağlamıyla birleştirerek doğrudan soruya cevap ver. Kartları ayrı ayrı sözlük gibi açıklama. 3-5 paragrafta: sorunun gerçek düğümü, günlük hayatta görünen davranış/dinamik, neyin işe yaramadığı, neyin değişmesi gerektiği ve son kartın getirdiği yönü anlat. Kullanıcıya 'evet/hayır' diye yapay bir kesinlik verme; ama yorumun yönü anlaşılır ve net olsun. quote alanına cevabın özünü taşıyan kısa bir cümle yaz.`;
 }
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),11000);
 try{
  const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${apiKey}`},signal:controller.signal,body:JSON.stringify({model,temperature:.88,max_tokens:1350,messages:[{role:'system',content:style},{role:'user',content:user}]})});
  if(!response.ok){console.error('Groq HTTP',response.status);return fail(response.status===429?429:503,'AI temporarily unavailable');}
  const data=await response.json() as {choices?:Array<{message?:{content?:string}}>};const content=data.choices?.[0]?.message?.content;if(!content)return fail(502,'Empty AI response');
  const parsed=extractJson(content);if(!Array.isArray(parsed.paragraphs)||(parsed.paragraphs as unknown[]).length<2||!(parsed.paragraphs as unknown[]).every(x=>typeof x==='string')||typeof parsed.quote!=='string')return fail(502,'Invalid AI response');
  return new Response(JSON.stringify({...parsed,source:'groq'}),{status:200,headers});
 }catch(error){console.error('Groq reading failed',error instanceof Error?error.message:'unknown');return fail(503,'AI temporarily unavailable');}finally{clearTimeout(timeout);}
}
