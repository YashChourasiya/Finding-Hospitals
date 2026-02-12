import { test, expect } from '@playwright/test';
import { HospitalsListingPage } from '../pages/HospitalsListingPage';
import { HospitalProfilePage } from '../pages/HospitalProfilePage';

const STRICT = process.env.STRICT === 'true';

test('@hospitals Bangalore: Open 24/7 + Parking + rating>3.5 (display names)', async ({ page }, testInfo) => {
  const listing = new HospitalsListingPage(page);
  await listing.gotoBangalore();

  const profileLinks = await listing.collectHospitalProfileLinks(60);
  expect(profileLinks.length).toBeGreaterThan(0);

  const qualified: string[] = [];
  const debugRows: string[] = [];

  for (const url of profileLinks) {
    const profile = new HospitalProfilePage(page);
    await profile.open(url);

    const name = await profile.getName();
    const open24 = await profile.isOpen24x7();
    const parking = await profile.hasParking();
    const rating = await profile.getRating();

    debugRows.push(`${name || '(unknown)'} | open24=${open24} | parking=${parking} | rating=${rating} | ${url}`);

    if (name && open24 && parking && rating > 3.5) {
      qualified.push(name);
    }
  }

  console.log('-----------------------------------------------');
  console.log('Hospitals (Bangalore) - Open 24/7 + Parking + rating > 3.5');
  qualified.forEach((h, idx) => console.log(`${idx + 1}. ${h}`));
  console.log('-----------------------------------------------');

  await testInfo.attach('debug-checks.txt', {
    body: debugRows.join('\n'),
    contentType: 'text/plain'
  });

  await testInfo.attach('hospitals.json', {
    body: JSON.stringify({ count: qualified.length, hospitals: qualified }, null, 2),
    contentType: 'application/json'
  });

  console.table(qualified.map((h, i) => ({ '#': i + 1, name: h })));
  console.log('See detailed booleans in attachment: debug-checks.txt');

  if (STRICT) {
    expect(qualified.length).toBeGreaterThan(0);
  }
});