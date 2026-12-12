# かんじクエスト 〜じゅくごの ゆうしゃ〜

小学3年生で習う漢字を使った熟語の「読み」を、ファンタジーRPG風のバトルで楽しくトレーニングするWebアプリです。
正解するとモンスターを攻撃し、倒すと宝箱から武器・防具（N / R / SR / SSR）が手に入ります。

- 熟語 318語（5エリア × 約60語）
- 装備 100種、モンスター 20種
- HTML / CSS / JavaScript のみ（ビルド不要）、記録はブラウザの localStorage に保存

## 遊びかた

JSON を fetch で読み込むため、HTTP サーバー経由で開いてください。

```bash
python3 -m http.server 8000
```

ブラウザで http://localhost:8000/ を開きます。

詳しい仕様は [specification.md](specification.md) を参照してください。
