# BlueBerry · 游戏策划作品集

原生 HTML / CSS / JS，无依赖、无需构建。发布仓库为 `BlueBerrrrrrry/gd-portfolio`，Pages 地址为 [blueberrrrrrry.github.io/gd-portfolio](https://blueberrrrrrry.github.io/gd-portfolio/)。站内页面和资源保留相对路径。

## 本地启动（Windows）
1. 先解压整个 ZIP，进入解压后含 `index.html` 的文件夹。不要在压缩包预览界面运行脚本。
2. 双击 `一键本地预览.bat`。它会找可用的 Python 3.8+（`py` 或 `python`）或 Node.js 14+（`node`），启动服务，再用默认浏览器打开。默认端口 8000，被占用时自动换端口，实际地址会显示在窗口中。
3. 保持命令窗口打开。结束预览按 Ctrl+C。如浏览器未弹出，可复制窗口中的地址。如三种命令都不可用，可先双击 `index.html`，点作品会打开独立案例页。

在项目目录也可运行 `node .preview/serve.cjs` 或 `py -3 .preview/serve.py`。macOS / Linux 可用 `python3 .preview/serve.py`。以窗口打印的地址为准。

## 维护
- 首页文案、GameJam、游戏履历与联系方式在 `index.html`。邮箱、B 站和 GitHub 暂显示「待补充」。有明确可公开的联系方式时再补链接。
- 抽屉直接读取 `cases/` 下的独立案例页。案例正文、图片替代文本和图注均在案例页维护。
- `assets/img/moba/` 下的 `moba_concept_ranged.png` 与 `moba_concept_melee.png` 分别展示双枪和合剑形态。首页 MOBA 卡片沿用双枪图作为封面，详情内展示两张完整原图。
- 实习模块使用已脱敏职责与官方 B 站首曝链接。

## 发布到新 GitHub Pages 仓库
1. 在 `BlueBerrrrrrry` 账号下新建公开仓库 `gd-portfolio`，留空 README、`.gitignore` 和许可证初始化选项。
2. 打开 PowerShell，进入包含 `index.html` 的 `gd-portfolio` 文件夹。首次提交和推送运行以下命令。`.gitignore` 会排除 `.preview/` 与 `一键本地预览.bat`，发布时保留 `.nojekyll`。
   ```powershell
   git init -b main
   git add .
   git status --short
   git commit -m "Build game design portfolio"
   git remote add origin https://github.com/BlueBerrrrrrry/gd-portfolio.git
   git push -u origin main
   ```
3. 打开 [gd-portfolio 的 Pages 设置](https://github.com/BlueBerrrrrrry/gd-portfolio/settings/pages)。在 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，选择 **main** 和 **/(root)**，然后点 **Save**。
4. 首次部署完成后，打开 [作品集首页](https://blueberrrrrrry.github.io/gd-portfolio/)，检查两张案例卡片是否打开抽屉。分别打开 [Blood Awakening 独立页](https://blueberrrrrrry.github.io/gd-portfolio/cases/blood-awakening.html) 和 [MOBA 独立页](https://blueberrrrrrry.github.io/gd-portfolio/cases/moba-hero-design.html)，确认 MOBA 两张图片都能显示。
