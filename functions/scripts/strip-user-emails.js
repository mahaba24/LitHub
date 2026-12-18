/**
 * One-off cleanup: removes the legacy `email` field from every users/{uid}
 * doc. Emails stay in Firebase Auth, which is the only place they belong.
 *
 * Uses the Admin SDK (bypasses rules). Run from the functions/ directory:
 *
 *   # dry run (default) — just lists what would change
 *   GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json \
 *     node scripts/strip-user-emails.js --project <project-id>
 *
 *   # actually write
 *   ... node scripts/strip-user-emails.js --project <project-id> --apply
 *
 * Against the emulator: set FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 instead of
 * credentials. Safe to re-run; docs without an email are skipped.
 */
const { initializeApp } = require('firebase-admin/app');
const { FieldValue, getFirestore } = require('firebase-admin/firestore');

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const projectIdx = args.indexOf('--project');
const projectId = projectIdx >= 0 ? args[projectIdx + 1] : process.env.GCLOUD_PROJECT;
if (!projectId) {
  console.error('Pass --project <project-id>');
  process.exit(1);
}

initializeApp({ projectId });
const db = getFirestore();

async function main() {
  const writer = db.bulkWriter();
  let scanned = 0;
  let found = 0;
  let last = null;
  // Page through by document id so large collections don't load at once.
  for (;;) {
    let q = db.collection('users').orderBy('__name__').limit(500);
    if (last) q = q.startAfter(last);
    const page = await q.get();
    if (page.empty) break;
    for (const d of page.docs) {
      scanned++;
      if (d.get('email') !== undefined) {
        found++;
        console.log(`${apply ? 'stripping' : 'would strip'} users/${d.id}`);
        if (apply) writer.update(d.ref, { email: FieldValue.delete() });
      }
    }
    last = page.docs[page.docs.length - 1];
  }
  await writer.close();
  console.log(`${scanned} users scanned, ${found} with email ${apply ? 'cleaned' : '(dry run, pass --apply)'}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
