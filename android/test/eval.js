// 가상 폰 안 웹 화면에서 식을 계산해 보여 준다
const http = require('http'), g = u => new Promise((r, j) => http.get(u, x => { let d = ''; x.on('data', c => d += c); x.on('end', () => r(d)); }).on('error', j));
setTimeout(() => { console.log('응답 없음'); process.exit(1); }, 45000);
(async () => { const t = JSON.parse(await g('http://127.0.0.1:9333/json')).find(x => x.type === 'page'); const w = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r, j) => { w.onopen = r; w.onerror = j; });
  w.onmessage = e => { const m = JSON.parse(e.data); if (m.id === 1) { console.log(t.url, JSON.stringify(m.result.result?.value ?? m.result).slice(0, 6000)); process.exit(); } };
  w.send(JSON.stringify({id: 1, method: 'Runtime.evaluate', params: {expression: process.argv[2], returnByValue: true, awaitPromise: true}})); })().catch(e => { console.log('연결 실패', e.message); process.exit(1); });
