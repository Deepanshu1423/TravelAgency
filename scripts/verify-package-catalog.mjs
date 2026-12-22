import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { packagesData } = await server.ssrLoadModule('/src/data/packagesData.js');
  const { default: PackageDetails } = await server.ssrLoadModule('/src/pages/PackageDetails.jsx');
  const { default: Packages } = await server.ssrLoadModule('/src/pages/Packages.jsx');
  const { default: ThemeContext } = await server.ssrLoadModule('/src/context/themeContext.js');
  const catalog = JSON.parse(await readFile('src/data/packageCatalog.json', 'utf8'));
  const source = [...catalog.packages, ...catalog.festivePackages];
  assert.equal(source.length, 35);
  assert.equal(packagesData.length, 39);
  assert.equal(new Set(packagesData.map((item) => item.slug)).size, packagesData.length);
  assert.equal(new Set(packagesData.map((item) => item.id)).size, packagesData.length);
  assert.equal(packagesData.filter((item) => item.collections?.includes('festive')).length, 13);
  for (const supplied of source) {
    const item = packagesData.find((entry) => entry.slug === supplied.slug);
    assert.ok(item, `Missing imported package: ${supplied.slug}`);
    assert.equal(item.itinerary.length, supplied.itinerary.length);
    if (typeof supplied.price === 'number') assert.equal(item.priceValue, supplied.price);
  }
  const render = (path, element) => renderToStaticMarkup(
    React.createElement(ThemeContext.Provider, { value: { theme: 'dark' } },
      React.createElement(MemoryRouter, { initialEntries: [path] },
        React.createElement(Routes, null,
          React.createElement(Route, { path: '/packages', element: React.createElement(Packages) }),
          React.createElement(Route, { path: '/packages/:id', element: React.createElement(element) }),
        ),
      ),
    ),
  );
  assert.ok(render('/packages', Packages).includes('Christmas &amp; New Year'));
  for (const item of packagesData) {
    for (const field of ['title', 'location', 'category', 'type', 'duration', 'description', 'overview', 'image']) {
      assert.ok(item[field], `${item.slug}: missing ${field}`);
    }
    assert.ok(item.image.startsWith('/images/packages/'), `${item.slug}: image must be bundled locally`);
    assert.ok((await stat(`public${item.image}`)).size > 10000, `${item.slug}: photo missing or empty`);
    assert.ok(item.photoCredit?.source && item.photoCredit?.license, `${item.slug}: missing photo attribution`);
    assert.ok(item.itinerary.every((day) => day.day && day.title && day.details), `${item.slug}: incomplete itinerary`);
    const html = render(`/packages/${item.slug}`, PackageDetails);
    assert.ok(html.includes('Day-wise Itinerary'), `${item.slug}: details page did not render`);
    assert.ok(!html.includes('ExploreYatri'), `${item.slug}: old branding remains`);
    for (const alias of item.legacySlugs || []) assert.ok(!render(`/packages/${alias}`, PackageDetails).includes('Package Not Found'));
  }
  const himachal = packagesData.find((item) => item.slug === 'himachal-manali-kasol-jibhi-tirthan');
  assert.equal(himachal.priceValue, 17999, 'Festive price must not advertise the cheaper standard edition');
  const kashmir = packagesData.find((item) => item.slug === 'kashmir-winter-backpacking');
  assert.ok(kashmir.priceNote.includes('Standard tariff'));
  assert.ok(packagesData.filter((item) => item.priceValue === null).every((item) => item.price === 'On request'));
  console.log(`Verified ${source.length} imported packages, ${packagesData.length} detail pages, legacy URLs, pricing, itineraries and local photo assets.`);
} finally {
  await server.close();
}
