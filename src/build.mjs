import fs from 'node:fs';

const source = name => new URL(name, import.meta.url);
const read = name => fs.readFileSync(source(name), 'utf8').replace(/^\uFEFF/, '');
const readJson = name => JSON.parse(read(name));
const local = !process.argv.includes('--public') && fs.existsSync(source('trades.json'));
const demo = [
  { id: 1, symbol: 'BTC-USDT-SWAP', side: '多', start: '2024-01-01T08:00:00', end: '2024-01-01T08:30:00', open: 42300, close: 42400, pnl: 10 },
  { id: 2, symbol: 'ETH-USDT-SWAP', side: '空', start: '2024-01-01T09:00:00', end: '2024-01-01T09:20:00', open: 2300, close: 2310, pnl: -10 }
];
const trades = local ? readJson('trades.json') : demo;
if (!Array.isArray(trades) || !trades.length) throw new Error('交易列表不能为空');
const seed = local && fs.existsSync(source('seed.json')) ? readJson('seed.json') : [];
const invalid = local && fs.existsSync(source('invalid.json')) ? readJson('invalid.json').map(row => {
  const reason = !Number.isFinite(Number(row.b)) || !Number.isFinite(Number(row.a)) ? '时间格式异常' :
    Number(row.b) < Number(row.a) ? '平仓时间早于开仓时间' : '开仓或平仓均价为空或为零';
  return {id:row.id,symbol:row.symbol,reason};
}) : [];
const data = JSON.stringify({trades,seed,invalid,demo:!local}).replaceAll('<','\\u003c');
const dependency = fs.existsSync(source('../node_modules/lightweight-charts/LICENSE'))
  ? '../node_modules/lightweight-charts' : 'package';
const library = read(dependency + '/dist/lightweight-charts.standalone.production.js').replace(/<\/script/gi,'<\\/script');
const license = read(dependency + '/LICENSE');
const html = read('replay.html').replace('__LICENSE__',() => license)
  .replace('__LIBRARY__',() => library)
  .replace('__DATA__',() => data);
fs.writeFileSync(source('../index.html'),html);
