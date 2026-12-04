# 多言語サイト制作・公開方針 / Multilingual site release policy

日本語版を正本として維持する。英語・韓国語・中国語（簡体字）の独立した静的HTMLを /en/、/ko/、/zh/ に配置する。Google翻訳や外部翻訳APIを閲覧時に要求しない。画像・CSS等は共用し、全ページの本文、ナビゲーション、写真キャプション、alt、メタデータ、ニュース（news-data.js にある全文）、操作UI、問い合わせ案内を対象とする。PDFや外部SNS等は別途原文へのリンクを明示する。日本語版の内容、URL、写真、デザインは維持する。

## 公開条件（必須）
- [ ] 全29ページ×3言語の完全な翻訳と原文の照合
- [ ] 英語母語話者による人名・地名・団体名・作品名・演劇用語・文章の確認
- [ ] 韓国語母語話者による同上の確認
- [ ] 中国語母語話者による同上の確認（簡体字・中国本土向け）
- [ ] 原著者または団体担当者による事実・日付・数値・引用・権利・企画の確定／未確定の確認
- [ ] 言語別の内部リンク、ニュース、フォーム、モバイル、アクセシビリティ、画像、文字コードのテスト
- [ ] canonical、hreflang、言語別sitemap、lang、メタデータを相互検証
- [ ] 外部Google翻訳への言語切替を各言語の対応ページへの内部リンクに変更（既存の日本語版ナビも公開時に更新）
- [ ] 中国向けにGoogle Fonts等の外部リソースへの依存、実際のアクセス可否を確認
- [ ] 各言語のレビュー担当者・日付・承認対象コミットを記録し、代表の公開承認を得る
- [ ] 草稿のnoindexと草稿注意文を外し、承認済みの変更をmainへ統合して公開を確認する

**ネイティブ確認未実施の草稿はmainにマージしない。** AIによる翻訳・校正は人間の母語話者のレビューを代替しない。GitHubの作業ブランチはリポジトリの閲覧権限を持つ人に見えるため、公開ウェブサイトとは別であることに留意する。

## 翻訳レビュー用語集（候補・未承認）
| 日本語 | English | 한국어 | 简体中文 | 確認事項 |
|---|---|---|---|---|
| IWAMI ARTS PROJECT | IWAMI ARTS PROJECT | IWAMI ARTS PROJECT | IWAMI ARTS PROJECT | 公式表記を統一 |
| 石見 | Iwami | 이와미 | 石见 | 地域の呼称 |
| 竹内大樹 | Daiki Takeuchi | 다이키 다케우치 | 竹内大树 | 本人の希望表記 |
| 大畑和樹 | 要確認 | 要確認 | 大畑和树（仮） | 読み・本人の希望 |
| 越光照文 | 要確認 | 要確認 | 越光照文（仮） | 読み・本人の希望 |
| 鈴木忠志 | Tadashi Suzuki | 스즈키 다다시 | 铃木忠志 | 公式表記 |
| SCOT | SCOT | SCOT | SCOT | 劇団公式表記 |
| 上海話劇芸術センター | Shanghai Dramatic Arts Centre | 상하이 화극예술센터 | 上海话剧艺术中心 | 公式表記 |
| 若草物語 | Little Women | 작은 아씨들 | 小妇人 | 上演作品の正式タイトル |
| ガラスの動物園 | The Glass Menagerie | 유리 동물원 | 玻璃动物园 | 共同制作の正式タイトル |
| ロミオとジュリエット | Romeo and Juliet | 로미오와 줄리엣 | 罗密欧与朱丽叶 | 企画名称 |
| 舞台芸術 | performing arts | 공연예술 | 表演艺术 | 文脈に応じて |
| 共同制作 | co-production | 공동 제작 | 联合制作 | 共同創作と区別 |
| 音楽劇 | musical theatre | 음악극 | 音乐戏剧 | ミュージカルとの区別 |
| 石見神楽 | Iwami Kagura | 이와미 가구라 | 石见神乐 | 固有文化用語 |
| 山陰中央新報地域開発賞・文化賞 | 要確認 | 要確認 | 要確認 | 主催者公称・賞名 |

## ページ別の制作・レビュー状況
「草稿」はAI翻訳済・未承認。「未」は未翻訳。公開承認は全件未実施。

| 日本語原本 | 英語 | 韓国語 | 中国語 | ネイティブレビュー |
|---|---|---|---|---|
| about.html | 未 | 未 | 未 | 未実施 |
| character.html | 未 | 未 | 未 | 未実施 |
| index.html | 未 | 未 | 未 | 未実施 |
| news.html | 未 | 未 | 未 | 未実施 |
| profile-nagatsuma.html | 未 | 未 | 未 | 未実施 |
| profile-ohata.html | 未 | 未 | 未 | 未実施 |
| profile-takeuchi.html | 未 | 未 | 未 | 未実施 |
| project-2020-kyouensha.html | 未 | 未 | 未 | 未実施 |
| project-2021-digital.html | 未 | 未 | 未 | 未実施 |
| project-2022-contemporary-art.html | 未 | 未 | 未 | 未実施 |
| project-2023-schools.html | 未 | 未 | 未 | 未実施 |
| project-2024-ai-to-chikyu.html | 未 | 未 | 未 | 未実施 |
| project-2024-musical-class.html | 未 | 未 | 未 | 未実施 |
| project-2024-yunotsu.html | 未 | 未 | 未 | 未実施 |
| project-2025-theater-class.html | 未 | 未 | 未 | 未実施 |
| project-2026-wakakusa.html | 未 | 未 | 未 | 未実施 |
| project-international-exchange.html | 草稿 | 草稿 | 草稿 | 未実施 |
| project-magemage-revolution.html | 未 | 未 | 未 | 未実施 |
| project-workshops.html | 未 | 未 | 未 | 未実施 |
| team.html | 未 | 未 | 未 | 未実施 |
| works.html | 未 | 未 | 未 | 未実施 |
| profile-yamane.html | 未 | 未 | 未 | 未実施 |
| profile-sasada-haruto.html | 未 | 未 | 未 | 未実施 |
| project-2026-stage-design.html | 未 | 未 | 未 | 未実施 |
| project-2024-special-workshop.html | 未 | 未 | 未 | 未実施 |
| project-2017-iwami-visit.html | 未 | 未 | 未 | 未実施 |
| media-2026-sanin-chuo-takeuchi.html | 未 | 未 | 未 | 未実施 |
| business.html | 未 | 未 | 未 | 未実施 |
| award-2026.html | 未 | 未 | 未 | 未実施 |

## 更新の運用
日本語の変更時は各言語の対応箇所を変更し、翻訳・レビュー状態を更新する。新しい日程・人物名は原本と照合する。言語別のページで原文と矛盾する情報を出さない。
