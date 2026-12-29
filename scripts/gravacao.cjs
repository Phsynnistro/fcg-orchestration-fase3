// Registro temporal da execução no Kind. Somente o conteúdo da página é capturado.
const {mkdirSync, writeFileSync} = require('node:fs');
const {join} = require('node:path');
const {setTimeout: wait} = require('node:timers/promises');

function gravar(page, out, nome, limite) {
  const pasta = join(out, 'gravacao', nome);
  mkdirSync(pasta, {recursive: true});
  const inicio = Date.now();
  let parar = false;
  const tarefa = (async () => {
    while (!parar && Date.now() - inicio < limite) {
      const agora = Date.now();
      const arquivo = join(pasta, agora + '.jpg');
      try {
        const pixels = await page.screenshot({type: 'jpeg', quality: 92, timeout: 5000});
        writeFileSync(arquivo, pixels);
      } catch (err) {
        if (page.isClosed()) break;
        console.warn('Quadro indisponível em', nome, err.name);
      }
      const intervalo = nome === 'terminal' && agora - inicio > 42000 ? 1200 : 300;
      await wait(Math.max(20, intervalo - (Date.now() - agora)));
    }
  })();
  return async () => { parar = true; await tarefa; };
}

// O filtro inicial mostra os dois gatilhos e as mensagens sintéticas.
// A segunda consulta seleciona o identificador retornado pelo POST do catálogo.
async function explorar(page, out, base, pedido) {
  const seletor = '{app="notifications-function"}';
  const consultas = [
    seletor + ' |~ "Event recebido|Pedido:|ENVIADO|Para:|Executed .Functions"',
    seletor + ' |= ' + JSON.stringify(pedido)
  ];
  for (const [i, expr] of consultas.entries()) {
    const datasource = {type: 'loki', uid: 'fcg-loki'};
    const query = {refId: 'A', datasource, expr, editorMode: 'code', queryType: 'range'};
    const panes = {fcg: {datasource: datasource.uid, queries: [query], range: {from: 'now-15m', to: 'now'}}};
    const url = new URL('/explore', base);
    url.search = new URLSearchParams({schemaVersion: '1', orgId: '1', panes: JSON.stringify(panes)});
    await page.goto(url.href, {waitUntil:'domcontentloaded'});
    const parar = gravar(page, out, 'loki-'+i, 18000);
    try {
      await wait(5400);
      await page.keyboard.press('Escape');
      await page.mouse.move(1160, 715);
      await wait(1800);
      await page.screenshot({path:join(out, 'loki-'+i+'.png')});
      console.log('Grafana Explore', i, 'pedido nos registros:', (await page.locator('body').innerText()).includes(pedido));
      await page.mouse.wheel(0, 220);
      await wait(2700);
      await page.screenshot({path:join(out, 'loki-'+i+'-detalhe.png')});
    } finally { await parar(); }
  }
}

module.exports = {gravar, explorar};
