import { describe, expect, it } from 'vitest';
import { strFromU8, unzipSync } from 'fflate';
import { dateKey } from './model';
import { exportWorkbook } from './files';

describe('workbook export',()=>{
  it('writes all monthly sheets and preserves a habit tick at its workbook cell',()=>{
    const bytes=exportWorkbook({[dateKey(1,1)]:{walk:true}});const zip=unzipSync(bytes);
    const book=strFromU8(zip['xl/workbook.xml']);const jan=strFromU8(zip['xl/worksheets/sheet3.xml']);
    expect(book).toContain('name="December"');expect(jan).toContain('r="C8" t="n"><v>1</v>');
  });
});
