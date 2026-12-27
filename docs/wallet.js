// connecting a wallet. It only ever asks who you are, or for one signed sentence. There is no code here that can send or spend anything
export const wallet = () => { const w = window, p = [w.phantom?.solana, w.solflare, w.backpack, w.solana].find(x => x && typeof x.connect === 'function'); return p || null };
export async function connect() { const p = wallet(); if (!p) return null; const r = await p.connect(), k = (r?.publicKey || p.publicKey)?.toString?.(); if (!k) throw new Error('no key'); return { p, address: k } }
export async function sign(p, text) { const r = await p.signMessage(new TextEncoder().encode(text), 'utf8'), s = r?.signature || r; return btoa(String.fromCharCode(...new Uint8Array(s))) }
export const phantomLink = () => { const u = location.href.split('#')[0]; return `https://phantom.app/ul/browse/${encodeURIComponent(u)}?ref=${encodeURIComponent(location.origin)}` };
