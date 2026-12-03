// ── Release switch ────────────────────────────────────────────────────────────
// The one file to edit when a new pilot build ships or the store listing goes live.
// No rebuild needed: every page reads this at load.
//
//   playUrl set  → every download button points to Google Play and the pilot
//                  install steps disappear.
//   apkUrl set   → the pilot build is offered as a direct Android download.
//   both empty   → the site offers the pilot build on request, through Contact.
//
// The pilot .apk is 161 MB, over the 100 MB a repository file may be, so it is
// published as a release download on the site's GitHub repository.
window.AFYATEL_RELEASE = {
  playUrl: 'https://play.google.com/store/apps/details?id=com.afyatel.app',   // live since 3 December 2026
  apkUrl: '',           // pilot build retired; the 1.5.0 release asset stays on GitHub for reference
  version: '1.6.0',
  build: 29,
  updated: '3 December 2026',
  size: '',
  sha256: ''
};
