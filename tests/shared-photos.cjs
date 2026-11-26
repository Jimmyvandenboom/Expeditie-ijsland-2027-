const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml' };
const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  response.end(fs.readFileSync(file));
});
const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWQAAAABJRU5ErkJggg==','base64');
const objects = new Map();
const fakeUser = { id:'11111111-1111-4111-a111-111111111111', email:'test@example.invalid', role:'authenticated', app_metadata:{}, user_metadata:{} };
const token = ['{"alg":"HS256"}', JSON.stringify({ sub:fakeUser.id, exp:Math.floor(Date.now()/1000)+3600 }), 'test']
  .map(value=>Buffer.from(value).toString('base64url')).join('.');

async function createPage(browser, role, base) {
  const ctx = await browser.newContext({ viewport:{width:375,height:850}, serviceWorkers:'block' });
  await ctx.addInitScript(() => localStorage.setItem('expeditie-ijsland-2027-profile','{"firstName":"Test","className":"4T"}'));
  await ctx.route('https://fmoldagpadlcqmboxdxc.supabase.co/**', async route => {
    const request = route.request();
    const { pathname } = new URL(request.url());
    const json = payload => route.fulfill({ json:payload });
    if (pathname === '/auth/v1/token') {
      return json({ access_token:token, refresh_token:'fixture', token_type:'bearer', expires_in:3600, user:fakeUser });
    }
    if (pathname === '/auth/v1/logout') return route.fulfill({ status:204 });
    if (pathname === '/rest/v1/expedition_photo_members') return json([{ role }]);
    if (pathname === '/storage/v1/object/list/expedition-photos') {
      const { prefix } = request.postDataJSON();
      return json([...objects.keys()].filter(key=>key.startsWith(prefix+'/')).map(key=>({
        id:key, name:key.split('/')[1], created_at:'2026-11-26T00:00:00Z'
      })));
    }
    if (pathname === '/storage/v1/object/sign/expedition-photos') {
      return json(request.postDataJSON().paths.map(key=>({ path:key, signedURL:'/object/sign/expedition-photos/'+key+'?token=test' })));
    }
    if (pathname.startsWith('/storage/v1/object/sign/')) return route.fulfill({ body:image, contentType:'image/png' });
    if (pathname === '/storage/v1/object/expedition-photos' && request.method() === 'DELETE') {
      assert.equal(role,'teacher');
      const [key] = request.postDataJSON().prefixes;
      objects.delete(key);
      return json([{ name:key }]);
    }
    if (pathname.startsWith('/storage/v1/object/expedition-photos/') && request.method() === 'POST') {
      const key = pathname.split('/').slice(-2).join('/');
      assert.match(key,/^3\/[0-9a-f-]+\.jpg$/);
      assert.match(request.headers()['content-type'],/^multipart\/form-data/);
      assert.match(request.postDataBuffer().toString('latin1'),/Content-Type: image\/jpeg/i);
      objects.set(key,true);
      return json({ Key:'expedition-photos/'+key });
    }
    return route.abort();
  });
  const page = await ctx.newPage();
  await page.goto(base+'/#fotos');
  await page.getByLabel('E-mailadres').fill(fakeUser.email);
  await page.getByLabel('Wachtwoord').fill('test-only');
  await page.getByRole('button',{name:'Aanmelden'}).click();
  await page.getByRole('button',{name:'+ Foto toevoegen'}).waitFor();
  return page;
}

(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base = 'http://127.0.0.1:'+server.address().port;
  const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium', args:['--no-sandbox'] });
  try {
    const student = await createPage(browser,'student',base);
    await student.getByRole('button',{name:'+ Foto toevoegen'}).click();
    await student.getByLabel('Reisdag').selectOption('3');
    await student.getByLabel('Foto',{exact:true}).setInputFiles({name:'test.png',mimeType:'image/png',buffer:image});
    await student.getByRole('button',{name:'Uploaden',exact:true}).click();
    await student.getByText('Foto toegevoegd.',{exact:true}).waitFor();
    assert.equal(await student.locator('.photo-wall figure').count(),1);
    assert.equal(await student.locator('.photo-delete').count(),0);
    await student.getByRole('button',{name:'Dag 2',exact:true}).click();
    assert.equal(await student.locator('.photo-wall figure').count(),0);

    const teacher = await createPage(browser,'teacher',base);
    await teacher.locator('.photo-wall img').evaluate(img=>img.decode());
    teacher.once('dialog',dialog=>dialog.accept());
    await teacher.getByRole('button',{name:'Verwijder foto 1 van dag 3'}).click();
    await teacher.getByText('Foto verwijderd.',{exact:true}).waitFor();
    assert.equal(await teacher.locator('.photo-wall figure').count(),0);
    await student.getByRole('button',{name:'Vernieuwen'}).click();
    await student.getByRole('button',{name:'Dag 3',exact:true}).click();
    assert.equal(await student.locator('.photo-wall figure').count(),0);
    await teacher.getByRole('button',{name:'Afmelden'}).click();
    await teacher.getByRole('button',{name:'Aanmelden'}).waitFor();
    console.log('PASS: shared photo sign-in, upload, day filter, teacher-only delete, second-browser refresh and logout with Supabase HTTP fixtures.');
  } finally { await browser.close(); server.closeAllConnections(); server.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
