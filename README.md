# 浪浪交易复盘

[在线查看浪浪交易复盘](https://0xweg.github.io/langlang-trade-review/)

基于 TradingView Lightweight Charts 的合约复盘页面，支持按交易记录定位开平仓、切换 K 线周期和浏览相邻行情。时间采用北京时间（UTC+8）。

安装 Node.js 后，在项目目录运行以下命令，再用浏览器打开生成的 index.html。

```sh
npm install
npm run build
```

公开版展示 2022 年 5 月至 2024 年 6 月的 4,794 笔交易，涵盖 128 个合约。原表中 14 笔时间或均价异常的记录已排除。查看行情需要联网，页面会向 OKX 公开接口请求对应合约和时间范围的历史 K 线。

如需使用自己的记录，将 JSON 数组保存到 src/trades.json，字段格式参照 src/langlang.json，然后重新构建。本地生成的 index.html 会内嵌记录，仅供本地使用。GitHub Pages 只使用 src/langlang.json 构建。仓库采用文件白名单，默认排除本地数据、依赖及构建产物。
