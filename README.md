# CF-Blog — Cloudflare Workers 博客

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/n4143524-dotcom/cloudflare-workers-blog/tree/easy-cloudflare-deploy)

> 这是一个运行在 Cloudflare Workers 上的博客程序，使用 Cloudflare KV 作为数据库，无其他运行时依赖。

**现在推荐直接使用上面的「Deploy to Cloudflare」按钮部署。** Cloudflare Workers 支持从公开 GitHub 仓库创建项目，并可根据 Wrangler 配置自动创建需要的 KV 资源。citeturn0search1turn2search0

原项目演示地址: [https://blog.gezhong.vip](https://blog.gezhong.vip "CF-Blog 演示站点")

### 原项目TG 讨论群: [@CloudflareBlog](https://t.me/cloudflareblog "")

# 主要特点
* 使用 Workers 提供的 KV 作为数据库
* 使用 Cloudflare 缓存 HTML 来降低 KV 读写
* 所有 HTML 页面均为缓存，可达到静态博客的速度
* 使用 KV 作为数据库，可达到 WordPress 的灵活性
* 后台使用 Markdown 语法，方便快捷
* 一键发布（页面重构 + 缓存清理）

# 🚀 新手部署（推荐）

## 方法一：一键部署到 Cloudflare Workers

1. 点击本页顶部的 **Deploy to Cloudflare**。
2. 登录你的 Cloudflare 账号，并授权 Cloudflare 使用 GitHub。
3. 在 Cloudflare 的部署向导中确认 Worker 名称。
4. 该项目的 `wrangler.toml` 已声明 `CFBLOG` KV binding；当前 Wrangler/Workers 支持自动创建没有预先填写 ID 的 KV 资源，因此新账号不需要先手动创建 KV。citeturn2search0turn2search4
5. 完成部署后打开 Cloudflare 提供的 `workers.dev` 地址。
6. 进入 `/admin`，使用 `index.js` 中配置的管理员账号登录。

> **重要：首次部署后请立即修改管理员密码。** 这个老项目把博客配置直接写在 `index.js` 顶部，当前版本仍保持原项目的数据模型和运行方式，因此不要把生产密码、Cloudflare API Token 等真实凭据提交到 Git。

## 方法二：Cloudflare Workers Dashboard + GitHub

如果你不想使用按钮，也可以：

1. 打开 Cloudflare Dashboard → **Workers & Pages**。
2. 选择 **Create application → Get started → Import a repository**。
3. 选择 `n4143524-dotcom/cloudflare-workers-blog`，或你自己的 fork。
4. 项目根目录选择仓库根目录。
5. Deploy command 使用：

```bash
npx wrangler deploy
```

Cloudflare Workers Builds 支持直接连接 GitHub，并在 push 后自动部署。citeturn0search17turn0search18

## 方法三：本地命令行

需要 Node.js 后，进入项目目录执行：

```bash
npx wrangler deploy
```

当前 Wrangler 支持在没有资源 ID 的情况下自动 provision KV；首次部署时会为当前账号创建并绑定 `CFBLOG`。citeturn2search0turn2search4

如果需要本地开发：

```bash
npx wrangler dev
```

本地 Wrangler 默认使用本地 KV 模拟数据，不会直接污染生产 KV。citeturn2search2

# Pages 还是 Workers？

**推荐 Workers，而不是 Pages。**

这个项目原本就是 Cloudflare Workers 的 Service Worker 写法：代码直接使用全局 `CFBLOG` KV binding 和 `addEventListener("fetch", ...)`。Cloudflare Pages 的 Advanced Mode 要求 `_worker.js` 使用 Module Worker syntax，因此不能把当前 `index.js` 原封不动地当作 Pages Function 部署。citeturn2search11turn0search0

如果你特别希望使用 Pages，后续可以进一步把 `index.js` 从 Service Worker syntax 重构成 Module Worker，并提供 `functions/_worker.js`/Advanced Mode 版本；本次改动先保证 **Workers 一键部署稳定可用**，避免为了 Pages 兼容而大幅改动成熟的博客逻辑。

# 配置说明

主要配置仍在 `index.js` 顶部的 `OPT` 对象中，包括：

* `siteDomain`：博客域名
* `siteName`：博客名称
* `siteDescription`：博客描述
* `keyWords`：SEO 关键词
* `pageSize`：分页文章数
* `recentlySize`：最近文章数
* `themeURL`：主题地址
* `cacheTime`：HTML 缓存时间

发布时使用的 Cloudflare Zone ID 和 API Token 也在旧代码的 `OPT` 中。**生产环境不建议继续把这些敏感信息硬编码到源代码中；建议后续迁移到 Worker Secrets。**

# 承载能力
 * KV 基本不存在瓶颈，因为使用了缓存，读写很少
 * 原作者给出的 Workers/KV 承载说明请结合当前 Cloudflare 产品限制重新评估，不建议直接把旧文档中的数字当作今天的容量保证
 * 文章数据主要存储在 KV 中

# 更新日志

> [持续更新地址 https://blog.gezhong.vip/article/009000/update-log.html](https://blog.gezhong.vip/article/009000/update-log.html "更新日志")

## 最近更新（2020-12-31）
* 2020-12-31: 加入 sitemap.xml
* 2020-12-24: 本次更新主要针对 SEO 和阅读次数，以及多项细节优化

### 前端演示
[https://blog.gezhong.vip](https://blog.gezhong.vip "演示站点")

![](https://s3.ax1x.com/2020/12/22/rrP81S.png)

### 后端演示

![](https://s3.ax1x.com/2020/12/22/rrAWrD.png)

## 捐赠

如果你觉得本项目帮到了你，还请支持一下原作者。

* [捐赠](https://afdian.net/@zhaopp "爱发电")
