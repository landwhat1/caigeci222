# 网易云音乐API

基于 netease-cloud-music-api 的Express封装

## 部署到 Railway

1. Fork 或上传代码到 GitHub
2. 去 [Railway.app](https://railway.app) 注册
3. New Project → Deploy from GitHub → 选择本仓库
4. 自动部署，获得 URL 如 `https://xxxx.railway.app`

## 本地运行

```bash
npm install
npm start
```

## API 接口

- `GET /search?keywords=演员&limit=10` - 搜索歌曲
- `GET /song/url?id=32507038` - 获取歌曲播放链接
- `GET /song/detail?ids=32507038` - 获取歌曲详情
- `GET /health` - 健康检查