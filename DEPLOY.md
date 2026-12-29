# 双课程期末复习门户 · 部署指南

本目录已打包为可直接发布的纯静态门户（内含 `51 单片机` 与 `数据库系统概论` 两套复习站），所有资源均采用相对路径，无任何构建步骤或后端依赖。

## 方案一：GitHub Pages 免费永久托管（推荐）

### 第 1 步：在 GitHub 新建空仓库
1. 打开 <https://github.com/new> 并登录账号 **`qingningrt`**。
2. 填写仓库名，例如 **`exam-review-portal`**。
3. 可见性选 **Public**（免费版 GitHub Pages 要求公开仓库）。
4. **不要**勾选 README、`.gitignore` 或 License，直接点击 **Create repository**。

### 第 2 步：推送本目录到 GitHub
在 `e:\code\数据库\exam-review-portal` 打开 PowerShell，依次执行：

```powershell
cd "e:\code\数据库\exam-review-portal"
git remote add origin https://github.com/qingningrt/exam-review-portal.git
git push -u origin main
```

> 若提示登录，浏览器会自动弹出 Git Credential Manager 授权窗口（完成授权即可）。如果仓库名不是 `exam-review-portal`，请替换上面 URL 中的仓库名。

### 第 3 步：在网页端开启 GitHub Pages
1. 进入你的仓库页面 → **Settings** → 左侧栏 **Pages**。
2. 在 **Build and deployment → Source** 下选择 **Deploy from a branch**。
3. Branch 选择 **`main`**、目录选择 **`/(root)`**，点击 **Save**。
4. 等待约 1–2 分钟刷新页面，即可看到永久 HTTPS 访问地址：
   - 总门户：`https://qingningrt.github.io/exam-review-portal/`
   - 51 单片机直达：`https://qingningrt.github.io/exam-review-portal/mcu51/`
   - 数据库直达：`https://qingningrt.github.io/exam-review-portal/db/`

---

## 方案二：空闲电脑 + SakuraLauncher 内网穿透（备选）

如果暂时不方便推送 GitHub，可以直接把整个 `exam-review-portal` 文件夹拷贝到空闲电脑：

1. 双击运行 **`start_server.bat`**（自动按 `caddy` → `python` → `npx http-server` 顺序监听 `127.0.0.1:8080`；也可以在命令行传入自定义端口，如 `start_server.bat 8888`）。
2. 在 SakuraFrp 网页面板创建隧道：
   - **节点**：无备案域名请选 **香港 / 日本 / 新加坡** 等境外节点（避免国内节点拦截未备案 HTTP）。
   - **类型**：`TCP`
   - **本地 IP / 端口**：`127.0.0.1` / `8080`（与脚本一致）
3. 在空闲电脑打开 **SakuraLauncher** 启动隧道，并将系统电源设置中「接通电源时睡眠」改为 **从不**。
4. 用手机 4G/5G 流量打开日志显示的 `http://frp-xxx.top:端口` 即可访问。

> 提示：所有用户的学习进度、错题和笔记均保存在各自浏览器的 `localStorage` 中，多人同时访问互不覆盖。
