// Duas sessões de terminal no Chrome do runner. A saída vem de processos reais.
// Não há entrada do navegador para o shell nem gravação de cabeçalhos ou corpos HTTP.
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {chromium} = require('playwright-core');
const {gravar} = require('./gravacao.cjs');
const {setTimeout:wait} = require('node:timers/promises');
const out = process.argv[2];

async function main() {
  if (process.env.GATEWAY_URL) throw Error('A gravação usa apenas o laboratório local');
  const browser = await chromium.launch({channel:'chrome', headless:true});
  let watch, compra, parar;
  try {
    const page = await browser.newPage({viewport:{width:1600,height:1000}});
    await page.setContent(`<!doctype html><html lang="pt-BR"><meta charset="utf-8">
      <style>
      body{margin:0;background:#091926;color:#ebf7ff;font:24px sans-serif}
      h1{font-size:27px;margin:0;padding:20px 42px;background:#112d43;letter-spacing:.4px}
      span{color:#65e5c1;margin-right:25px}
      time{float:right;font:23px monospace;color:#bee0f6}
      section{margin:20px 42px}
      </style>
      <h1><span>01</span>Kong &nbsp; / &nbsp; Requisições HTTP <time></time></h1>
      <section id="api"></section>
      <h1><span>02</span>Kubernetes &nbsp; / &nbsp; Réplicas da função</h1>
      <section id="keda"></section></html>`);
    await page.addStyleTag({path:require('node:path').join(require.resolve('@xterm/xterm'),'../../css/xterm.css')});
    await page.addScriptTag({path:require.resolve('@xterm/xterm')});
    await page.evaluate(() => {
      window.terms = {};
      for (const [name,rows] of [['api',18],['keda',9]]) {
        const term = new window.Terminal({cols:106,rows,fontFamily:'monospace',fontSize:22,lineHeight:1.1,
          convertEol:true,disableStdin:true,cursorBlink:false,scrollback:500,
          theme:{background:'#091926',foreground:'#edf5ff',cyan:'#85ceff',green:'#65e5c1',yellow:'#ffcf83'}});
        term.open(document.getElementById(name));
        window.terms[name] = term;
      }
      const time = () => { document.querySelector('time').innerText = new Date().toISOString().slice(11,19)+' UTC'; };
      time(); setInterval(time, 250);
    });
    function executar(cmd, id) {
      const child = spawn('bash',['-c',cmd],{stdio:['ignore','pipe','pipe']});
      for (const stream of [child.stdout,child.stderr]) {
        stream.setEncoding('utf8');
        stream.on('data',chunk=>{
          if (id==='api' && stream===child.stdout) process.stdout.write(chunk.replace(/\x1b\[\d+m/g,''));
          page.evaluate(([n,s]) => window.terms[n].write(s),[id,chunk]).catch(()=>{});
        });
      }
      return child;
    }
    parar = gravar(page,out,'terminal',155000);
    // O watch fica ativo durante o tráfego gerado após a compra.
    watch = executar("PS4='\\$ '; set -x; exec kubectl -n fcg get deployment notifications-function --watch", 'keda');
    await wait(800);
    compra = executar(`set -e
      PS4='$ '
      set -x
      curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' http://127.0.0.1:8000/api/games
      { set +x; } 2>/dev/null
      sleep 3
      set -x
      curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' http://127.0.0.1:8000/api/users/me
      { set +x; } 2>/dev/null
      sleep 3
      set -x
      exec node scripts/fase3.mjs`,'api');
    const [status] = await once(compra,'close');
    if (status!==0) throw Error('Falha no teste do Kong. Consulte fluxo.txt.');
  } finally {
    watch?.kill();
    if (compra && compra.exitCode===null) compra.kill();
    if (parar) await parar();
    await browser.close();
  }
}
main().catch(e=>{ console.error(e.message);process.exitCode=1; });
