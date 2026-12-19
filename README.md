# 见地 Insights

《经邦论策》的访谈存档与主持人写作站点：https://ensights.github.io（仓库 `ensights/ensights.github.io`）。

## 本地运行

```bash
npm ci
npm run dev
```

## 发布

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）自动构建并部署到 GitHub Pages。推送前可以先检查：

```bash
npm run check
npm run build
```

站点地址只写在 `src/site-config.mjs`；以后换正式域名，只改这一处。

## 内容位置

- 期次：`src/data/episodes/<slug>.md`
- 完整访谈：`src/data/full/<slug>.md`
- 分集：`src/data/parts/<slug>-<part>.md`
- 英文简介：`src/data/en-briefs/<slug>.md`
- 嘉宾照片：`public/images/<slug>.webp`（照片来源写进 `portraitCredit`／`portraitCreditEn`）

## 预告下一期

在期次文件里写 `status: upcoming`，并填写 `recordedOn`、`location`／`locationEn` 和 `highlights`／`highlightsEn`（本期主要话题）；期次文件的正文就是中文预告，英文预告放在 `src/data/en-briefs/<slug>.md`。首页、访谈页和本期页面会显示「即将发布」。

全文上线时：删掉 `status: upcoming`，加入 `src/data/full/<slug>.md`，并按需要改写正文与英文简介。

## 主持人手记

手记必须由主持人本人撰写，目前不在站上发布：导航里没有入口，页面放在 `src/pages/_notes/`（以下划线开头的目录不会生成页面）。白艳三集的手记初稿保存在 `../样本_白艳三集版/`。

恢复时：把目录改回 `src/pages/notes/`，在 `src/components/SiteHeader.astro` 加回「手记」链接，再把改写后的手记放回各集正文。

正文使用系统中文字体，不引入完整 CJK webfont。
