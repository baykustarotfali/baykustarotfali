import type { Topic, UserProfile } from '../types/tarot';
import { zodiacTraits } from '../data/zodiac';
import { pickRandom } from './randomizer';

export function profileNote(profile: UserProfile, topic: Topic) {
  if (topic === 'Aşk') {
    const map: Record<string,string> = {
      'Bekar':'Bekar olman burada “biri gelecek mi?” sorusundan önce hangi bağ biçimine artık kapını kapattığını önemli kılıyor.',
      'İlişkisi var':'Mevcut bağda söylenen kadar söylenmeyen şeyler, beklenti ve sınırlar da açılımın parçası.',
      'Evli':'Uzun vadeli ortaklıkta sevginin yanında sorumluluk, alışkanlık ve karşılıklılık da hesaba katılmalı.',
      'Ayrı':'Geçmiş bağın etkisini bugünkü isteğinden ayırman kartların sesini netleştirir.',
      'Karmaşık':'Belirsizlik uzadıkça insan bazen karşı tarafı değil, ihtimali taşımaya başlar; kartlar bu ayrımı görünür kılıyor.'
    };
    return map[profile.relationship] ?? 'Duygusal ihtiyacını, alışkanlığını ve korkunu birbirinden ayırmak burada önemli.';
  }
  if (topic === 'Kariyer') {
    const map: Record<string,string> = {
      'İş arıyorum':'Bu dönemde hazırlık, görünürlük ve doğru yere enerji vermek sonucu doğrudan etkiliyor.',
      'Çalışıyorum':'Mevcut iş düzeninde verdiğin emekle aldığın karşılığı birbirinden ayırarak bakmak gerekiyor.',
      'Öğrenciyim':'Şu an yaptığın öğrenme ve denemeler ilerideki yönünün ham maddesi olabilir.',
      'Serbest çalışıyorum':'Özgürlük ile düzenli gelir arasındaki denge bu açılımın arka planında duruyor.',
      'Kendi işim var':'Büyümek kadar sürdürülebilir kalmak da bu hikâyenin önemli bir tarafı.'
    };
    return map[profile.work] ?? 'Emeğini dağıtmadan, karşılık üreten yere yöneltmek daha sağlıklı görünüyor.';
  }
  if (topic === 'Aile') return 'Aile tarafında kimin ne hissettiğinden çok, hangi rolün sürekli tekrarlandığına bakmak daha açıklayıcı olabilir.';
  if (topic === 'Kendim') return 'Bu açılımın merkezinde dışarıdaki insanların kararından çok, kendi içinde neyi kabul edip neyi ertelediğin var.';
  const traits=zodiacTraits[profile.zodiac] ?? [];
  return traits.length ? `Burcunun sembolik olarak çağrıştırdığı ${pickRandom(traits)} tarafını da bu tabloyla birlikte düşünmek işe yarayabilir.` : 'Kartları günlük hayatındaki somut davranışlarla karşılaştırmak en doğru ölçü olur.';
}
