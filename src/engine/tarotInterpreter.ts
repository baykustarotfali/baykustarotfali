import type { MajorReadingRequest, MinorReadingRequest, NarrativeReadingResult } from '../types/tarot';
import { dominantThemes } from './themeAnalyzer';
import { profileNote } from './personalization';
import { pickRandom } from './randomizer';

const openers = [
  'Bak şimdi, bu açılım tek bir kartın tek bir cümlesine sığmıyor.',
  'Burada kartları tek tek ayırınca bir şey kayboluyor; asıl mesele birlikte anlattıkları hikâye.',
  'İlk bakışta birkaç ayrı tema varmış gibi duruyor ama kartlar aslında aynı düğümün çevresinde dönüyor.'
];

export function createMajorLocalReading(req: MajorReadingRequest): NarrativeReadingResult {
  const themes=dominantThemes(req.cards);
  const themeText=themes.map(t=>t.label).join(', ') || 'farkındalık ve yön değişimi';
  const names=req.cards.map(c=>c.name);
  const first=req.cards[0]; const last=req.cards[req.cards.length-1];
  const middle=req.cards.slice(1,-1);
  return {
    paragraphs:[
      `${pickRandom(openers)} ${req.topic} tarafında özellikle ${themeText} öne çıkıyor. ${first.name} hikâyeyi ${first.keywords.slice(0,2).join(' ve ')} üzerinden açıyor; yani mesele dışarıda olup bitenden önce senin bu konuya hangi yerden baktığınla başlıyor.`,
      `${middle.length?`Aradaki ${middle.map(c=>c.name).join(', ')} kartları`: 'Açılım'} işin düğümünü gösteriyor. ${middle.map(c=>c.challenge).slice(0,2).join(' ')} Burada kartların söylediği şey “hemen karar ver” değil; neyi istediğinle, neye alıştığınla ve neden çekindiğinle birbirini karıştırmaman.`,
      `${last.name} açılımı ${last.keywords.slice(0,2).join(' ve ')} tarafında kapatıyor. ${last.core} ${profileNote(req.profile,req.topic)} Kısacası ${names[0]} ile başlayan hikâye ${names[names.length-1]} ile başka bir noktaya geliyor: acele etmeden ama kendine de numara yapmadan ilerlemek gerekiyor.`
    ],
    quote: pickRandom(['Kendine dürüst olduğun yerde kartların sesi de netleşir.','Kartlar kararını vermez; neyi zaten bildiğini görünür kılar.','Bazen cevap yeni bir şey öğrenmek değil, bildiğin şeyi inkâr etmeyi bırakmaktır.']),
    source:'local'
  };
}

export function createMinorLocalReading(req: MinorReadingRequest): NarrativeReadingResult {
  const themes=dominantThemes(req.cards);
  const themeText=themes.map(t=>t.label).join(', ') || 'netlik';
  const first=req.cards[0]; const last=req.cards[req.cards.length-1];
  return {
    paragraphs:[
      `Sorun şu: “${req.question}” Bu beşli soruya dolanmadan cevap veriyor. İlk enerji ${first.name} ile geliyor; ${first.core.toLocaleLowerCase('tr-TR')} Yani başlangıç noktası düşünceden çok, şu an gerçekten ne yaptığın ve neyi sürdürdüğün.`,
      `Kartların ortasında ${themeText} yoğunlaşıyor. ${req.cards.slice(1,4).map(c=>c.challenge).join(' ')} Burada küçük görünen davranışlar asıl sonucu belirliyor; niyet doğru olsa bile aynı döngüyü besleyen hareket devam ediyorsa cevap değişmiyor.`,
      `${last.name} son sözü söylüyor: ${last.advice} Ana Büyük Arkana açılımındaki hikâyeyle birlikte okuyunca benim buradan aldığım cevap şu: kendini zorlayarak bir sonucu oldurmaya çalışma; önce tabloyu netleştir, sonra sana gerçekten alan açan seçeneğe yönel.`
    ],
    quote: pickRandom(['Net soru, net cevap getirir; ama cevabı yaşatan yine seçimindir.','Kartların cevabı hareketinde görünür olur.','Aynı döngüyü beslemeyi bıraktığında sonuç da değişmeye başlar.']),
    source:'local'
  };
}
