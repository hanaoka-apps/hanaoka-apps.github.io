// 404.html の転送の計算の確かめ。使い方: node test_move.cjs
'use strict';
const fs = require('fs');
const assert = require('assert');
const t = fs.readFileSync(__dirname + '/404.html', 'utf8');
const m = t.match(/\/\* MOVE_BEGIN \*\/([\s\S]*?)\/\* MOVE_END \*\//);
assert.ok(m, 'MOVE_BEGIN 〜 MOVE_END が無い');
const newUrl = new Function(m[1] + '; return newUrl;')();
const go = (u) => { const x = new URL(u); return newUrl({ pathname: x.pathname, search: x.search, hash: x.hash }); };
const O = 'https://hanaoka-apps.github.io', N = 'https://apps.hanaoka-corp.co.jp/';
assert.strictEqual(go(O + '/hanaoka-ops/hanaoka_hub.html'), N + 'hanaoka_hub.html');
assert.strictEqual(go(O + '/hanaoka-ops/wf_app.html?req=SETTLE-1#x'), N + 'wf_app.html?req=SETTLE-1#x');
assert.strictEqual(go(O + '/hanaoka-ops/fujin/FUJIN.html#tab=stock'), N + 'fujin/FUJIN.html#tab=stock');
assert.strictEqual(go(O + '/hanaoka-ops/'), N);
assert.strictEqual(go(O + '/hanaoka-ops'), N);
assert.strictEqual(go(O + '/test-move/case_management.html?id=1'), N + 'case_management.html?id=1');
assert.strictEqual(go(O + '/test-move'), N);
assert.strictEqual(go(O + '/something-else.html'), N, 'ほかの住所は新しいサイトの一番上へ');
console.log('ok move');
