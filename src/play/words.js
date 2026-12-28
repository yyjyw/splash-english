// 문제를 완성된 문장으로
export const full = q => q.f || (q.q.includes('{}') ? q.q.replace('{}', q.pic ? (q.names?.[q.a] || '') : q.a) : q.a), words = s => (s || '').split(/\s+/).filter(Boolean).length;
