const photoState = { member: null, phase: 'loading', items: [], message: '', busy: false };
let photoClient;
let photoBucket;

function sharedPhotosPanel() {
  const { member, phase, items, message, busy } = photoState;
  if (!member) return `<section class="panel"><h2>Fotoalbum van de groep</h2>
    <p>Meld je aan met je fotoalbumaccount om foto’s te bekijken of toe te voegen.</p>
    <form id="photo-sign-in">
      <label>E-mailadres <input name="email" type="email" autocomplete="username" required></label>
      <label>Wachtwoord <input name="password" type="password" autocomplete="current-password" required></label>
      <button class="button" type="submit" ${busy || phase==='loading'?'disabled':''}>Aanmelden</button>
    </form><p id="photo-status" role="status">${e(message)}</p></section>`;

  const visible = items.filter(item => !photoFilter || item.day === photoFilter);
  return `<section class="panel">
    <div class="photo-toolbar">
      <button type="button" class="button" data-photo-action="upload" ${busy?'disabled':''}>+ Foto toevoegen</button>
      <div class="inline-links">
        <button type="button" class="button secondary" data-photo-action="refresh" ${busy?'disabled':''}>Vernieuwen</button>
        <button type="button" class="button secondary" data-photo-action="logout" ${busy?'disabled':''}>Afmelden</button>
      </div>
    </div>
    <form id="photo-upload" hidden>
      <label>Reisdag <select name="day">${D.days.map((_, index) => `<option value="${index+1}" ${photoFilter===index+1?'selected':''}>Dag ${index+1}</option>`).join('')}</select></label>
      <label>Foto <input name="image" type="file" accept="image/jpeg,image/png,image/webp" required></label>
      <p class="small muted">De foto wordt meteen zichtbaar voor de reisgroep. Deel herkenbare personen alleen met hun toestemming.</p>
      <button type="submit" class="button">Uploaden</button>
    </form>
    <p id="photo-status" role="status">${e(message)}</p>
    ${visible.length ? `<div class="photo-wall">${visible.map((item, index) => `<figure>
      <img src="${e(item.url)}" alt="Reisfoto van dag ${item.day}" loading="lazy" referrerpolicy="no-referrer">
      <figcaption>Dag ${item.day}</figcaption>
      ${member.role==='teacher'? `<button type="button" class="button secondary photo-delete" data-photo-action="delete" data-photo-path="${e(item.path)}" aria-label="Verwijder foto ${index+1} van dag ${item.day}" ${busy?'disabled':''}>Verwijderen</button>`:''}
    </figure>`).join('')}</div>`: phase==='ready' && !busy ? '<p class="muted">Nog geen gedeelde foto’s voor deze selectie.</p>' : ''}
    </section>`;
}

function renderSharedPhotos() {
  if (location.hash === '#fotos') render();
}

async function fetchPhotoEntries() {
  const folders = await Promise.all(D.days.map(async (_, index) => {
    const day = index + 1;
    const photos = [];
    const pageSize = 100;
    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await photoBucket.list(String(day), {
        limit: pageSize, offset, sortBy: { column: 'name', order: 'asc' }
      });
      if (error) throw error;
      for (const item of data) {
        if (item.id && /^[0-9a-f-]{36}\.jpg$/.test(item.name)) {
          photos.push({ day, path: `${day}/${item.name}`, created: item.created_at });
        }
      }
      if (data.length < pageSize) break;
    }
    return photos;
  }));
  const entries = folders.flat().sort((a,b) => (b.created || '').localeCompare(a.created || ''));
  for (let offset = 0; offset < entries.length; offset += 100) {
    const batch = entries.slice(offset, offset + 100);
    const { data, error } = await photoBucket.createSignedUrls(batch.map(entry => entry.path), 300);
    if (error) throw error;
    const urls = new Map(data.map(entry => [entry.path, entry.signedUrl]));
    batch.forEach(entry => { entry.url = urls.get(entry.path); });
  }
  photoState.items = entries.filter(entry => entry.url);
}

async function syncPhotoMember(session) {
  photoState.member = null;
  photoState.items = [];
  if (!session) return;
  const { data, error } = await photoClient.from('expedition_photo_members').select('role')
    .eq('user_id', session.user.id).maybeSingle();
  if (error) throw error;
  if (!data) {
    await photoClient.auth.signOut({ scope: 'local' });
    photoState.message = 'Dit account heeft geen toegang tot het fotoalbum.';
    return;
  }
  photoState.member = data;
  await fetchPhotoEntries();
}

