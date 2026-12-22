import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

// Real destination photographs. Wikimedia supplies the original source and licence.
const destinations = {
  chopta: 'Tungnath', udaipur: 'Lake_Pichola', triund: 'Triund',
  jaisalmer: 'Jaisalmer_Fort', manali: 'Manali,_Himachal_Pradesh',
  jibhi: 'Great_Himalayan_National_Park', kasol: 'Kasol', kashmir: 'Dal_Lake',
  kedarnath: 'Kedarnath_Temple', badrinath: 'Badrinath_Temple',
  gangotri: 'Gangotri', spiti: 'Chandra_Taal', flowers: 'Valley_of_Flowers_National_Park',
  goa: 'Palolem_Beach', bhutan: 'Paro_Taktsang', vietnam: 'Hạ_Long_Bay',
  thailand: 'Wat_Arun', bali: 'Nusa_Penida', islands: 'Ko_Pha-ngan',
  bir: 'Bir,_Himachal_Pradesh', winterSpiti: 'Spiti_Valley', auli: 'Auli,_India',
  dubai: 'Burj_Khalifa', maldives: 'Meeru_Island', jaipur: 'Hawa_Mahal',
  andaman: 'Radhanagar_Beach',
};
const headers = { 'User-Agent': 'SafarJunctionWebsite/1.0 (travel destination photography)' };
const getJson = async (url) => {
  await delay(4000);
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
};
await mkdir('public/images/packages', { recursive: true });
const photos = JSON.parse(await readFile('src/data/packagePhotos.json', 'utf8').catch(() => '{}'));
const queue = Object.entries(destinations).filter(([key]) => !photos[key]);
await Promise.all(Array.from({ length: 1 }, async () => {
  while (queue.length) {
    const [key, title] = queue.shift();
    try {
      const summary = await getJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
      if (!summary.originalimage) throw new Error(`No photograph for ${title}`);
      const original = summary.originalimage.source.split('?')[0];
      const parts = new URL(original).pathname.split('/');
      const filename = decodeURIComponent(parts.at(parts.includes('thumb') ? -2 : -1));
      const query = new URLSearchParams({ action: 'query', format: 'json', prop: 'imageinfo', iiprop: 'extmetadata|url', iiurlwidth: '1280', titles: `File:${filename}` });
      const info = await getJson(`https://commons.wikimedia.org/w/api.php?${query}`);
      const file = Object.values(info.query.pages)[0].imageinfo?.[0];
      if (!file) throw new Error(`No image information for ${filename}`);
      const metadata = file.extmetadata;
      const clean = (value = '') => value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      const response = await fetch(file.thumburl || original, { headers, signal: AbortSignal.timeout(30000) });
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`Image request failed: ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      const extension = response.headers.get('content-type').includes('png') ? 'png' : response.headers.get('content-type').includes('webp') ? 'webp' : 'jpg';
      const image = `/images/packages/${key}.${extension}`;
      await writeFile(`public${image}`, bytes);
      photos[key] = {
        image, alt: `${summary.title} — destination photograph`,
        credit: clean(metadata.Artist?.value), license: clean(metadata.LicenseShortName?.value),
        licenseUrl: metadata.LicenseUrl?.value || '', source: file.descriptionurl,
      };
      console.log(`${key}: saved ${Math.round(bytes.length / 1024)} KB (${photos[key].license})`);
      await writeFile('src/data/packagePhotos.json', JSON.stringify(photos, null, 2) + '\n');
    } catch (error) {
      console.error(`${key}: ${error.message}`);
    }
  }
}));
await writeFile('src/data/packagePhotos.json', JSON.stringify(photos, null, 2) + '\n');
console.log(`Saved ${Object.keys(photos).length}/${Object.keys(destinations).length} destination photos.`);
