# DBサーバーのない文庫の作り方

[構築・運用マニュアルを読む](https://mitsukoo.github.io/zenbun-manual/)　[検索を体験する](https://mitsukoo.github.io/zenbun-manual/example/site/)　[初回公開と復元](https://mitsukoo.github.io/zenbun-manual/hosting.html)

[検索できないときの対処法](https://mitsukoo.github.io/zenbun-manual/recovery.html#reader)　[作品と履歴を残して旧版から更新する](https://mitsukoo.github.io/zenbun-manual/recovery.html#upgrade)

[3つの公開方法と前回版の復元](https://mitsukoo.github.io/zenbun-manual/publish.html)　[作品を変えずにプログラムのみ更新する](https://mitsukoo.github.io/zenbun-manual/publish.html#program)

自分のPCで原稿を編集し、ブラウザで日本語を全文検索できる文庫を作る手順です。実証サイトは [AWS版](https://zenbun.kbdb.dev/) と [クラウドフレア版](https://zenbun2.kbdb.dev/) です。管理画面や実証サイトの蔵書・配信設定は含みません。

| 資料 | 対応する配布版 |
| --- | --- |
| [マニュアル v1.1.0](https://github.com/mitsukoo/zenbun-manual/tree/v1.1.0) | [文庫スターター v1.1.0](https://github.com/mitsukoo/zenbun-starter/tree/v1.1.0) ・ [a85718e](https://github.com/mitsukoo/zenbun-starter/commit/a85718e37117fec7f2c4492444574baeaecf7475) |

本体の版と同じタグを使っています。[対応表](versions.json)でコミットを固定しています。配布版のローカル起動、サンプル検索、静的版生成、初回配信ファイルの書き出しを確認しています。新規クラウド契約・新規環境への転送は未検証です。

## PC別の手順

| 進めたいこと | Mac | Windows 11 |
| --- | --- | --- |
| 手元で検索 | [ターミナル](https://mitsukoo.github.io/zenbun-manual/#start) | [PowerShell 7](https://mitsukoo.github.io/zenbun-manual/windows.html) |
| 公開せずに配信を練習 | [練習の手順](https://mitsukoo.github.io/zenbun-manual/hosting.html#practice) | [練習の手順](https://mitsukoo.github.io/zenbun-manual/windows.html#local) |
| 初回設置と更新 | [公開ガイド](https://mitsukoo.github.io/zenbun-manual/hosting.html#export) | [公開ガイド](https://mitsukoo.github.io/zenbun-manual/windows.html#export) |

[設定例](https://mitsukoo.github.io/zenbun-manual/settings.html) ・ [検証結果と確認範囲](https://mitsukoo.github.io/zenbun-manual/verification.html)

## 対応する過去の版

[マニュアル v1.0.3](https://github.com/mitsukoo/zenbun-manual/tree/v1.0.3) は [本体 v1.0.3](https://github.com/mitsukoo/zenbun-starter/tree/v1.0.3) に対応しています。

[マニュアル v1.0.2](https://github.com/mitsukoo/zenbun-manual/tree/v1.0.2) は [本体 v1.0.2](https://github.com/mitsukoo/zenbun-starter/tree/v1.0.2) に対応しています。

[マニュアル v1.0.1](https://github.com/mitsukoo/zenbun-manual/tree/v1.0.1) は [本体 v1.0.1](https://github.com/mitsukoo/zenbun-starter/tree/v1.0.1) に対応しています。

## 読み方と編集

- [index.html](index.html) は原稿の取り込み、編集、検索、運用費の試算とトラブル対応を扱います。
- [hosting.html](hosting.html) は各社の設定、初回の設置と公開管理を扱います。
- [publish.html](publish.html) は作品の更新、プログラムのみ更新、全体の再構築、公開前後の確認と直前の公開版に戻す手順を扱います。
- [recovery.html](recovery.html) は通信障害の切り分けと、Mac・Windowsで手元の文庫を初期化せずに更新する手順を扱います。
- [example](example/) は独立した4篇の実習です。原稿を変えたら example 内で `node build.mjs` を実行します。
- 手元で全体を見るには、Python 3 がある場合、このフォルダーで `python3 -m http.server 8800 --bind 127.0.0.1` を実行し、[ローカル版](http://127.0.0.1:8800/)を開きます。
- GitHub Pages は main ブランチのルートを配信します。改訂時はHTMLの版、対応表、README、リンク先のタグを合わせます。既存のタグを移動せず、新しい版を作成してください。

## 利用条件

マニュアル本文は [CC BY 4.0](LICENSE-DOCS.md)、本リポジトリの自作コードは [MIT](LICENSE-CODE) です。第三者の素材と作品本文はこれらの対象外です。
