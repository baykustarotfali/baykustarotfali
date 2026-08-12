import type { QuotaState, SavedReading } from '../types/tarot';

const HISTORY_KEY='baykus-acisi-history-v1';
const QUOTA_KEY='baykus-acisi-quota-v1';
const DAY=24*60*60*1000;
export const DAILY_LIMIT=3;

export function getQuota(now=Date.now()):QuotaState{
  try{
    const raw=localStorage.getItem(QUOTA_KEY);
    if(raw){
      const parsed=JSON.parse(raw) as QuotaState;
      if(Number.isFinite(parsed.windowStart)&&Number.isFinite(parsed.used)&&now-parsed.windowStart<DAY){
        return {windowStart:parsed.windowStart,used:Math.max(0,Math.min(DAILY_LIMIT,parsed.used))};
      }
    }
  }catch{/* ignore */}
  const fresh={windowStart:now,used:0};
  localStorage.setItem(QUOTA_KEY,JSON.stringify(fresh));
  return fresh;
}

export function quotaRemaining(now=Date.now()){return DAILY_LIMIT-getQuota(now).used;}
export function quotaResetAt(now=Date.now()){return getQuota(now).windowStart+DAY;}

export function consumeQuota(now=Date.now()):boolean{
  const q=getQuota(now);
  if(q.used>=DAILY_LIMIT)return false;
  const next={...q,used:q.used+1};
  localStorage.setItem(QUOTA_KEY,JSON.stringify(next));
  return true;
}

export function loadHistory():SavedReading[]{
  try{
    const raw=localStorage.getItem(HISTORY_KEY);
    const data=raw?JSON.parse(raw):[];
    return Array.isArray(data)?data:[];
  }catch{return [];}
}

export function saveHistory(reading:SavedReading){
  const all=[reading,...loadHistory().filter(r=>r.id!==reading.id)].slice(0,30);
  localStorage.setItem(HISTORY_KEY,JSON.stringify(all));
}

export function clearHistory(){localStorage.removeItem(HISTORY_KEY);}
