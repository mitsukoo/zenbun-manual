# DBサーバーのない文庫の作り方

[構築・運用マニュアルを読む](https://mitsukoo.github.io/zenbun-manual/)　[検索を体験する](https://mitsukoo.github.io/zenbun-manual/example/site/)　[初回公開と復元](https://mitsukoo.github.io/zenbun-manual/hosting.html)

自分のPCで原稿を編集し、ブラウザで日本語を全文検索できる文庫を作る手順です。実証サイトは [AWS版](https://zenbun.kbdb.dev/) と [クラウドフレア版](https://zenbun2.kbdb.dev/) です。管理画面や実証サイトの蔵書・配信設定は含みません。

| 資料 | 対応する配布版 |
| --- | --- |
| [マニュアル v1.0.1](https://github.com/mitsukoo/zenbun-manual/tree/v1.0.1) | [文庫スターター v1.0.1](https://github.com/mitsukoo/zenbun-starter/tree/v1.0.1) ・ [11f48c7](https://github.com/mitsukoo/zenbun-starter/commit/11f48c7b6edc0623b596c93de72ff5fc5d688deb) |

初版は本体とタグを揃えて v1.0.1 としました。[対応表](versions.json)でコミットを固定しています。配布版のローカル起動、サンプル検索、静的版生成、初回配信ファイルの書き出しを確認しています。新規クラウド契約・新規環境への転送は未検証です。

## 読み方と編集

- [index.html](index.html) は原稿の取り込み、編集、検索、運用費の試算とトラブル対応を扱います。
- [hosting.html](hosting.html) は各社の設定、初回の設置と公開管理を扱います。
- [example](example/) は独立した4篇の実習です。原稿を変えたら example 内で `node build.mjs` を実行します。
- 手元で全体を見るには、Python 3 がある場合、このフォルダーで `python3 -m http.server 8800 --bind 127.0.0.1` を実行し、[ローカル版](http://127.0.0.1:8800/)を開きます。
- GitHub Pages は main ブランチのルートを配信します。改訂時はHTMLの版、対応表、README、リンク先のタグを合わせます。既存のタグを移動せず、新しい版を作成してください。

## 利用条件

マニュアル本文は [CC BY 4.0](LICENSE-DOCS.md)、本リポジトリの自作コードは [MIT](LICENSE-CODE) です。第三者の素材と作品本文はこれらの対象外です。
