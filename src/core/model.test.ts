import { describe, expect, it } from 'vitest';
import { dateKey, excelRound, grade, scorePeriod, type TrackerData } from './model';

describe('2027 scoring parity',()=>{
  it('uses Excel half-away rounding for positive denominators',()=>{expect(excelRound(1.5)).toBe(2);expect(excelRound(2.5)).toBe(3);expect(excelRound(1.49)).toBe(1)});
  it.each([[2,28],[4,30],[1,31]] as const)('scores a %i month with %i days', (month,n)=>{
    const d:TrackerData={};for(let day=1;day<=n;day++)d[dateKey(month,day)]={walk:true,attention:true,reading:true,fitness:true,sleep:true,food:true,depth:true,breadth:true,ai:day===1};
    const s=scorePeriod(d,month);expect(s.Mind).toBe(1);expect(s.AI).toBe(1);
    expect(s.Body).toBeCloseTo((n/Math.max(1,excelRound(3*n/7))+2*n/Math.max(1,excelRound(5*n/7)))/3);
    expect(s.Career).toBeCloseTo((n/Math.max(1,excelRound(5*n/7))+n/Math.max(1,excelRound(2*n/7)))/2);
    expect(s.Total).toBeCloseTo(.2*s.Mind+.2*s.Body+.5*s.Career+.1*s.AI);
  });
  it('uses score thresholds and the adjusted on-track calculation',()=>{expect(grade(1.5,'Total',31,1)).toBe('SUPERHUMAN');expect(grade(1.01,'Total',31,1)).toBe('OVERACHIEVER');expect(grade(.75,'Mind',31,31)).toBe('STRONG');expect(grade(.2,'Total',31,31,.5)).toBe('YOU NEED TO WORK HARD')});
});
