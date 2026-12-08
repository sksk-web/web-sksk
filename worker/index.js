// Worker kecil untuk log masuk GitHub (OAuth) bagi panel Decap CMS.
//
// Laluan:
//   /api/auth      -> hantar admin ke halaman kebenaran GitHub
//   /api/callback  -> terima kod daripada GitHub, tukar kepada token,
//                     dan serahkan token kepada tetingkap /admin
// Laluan lain dihidangkan terus sebagai fail statik (lihat wrangler.jsonc).
//
// Rahsia (tetapkan di Cloudflare, JANGAN commit):
//   GITHUB_CLIENT_ID      Client ID daripada GitHub OAuth App
//   GITHUB_CLIENT_SECRET  Client secret daripada GitHub OAuth App

// Repo awam: public_repo sudah cukup untuk menulis siaran dan membuka PR.
const SKOP = "public_repo,read:user";
const KUKI_STATE = "sksk_oauth_state";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/auth") return mulaLogMasuk(url, env);
    if (url.pathname === "/api/callback") return terimaCallback(request, url, env);

    // Selain /api/*, hidangkan fail statik
    return env.ASSETS.fetch(request);
  },
};

function mulaLogMasuk(url, env) {
  if (!env.GITHUB_CLIENT_ID) {
    return teks("GITHUB_CLIENT_ID belum ditetapkan di Cloudflare.", 500);
  }
  const state = rawak();
  const github = new URL("https://github.com/login/oauth/authorize");
  github.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  github.searchParams.set("redirect_uri", `${url.origin}/api/callback`);
  github.searchParams.set("scope", SKOP);
  github.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: github.toString(),
      // Kuki state menghalang serangan CSRF pada /api/callback
      "Set-Cookie": `${KUKI_STATE}=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      "Cache-Control": "no-store",
    },
  });
}

async function terimaCallback(request, url, env) {
  const kod = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const stateKuki = bacaKuki(request.headers.get("Cookie"), KUKI_STATE);

  if (!kod || !state || !stateKuki || state !== stateKuki) {
    return halamanKeputusan(url.origin, "error", { message: "Permintaan log masuk tidak sah. Sila cuba semula." });
  }

  const jawapan = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json", "User-Agent": "sksk-cms-auth" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code: kod,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const data = await jawapan.json().catch(() => ({}));

  if (!data.access_token) {
    return halamanKeputusan(url.origin, "error", { message: "GitHub menolak log masuk. Sila cuba semula." });
  }
  return halamanKeputusan(url.origin, "success", { token: data.access_token, provider: "github" });
}

// Halaman kecil dalam tetingkap pop timbul yang menghantar keputusan kepada /admin.
// Mesej hanya dihantar kepada asal (origin) laman ini sendiri.
function halamanKeputusan(origin, status, isi) {
  const mesej = `authorization:github:${status}:${JSON.stringify(isi)}`;
  const skrip = `
    (function () {
      if (!window.opener) { document.body.textContent = "Sila buka panel admin semula."; return; }
      var asal = ${JSON.stringify(origin)};
      var mesej = ${JSON.stringify(mesej)};
      window.addEventListener("message", function (e) {
        if (e.origin !== asal) return;
        window.opener.postMessage(mesej, asal);
      }, { once: true });
      window.opener.postMessage("authorizing:github", asal);
    })();`;
  const nonce = rawak();
  const html = `<!doctype html><html lang="ms"><head><meta charset="utf-8"><title>Log masuk</title></head>
<body><p>${status === "success" ? "Log masuk berjaya. Tetingkap ini akan ditutup." : "Log masuk gagal."}</p>
<script nonce="${nonce}">${skrip}</script></body></html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; frame-ancestors 'none'`,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      // Padam kuki state selepas digunakan
      "Set-Cookie": `${KUKI_STATE}=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
    },
  });
}

function rawak() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function bacaKuki(header, nama) {
  if (!header) return null;
  for (const bahagian of header.split(";")) {
    const [k, ...v] = bahagian.trim().split("=");
    if (k === nama) return v.join("=");
  }
  return null;
}

function teks(isi, status = 200) {
  return new Response(isi, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
