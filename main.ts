import v,{readFileSync as r}from"node:fs";
import{brotliDecompressSync as b}from"node:zlib";
// tiny-spreadsheet: packed spreadsheet evaluator in x.
// Run it here; v binds node:fs.
const p=r("/bot/x");
const s=""+b(p);
eval(s);
var a=0,
c=0,
d=0,
e=0,
f=0,
g=0,
h=0,
i=0,
j=0,
k=0,
l=0,
m=0,
n=0;