async function runPhotoAction(action, failure) {
  if (photoState.busy) return;
  photoState.busy = true;
  photoState.message = '';
  renderSharedPhotos();
  try { await action(); }
  catch { photoState.message = failure; }
  finally {
    photoState.busy = false;
    photoState.phase = 'ready';
    renderSharedPhotos();
  }
}

function loadSharedPhotos() {
  if (!D.photos.shared?.url || photoClient) return;
  photoClient = window.supabase.createClient(D.photos.shared.url, D.photos.shared.key, {
    auth: { storage: sessionStorage, persistSession: true, detectSessionInUrl: false }
  });
  photoBucket = photoClient.storage.from('expedition-photos');
  photoClient.auth.onAuthStateChange(event => {
    if (event !== 'SIGNED_OUT') return;
    photoState.member = null;
    photoState.items = [];
    if (!photoState.busy) renderSharedPhotos();
  });
  runPhotoAction(async () => {
    const { data, error } = await photoClient.auth.getSession();
    if (error) throw error;
    await syncPhotoMember(data.session);
  }, 'Het fotoalbum is tijdelijk onbereikbaar. Open deze pagina opnieuw om het nog eens te proberen.');
}

async function preparePhoto(file) {
  if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) {
    throw new Error('Ongeldig bestand');
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d', { alpha: false });
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    if (!blob || blob.size > 2 * 1024 * 1024) throw new Error('Foto is te groot');
    return blob;
  } finally { URL.revokeObjectURL(url); }
}

function handlePhotoSubmit(event) {
  const form = event.target;
  if (!photoClient || !['photo-sign-in','photo-upload'].includes(form.id)) return;
  event.preventDefault();
  const fields = new FormData(form);
  if (form.id === 'photo-sign-in') {
    runPhotoAction(async () => {
      const { data, error } = await photoClient.auth.signInWithPassword({
        email: String(fields.get('email')).trim(), password: String(fields.get('password'))
      });
      if (error) throw error;
      await syncPhotoMember(data.session);
    }, 'Aanmelden lukt niet. Controleer je gegevens en internetverbinding.');
  } else if (photoState.member) {
    const day = Number(fields.get('day'));
    if (!Number.isInteger(day) || day < 1 || day > D.days.length) return;
    runPhotoAction(async () => {
      let photo;
      try { photo = await preparePhoto(fields.get('image')); }
      catch {
        photoState.message = 'Kies een leesbaar JPEG-, PNG- of WebP-bestand van maximaal 20 MB.';
        return;
      }
      const { error } = await photoBucket.upload(`${day}/${crypto.randomUUID()}.jpg`, photo, {
        contentType: 'image/jpeg', cacheControl: '0', upsert: false
      });
      if (error) throw error;
      photoFilter = day;
      try { await fetchPhotoEntries(); }
      catch { photoState.message = 'Foto toegevoegd. Tik op Vernieuwen om hem te bekijken.'; return; }
      photoState.message = 'Foto toegevoegd.';
    }, 'Foto uploaden lukt niet. Controleer je internetverbinding en toegang.');
  }
}

function handlePhotoClick(event) {
  const button = event.target.closest('[data-photo-action]');
  if (!button || !photoState.member || photoState.busy) return;
  switch (button.dataset.photoAction) {
    case 'upload': {
      const form = document.querySelector('#photo-upload');
      form.hidden = !form.hidden;
      if (!form.hidden) form.elements.day.focus();
      break;
    }
    case 'refresh':
      runPhotoAction(fetchPhotoEntries, 'Foto’s ophalen lukt niet. Probeer het opnieuw.');
      break;
    case 'logout':
      runPhotoAction(async () => {
        const { error } = await photoClient.auth.signOut({ scope: 'local' });
        if (error) throw error;
        await syncPhotoMember(null);
      }, 'Afmelden lukt niet. Probeer het opnieuw.');
      break;
    case 'delete':
      if (photoState.member.role !== 'teacher' || !confirm('Deze foto verwijderen uit het groepsalbum?')) return;
      runPhotoAction(async () => {
        const path = button.dataset.photoPath;
        const { data, error } = await photoBucket.remove([path]);
        if (error || !data?.length) throw error || new Error('Foto niet verwijderd');
        photoState.items = photoState.items.filter(item => item.path !== path);
        photoState.message = 'Foto verwijderd.';
      }, 'Verwijderen lukt niet. Controleer je toegang of vernieuw het album.');
      break;
  }
}
