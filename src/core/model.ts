export const YEAR = 2027;
export const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const habits = [
  { id:'walk', name:'20-min Walk', area:'Mind', target:7 },
  { id:'attention', name:'Attention · Matiks', area:'Mind', target:7 },
  { id:'reading', name:'Reading', area:'Mind', target:7 },
  { id:'fitness', name:'Fitness', area:'Body', target:3 },
  { id:'sleep', name:'Sleep', area:'Body', target:5 },
  { id:'food', name:'Food', area:'Body', target:5 },
  { id:'depth', name:'Depth', area:'Career', target:5 },
  { id:'breadth', name:'Breadth', area:'Career', target:2 },
  { id:'ai', name:'AI Arsenal', area:'AI', target:1 },
] as const;
export type HabitId = typeof habits[number]['id'];
export type TrackerData = Record<string, Partial<Record<HabitId, boolean>>>;
export const dayCount = (month:number) => new Date(YEAR, month, 0).getDate();
export const dateKey = (month:number, day:number) => `${YEAR}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
export const excelRound = (x:number) => Math.floor(x + .5);
export const round2 = (x:number) => Math.round(x * 100) / 100;
export type Scores = { Mind:number; Body:number; Career:number; AI:number; Total:number };
export function scorePeriod(data:TrackerData, month:number, start=1, end=dayCount(month)) {
  const n=Math.max(1,end-start+1); let mind=0,fitness=0,sleep=0,food=0,depth=0,breadth=0,ai=0;
  for(let d=start;d<=end;d++){const x=data[dateKey(month,d)]||{};mind+=Number(!!x.walk)+Number(!!x.attention)+Number(!!x.reading);fitness+=Number(!!x.fitness);sleep+=Number(!!x.sleep);food+=Number(!!x.food);depth+=Number(!!x.depth);breadth+=Number(!!x.breadth);ai+=Number(!!x.ai)}
  const mindScore=mind/(3*n),body=(fitness/Math.max(1,excelRound(3*n/7))+(sleep+food)/Math.max(1,excelRound(5*n/7)))/3,career=(depth/Math.max(1,excelRound(5*n/7))+breadth/Math.max(1,excelRound(2*n/7)))/2,aiScore=Math.min(1,ai);
  return {Mind:mindScore,Body:body,Career:career,AI:aiScore,Total:.2*mindScore+.2*body+.5*career+.1*aiScore};
}
export function grade(score:number, area:'Total'|'Mind'|'Body'|'Career'|'AI', n:number, t:number, aiScore=0) {
  if(area==='AI') return score>=1?'TARGET ACHIEVED':'YOU NEED TO WORK ON THIS';
  if(score>=1.5)return 'SUPERHUMAN'; if(score>1)return 'OVERACHIEVER'; if(score>=1)return 'TARGET ACHIEVED'; if(score>=.75)return 'STRONG';
  const ai=area==='Total'?.1*aiScore:0;
  return round2((score-ai)*n/Math.max(1,t)+ai)>=.5?'ON TRACK':area==='Total'?'YOU NEED TO WORK HARD':'YOU NEED TO WORK ON THIS';
}
export function monthGrade(scores:Scores, data:TrackerData, month:number, area:keyof Scores='Total') {
  const n=dayCount(month); let last=0; for(let d=1;d<=n;d++)if(Object.values(data[dateKey(month,d)]||{}).some(Boolean))last=d;
  const t=Math.max(last,Math.min(n, Math.max(0, Math.floor((Date.now()-new Date(YEAR,month-1,1).getTime())/86400000)+1)));
  return grade(scores[area],area,n,t,scores.AI);
}
export function weekRanges(month:number){const n=dayCount(month);return Array.from({length:Math.ceil(n/7)},(_,i)=>[i*7+1,Math.min(n,(i+1)*7)] as const)}
export const emptyData=():TrackerData=>({});
