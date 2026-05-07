const netease = require('netease-cloud-music-api');

async function main() {
  // 启动服务器
  const app = netease.callback();
  const port = 3000;

  app.listen(port, () => {
    console.log(`网易云音乐API服务已启动: http://localhost:${port}`);
    console.log(`测试搜索: http://localhost:${port}/search?keywords=演员`);
  });
}

main().catch(console.error);