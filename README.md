# PRINTORA

Next.js App Router、TypeScript、Tailwind CSS、Swiper、GSAP、next-intl 与 Lucide。开发与生产构建在 Node.js 22 上验证。

## 本地启动

```powershell
npm ci --registry=https://registry.npmjs.org
npm run dev
```

开发地址为 http://localhost:3000 。如已在同一目录运行生产预览，先停止预览再启动开发模式，避免同时写入 .next。

## 生产预览

```powershell
npm run build
npm start -- -H 127.0.0.1 -p 3210
```

## 修改内容

- app/data.ts 集中保存品牌名称、服务、机型与演示规格。前三项用于首页轮播。型号末尾标识作为详情页路径及清单键，替换时保持唯一且稳定。图片编号对应 public 目录，首屏定位样式为 app/style.css 中的 .m15、.m12 和 .m17。
- app/ui.tsx 负责公用导航、语言与询价状态。双语文案通过 t(英文, 中文) 与 next-intl 的 locale 切换。默认英文。浏览器 localStorage 仅保存 language 和 enquiry，不保存联系表单。
- /products 支持 q、filter 和 page 查询参数。/enquiry?add=机型标识 会加入指定设备，已存在时保留数量。
- 询价页只生成文本，不向服务器发送个人信息。剪贴板复制需浏览器允许，在 localhost 或 HTTPS 下使用。
- sources.json 记录各演示图片来源，包括 Unsplash、Canon Malaysia、Precede 和 ACP。品牌滚动条为文字样式演示。正式上线前请确认图片和商标使用授权，替换或核验所有型号、参数与服务内容。无真实合作关系声明。
- 预览使用 127.0.0.1，不向外网发布。

## 手动回归

在 390、768、1440 和 1920 像素宽度下检查首页轮播、暂停、语言切换、导航、搜索、筛选、分页、详情放大、加入两款设备、更改数量、刷新持久化、生成并复制询价、删除项目和空状态。打开系统减少动态效果后应停止自动轮播和滚动动画。

首页 /#contact 提供租赁、耗材和技术支持留言预览，与询价页复用 app/message-form.tsx。留言仅在当前页面预览与复制，未连接发送服务。

在 app/data.ts 的 company 中配置地址、电话、邮箱与 WhatsApp 国际号码。替换成真实资料后将 demo 改为 false 并重新构建，可启用电话、邮箱链接与指定收件人的 WhatsApp 对话。演示模式使用不带收件人号码的分享链接。

## GitHub Pages

https://xiang1qiao.github.io/printora/ 为公开演示地址。main 保存源代码。构建时设置环境变量 NEXT_PUBLIC_BASE_PATH=/printora，执行 npm run build，将 out 目录内容与空文件 .nojekyll 一起发布到 gh-pages 分支根目录。更新 main 后需要重新构建并发布。
