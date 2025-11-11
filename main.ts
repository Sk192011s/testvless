import { serve } from "https://deno.land/std/http/server.ts";

const userID = "4b8dee67-3bbf-4ecc-bbd8-4654862f61de";
const proxyIP = Deno.env.get('PROXYIP') || '';
const credit = Deno.env.get('CREDIT') || 'DenoBy-ModsBots';

serve(async (request: Request) => {
  const upgrade = request.headers.get('upgrade') || '';
  if (upgrade.toLowerCase() !== 'websocket') {
    const url = new URL(request.url);
    switch (url.pathname) {
      case '/': {
        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Deno Proxy</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; margin:0; background:#f7f9fc; color:#333; }
    .box { background:#fff; padding:40px; border-radius:12px; box-shadow:0 5px 20px rgba(0,0,0,0.1); text-align:center; }
    h1 { font-size:2em; color:#007bff; }
    a.btn { display:inline-block; margin-top:20px; background:#007bff; color:#fff; padding:10px 20px; border-radius:6px; text-decoration:none; }
    a.btn:hover { background:#0056b3; }
    footer { margin-top:30px; font-size:0.9em; color:#888; }
  </style>
</head>
<body>
  <div class="box">
    <h1>🚀 Deno Proxy is Running</h1>
    <p>Your VLESS config is ready.</p>
    <a class="btn" href="/${userID}">Get Config</a>
  </div>
  <footer>Powered by Deno • <a href="https://t.me/modsbots_tech" target="_blank">@modsbots_tech</a></footer>
</body>
</html>`;
        return new Response(html, { headers: { "content-type": "text/html" } });
      }

      case `/${userID}`: {
        const host = url.hostname;
        const port = url.port || (url.protocol === "https:" ? 443 : 80);
        const vless = `vless://${userID}@${host}:${port}?encryption=none&security=tls&sni=${host}&fp=randomized&type=ws&host=${host}&path=%2F%3Fed%3D2048#${credit}`;

        const clash = `
- type: vless
  name: ${host}
  server: ${host}
  port: ${port}
  uuid: ${userID}
  network: ws
  tls: true
  udp: false
  sni: ${host}
  client-fingerprint: chrome
  ws-opts:
    path: "/?ed=2048"
    headers:
      host: ${host}`;

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VLESS Config</title>
  <style>
    body { font-family:'Segoe UI',sans-serif; background:#f7f9fc; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; margin:0; color:#333; }
    .box { background:#fff; padding:40px; border-radius:12px; box-shadow:0 5px 20px rgba(0,0,0,0.1); width:90%; max-width:800px; }
    pre { background:#eee; padding:20px; border-radius:8px; text-align:left; font-family:monospace; }
    button { background:#28a745; color:#fff; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; float:right; }
    button:hover { background:#1e7e34; }
    h1 { color:#007bff; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Your VLESS Configuration</h1>
    <h3>V2Ray / V2RayNG URI</h3>
    <pre id="vless">${vless}</pre>
    <button onclick="copy('vless')">Copy</button>

    <h3>Clash Meta YAML</h3>
    <pre id="clash">${clash}</pre>
    <button onclick="copy('clash')">Copy</button>
  </div>
  <footer style="margin-top:20px;">Powered by Deno • <a href="https://t.me/modsbots_tech" target="_blank">@modsbots_tech</a></footer>
  <script>
    function copy(id){ const e=document.getElementById(id); navigator.clipboard.writeText(e.innerText).then(()=>alert('Copied!')); }
  </script>
</body>
</html>`;
        return new Response(html, { headers: { "content-type": "text/html" } });
      }

      default:
        return new Response("Not Found", { status: 404 });
    }
  } else {
    return await vlessOverWSHandler(request);
  }
});

// --- (rest of your proxy code unchanged below) ---

// ... keep the websocket, tcp, udp, and helper functions from your original script
