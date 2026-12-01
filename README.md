# WZ66 Entertainment 网站预览与部署

## 本地预览

解压 ZIP 后，用 Chrome、Edge 或 Safari 打开同一目录下的 `index.html`。网站由 `index.html`、`styles.css`、`script.js` 和 `assets/` 组成，解压后即可离线查看。首页横幅可用下方四个按钮切换。

## 替换正式资料

- 上传的标志位于 `assets/wz66-logo.jpg`。如更换文件名，同步更新 HTML 中两处标志路径。
- 在 `index.html` 更新演唱会名称、日期、地点及合作信息。车展、羽毛球及足球项目公布后，再更新标注和实际资料。
- 目前活动视觉为概念配图。可用正式素材覆盖 `assets/` 中对应 JPG，并同步更新图片说明和替代文字。
- 演唱会媒体区包含视频、搭建照片和预留图集。把正式照片或 MP4 放进 `assets/`，然后只需编辑 `script.js` 顶部的 `concertMedia`。视频位置分别是 `highlights`（现场精选）、`behindTheScenes` 和 `behindTheScenesSecond`（两段幕后影片）、`creator`（首页 KOL 播放器）。三个照片位分别是 `stage`（舞台）、`audience`（观众）、`sponsorship`（合作现场）。
- 视频填 `video: './assets/concert-highlight.mp4'`，有英文 WebVTT 字幕时填写 `captions`。照片填 `image: './assets/stage.jpg'` 并补上 `alt` 的文字描述。保存后刷新页面，对应版位会自动显示。KOL 姓名及授权文案可在 `index.html` 更新。
- **Stage Setup** 的三张现场照片位于幕后影片下方。可在 `index.html` 替换 `stage-setup-1.jpg` 至 `stage-setup-3.jpg` 的引用。
- KOL Spotlight 播放第二段 MP4，可通过 `creator.video` 更换。浏览器允许时会静音自动播放。第一段已转成循环 GIF，用作足球项目卡片的循环背景，文件位于 `assets/football-promo.gif`。
- 用已确认的合作邮箱或表单网址替换 Partnerships 区域的联系占位文字。所有 `./assets/` 相对路径应保留，以兼容 GitHub 项目网址和自定义域名。

## 发布到 GitHub Pages

1. 创建一个 GitHub 仓库。使用 GitHub Free 时可选公开仓库。把解压后的文件与 `assets/` 上传到仓库根目录，让 `index.html` 位于顶层。
2. 打开仓库 **Settings → Pages**。在 **Build and deployment** 中选 **Deploy from a branch**，选 `main` 和 `/ (root)` 后保存。
3. 在 **Settings → Pages** 查看发布地址。项目仓库通常是 `https://你的帐号.github.io/仓库名/`。在浏览器确认图片和横幅正常后再绑定正式域名。

## 绑定自定义域名

1. 在 GitHub 帐号或组织的 Pages 设置中验证域名。然后在网站仓库的 **Settings → Pages → Custom domain** 填入正式主域名并保存，例如 `www.example.com` 或 `example.com`。GitHub 会在发布分支生成 `CNAME` 文件，后续更新时保留它。
2. 到域名服务商设置 DNS。`www` 或其他子域名使用 CNAME，指向 `你的帐号.github.io` 或 `你的组织.github.io`，目标只填主机名。若使用裸域名，在 `@` 上添加四条 A 记录：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`。同时正确配置裸域名和 `www` 后，GitHub Pages 会把另一版本重定向至所选主域名。
3. 等 DNS 验证及证书签发完成，再在 **Settings → Pages** 勾选 **Enforce HTTPS**，用正式 HTTPS 网址检查一遍。

[GitHub Pages 发布分支设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)  
[GitHub Pages 自定义域名设置](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
