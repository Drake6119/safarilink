import { ussdFlow } from '../src/core/ussdFlow.js';

const path = process.argv[2] ?? '';
const parts = path === '' ? [] : path.split('*');
const out = await ussdFlow(parts, '+254700000001');
console.log(`\n[USSD text="${path}"]\n\n${out}\n\nLength: ${out.length} chars`);