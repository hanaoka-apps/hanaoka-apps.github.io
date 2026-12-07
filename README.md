# hanaoka-apps.github.io（転送だけのリポジトリ）

花岡車輌の社内アプリは、2026-12-08 に住所を
`https://hanaoka-apps.github.io/hanaoka-ops/` から **`https://apps.hanaoka-corp.co.jp/`** に移しました。

hanaoka-ops を非公開にすると、その GitHub Pages は止まります。そのあとも古い住所のブックマークやリンクが新しい住所に着くように、
このリポジトリ（GitHub のユーザーサイト）が `https://hanaoka-apps.github.io/` を受け持ち、転送だけを行います。

## 中身
| ファイル | 役目 |
|---|---|
| `404.html` | 無いページを開いたとき（＝古い住所の画面すべて）に、新しい住所の**同じ画面**へ移す。`?` と `#` も付ける |
| `index.html` | 一番上を開いたら、新しい HANAOKA HUB へ |
| `hanaoka-ops/hikkoshi.html` | 設定の引っ越しページの写し。住所が同じ hanaoka-apps.github.io なので、ブラウザーに残った古い設定を、非公開のあとも新しい住所へ運べる |
| `test-move/` | 前もって試すための住所（`/test-move/〇〇.html` → 新しい住所の `〇〇.html`）。非公開のあとで消してよい |
| `test_move.cjs` | 転送の計算の確かめ（`node test_move.cjs`） |

## 決まり
- **データ・秘密情報・アプリの本体は置かない。** 置くのは転送の HTML と、引っ越しページの写しだけ。
- hanaoka-ops の Pages が動いている間は、`/hanaoka-ops/…` はそちらが優先される（このリポジトリは使われない）。
- 引っ越しページを直したときは、hanaoka-ops の `hikkoshi.html` からもう一度写す（見た目のファイルとリンクは新しい住所を指すように変える）。
