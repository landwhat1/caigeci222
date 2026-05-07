const express = require('express');
const netease = require('netease-cloud-music-api');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/search', (req, res) => {
  const keywords = req.query.keywords || '';
  netease.search({ s: keywords, limit: 20 }, (err, data) => {
    if (err) {
      console.error('搜索失败:', err);
      return res.status(500).json({ code: 500, error: err.message || err });
    }
    res.json({ code: 200, result: data });
  });
});

app.get('/song/url', (req, res) => {
  const id = req.query.id;
  if (!id) return res.status(400).json({ code: 400, error: '缺少id参数' });
  netease.getPlayUrl(id, 320000, (err, data) => {
    if (err) {
      console.error('获取歌曲URL失败:', err);
      return res.status(500).json({ code: 500, error: err.message || err });
    }
    res.json({ code: 200, data: data.data || [] });
  });
});

app.get('/song/detail', (req, res) => {
  const ids = req.query.ids;
  if (!ids) return res.status(400).json({ code: 400, error: '缺少ids参数' });
  netease.getSongDetail(ids, (err, data) => {
    if (err) {
      console.error('获取歌曲详情失败:', err);
      return res.status(500).json({ code: 500, error: err.message || err });
    }
    res.json({ code: 200, songs: data });
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`网易云音乐API服务已启动: http://localhost:${PORT}`);
  console.log(`测试搜索: http://localhost:${PORT}/search?keywords=演员`);
});