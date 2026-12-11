// ============================================================================
// Proxy CBT TKA — sdn1gerduren.pages.dev/cbt-tka/
// ----------------------------------------------------------------------------
// Meneruskan /cbt-tka/* ke aplikasi CBT TKA yang diterbitkan di GitHub Pages
// (repo anggerukmo01-eng/cbt-tka-sdn1gerduren), supaya siswa dan orang tua
// cukup memakai alamat website sekolah. Aplikasi tetap SATU sumber di repo
// CBT; berkas ini hanya pintu masuknya di domain sekolah.
//
// Keamanan: hanya awalan /cbt-tka/ yang diteruskan, hanya ke asal tetap di
// bawah ini (bukan proxy terbuka). Data ujian tetap langsung antara browser
// peserta dan Supabase; fungsi ini hanya menyajikan berkas statis aplikasi.
// ============================================================================

const ASAL = 'https://anggerukmo01-eng.github.io/cbt-tka-sdn1gerduren';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  // Tanpa garis miring akhir, aset relatif aplikasi (app.js, style.css)
  // akan salah alamat — paksa ke /cbt-tka/ dulu.
  if (url.pathname === '/cbt-tka') {
    return Response.redirect(url.origin + '/cbt-tka/' + url.search, 301);
  }
  const sisa = url.pathname.replace(/^\/cbt-tka\/?/, '');
  const tujuan = ASAL + '/' + sisa + url.search;

  const respons = await fetch(tujuan, {
    method: context.request.method,
    headers: {
      accept: context.request.headers.get('accept') || '*/*',
    },
    redirect: 'follow',
  });

  const header = new Headers(respons.headers);
  // fetch() Workers sudah membuka kompresi; panjang/encoding asal tidak
  // boleh diteruskan apa adanya.
  header.delete('content-encoding');
  header.delete('content-length');
  header.set('x-cbt-proxy', 'sdn1gerduren');

  return new Response(respons.body, {
    status: respons.status,
    headers: header,
  });
}
