import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppGeneralUrl,
  buildWhatsAppProductUrl,
  filterProducts,
  formatWhatsAppProductMessage,
  getNextLightboxIndex,
  resolveThemeMode,
  toggleThemeMode,
} from './boutiqueLogic';
import { PRODUCTS } from '../data/boutiqueData';

test('resolveThemeMode and toggleThemeMode handle stored and system defaults', () => {
  assert.equal(resolveThemeMode('dark', false), 'dark');
  assert.equal(resolveThemeMode('light', true), 'light');
  assert.equal(resolveThemeMode(null, false), 'light');
  assert.equal(resolveThemeMode(undefined, true), 'dark');
  assert.equal(toggleThemeMode('light'), 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
});

test('filterProducts filters by category and new-arrivals accurately', () => {
  const all = filterProducts(PRODUCTS, 'all');
  assert.equal(all.length, PRODUCTS.length);

  const jackets = filterProducts(PRODUCTS, 'jackets');
  assert.equal(jackets.length, 2);
  assert.ok(jackets.every((p) => p.category === 'jackets'));

  const newArrivals = filterProducts(PRODUCTS, 'new-arrivals');
  assert.ok(newArrivals.length >= 4);
  assert.ok(newArrivals.every((p) => p.isNewArrival));

  const trousers = filterProducts(PRODUCTS, 'trousers');
  assert.equal(trousers.length, 1);
});

test('buildWhatsAppProductUrl encodes selected product, size, color, and note', () => {
  const url = buildWhatsAppProductUrl(
    '213553590602',
    'Veste Zippée Bleu Marine',
    'fr',
    { size: 'L', color: 'Marine', note: 'Livraison Alger' }
  );
  assert.ok(url.startsWith('https://wa.me/213553590602?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Veste Zippée Bleu Marine/);
  assert.match(decoded, /Taille souhaitée : L/);
  assert.match(decoded, /Coloris souhaité : Marine/);
  assert.match(decoded, /Livraison Alger/);
});

test('formatWhatsAppProductMessage localizes cleanly for Arabic and English', () => {
  const arMsg = formatWhatsAppProductMessage('سترة كحلية', 'ar', { size: 'M' });
  assert.match(arMsg, /بورتوفينو إيطاليا/);
  assert.match(arMsg, /المقاس المطلوب: M/);

  const enMsg = formatWhatsAppProductMessage('Navy Jacket', 'en', { color: 'Navy' });
  assert.match(enMsg, /Preferred color: Navy/);
});

test('buildWhatsAppGeneralUrl points to verified boutique WhatsApp', () => {
  const url = buildWhatsAppGeneralUrl('213553590602', 'en');
  assert.ok(url.startsWith('https://wa.me/213553590602?text='));
});

test('getNextLightboxIndex wraps cleanly across bounds', () => {
  assert.equal(getNextLightboxIndex(0, 8, 'prev'), 7);
  assert.equal(getNextLightboxIndex(7, 8, 'next'), 0);
  assert.equal(getNextLightboxIndex(3, 8, 'next'), 4);
});
