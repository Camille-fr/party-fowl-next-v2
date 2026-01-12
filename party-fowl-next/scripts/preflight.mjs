import { join, resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const MIN_NODE_VERSION = '18.18.0';
const workspace = process.cwd();
const criticalAssetPaths = [
  'public/assets/legacy/header/fonts/adrenaline-regular.otf',
  'public/assets/legacy/header/fonts/ashwood-condensed-regular.ttf',
  'public/assets/legacy/header/fonts/ashwood-extra-bold-regular.ttf',
  'public/assets/legacy/header/fonts/bartender-bold-sans-letterpress.ttf',
  'public/assets/legacy/header/fonts/newslab-regular.otf',
  'public/assets/legacy/footer/fonts/buttergone-regular.otf',
  'public/assets/legacy/slide-01/herov2.mp4',
  'public/assets/legacy/slide-01/background.png',
  'public/assets/legacy/slide-01/chill.png',
  'public/assets/legacy/slide-02/pattepoulet.png',
  'public/assets/legacy/slide-02/insta1.mov',
  'public/assets/legacy/slide-02/insta1.png',
  'public/assets/legacy/slide-02/insta2.mov',
  'public/assets/legacy/slide-02/insta2.png',
  'public/assets/legacy/slide-02/insta3.mov',
  'public/assets/legacy/slide-02/insta3.png',
  'public/assets/legacy/slide-02/insta4.mov',
  'public/assets/legacy/slide-02/insta4.png',
  'public/assets/legacy/slide-02/x.png',
  'public/assets/legacy/slide-05/reel-late-night-beats.png',
  'public/assets/legacy/slide-05/reel-chef-rolls.png',
  'public/assets/legacy/slide-05/reel-saucy-moments.png',
  'public/assets/legacy/slide-05/reel-community-vibes.png',
  'public/assets/legacy/slide-06/rewards_bg_bloc.svg',
  'public/assets/legacy/slide-06/chichenrotation.mp4',
  'public/assets/legacy/slide-06/Earn 10 points for every $1 spent.png',
  'public/assets/legacy/slide-06/Get 100 bonus points just for signing up.png',
  'public/assets/legacy/slide-06/Points never expire (rewards are valid for 30 days).png',
  'public/assets/legacy/slide-06/Redeem rewards for food, drinks, and merch.png',
  'public/assets/legacy/slide-06/Unlock member-only deals and special surprises.png',
  'public/assets/legacy/slide-08/logo.png',
  'public/assets/legacy/slide-08/x.png',
  'public/assets/legacy/slide-08/home-06-cta-bg.png',
  'public/assets/legacy/footer/img/home-06-cta-bg.png',
  'public/assets/legacy/footer/img/logo.png',
  'public/assets/legacy/footer/img/x.png',
  'public/assets/icons/instagram.svg',
  'public/assets/icons/facebook.svg',
  'public/assets/icons/x.svg',
  'public/assets/home/slide-03/official_Food_images/brunch/nacho-ordinary-breakfast-nachos.jpg',
  'public/assets/home/slide-03/official_Food_images/for-the-table/chips-queso.jpg',
  'public/assets/home/slide-03/official_Food_images/soups-salads/hot-chick-caesar-salad.jpg',
  'public/assets/home/slide-03/official_Food_images/nashville-hot-chicken/half-bird-fried.jpg',
  'public/assets/home/slide-03/official_Food_images/handhelds/cowboy-burger.jpg',
  'public/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg',
  'public/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg',
  'public/assets/home/slide-04/backgroundslide4.png',
  'public/assets/home/slide-05/pre-party-dine-in.png',
  'public/assets/home/slide-05/pre-party-to-go.png',
  'public/assets/home/slide-05/happy-hour.png',
  'public/assets/home/slide-05/cheap-chick-monday.png',
  'public/assets/home/slide-05/local-love-college-night.png',
  'public/assets/home/slide-05/give-back-community-feed.png',
  'public/assets/home/slide-06/home-06-cta-bg.png',
  'public/assets/home/slide-06/home_06_title.mp4',
  'public/assets/home/slide-06/background.png',
  'public/assets/home/slide-06/location.png',
  'public/assets/home/slide-06/order.png',
  'public/assets/home/slide-08/chill.png',
  'public/assets/home/slide-08/chichenrotation.mp4',
];

function compareVersions(a, b) {
  const toParts = (value) => value.split('-')[0].split('.').map((segment) => Number.parseInt(segment, 10) || 0);
  const aParts = toParts(a);
  const bParts = toParts(b);
  const length = Math.max(aParts.length, bParts.length);

  for (let i = 0; i < length; i += 1) {
    const aValue = aParts[i] ?? 0;
    const bValue = bParts[i] ?? 0;
    if (aValue > bValue) return 1;
    if (aValue < bValue) return -1;
  }

  return 0;
}

function fail(message) {
  console.error('\nPreflight failed:', message);
  process.exit(1);
}

function ensureNodeVersion() {
  const current = process.versions.node;
  if (compareVersions(current, MIN_NODE_VERSION) < 0) {
    fail(
      `Node ${MIN_NODE_VERSION} or newer is required (found ${current}). Install a matching release with your version manager, then rerun pnpm install.`,
    );
  }

  console.log(`Node ${current} meets the minimum ${MIN_NODE_VERSION} requirement.`);
}

function ensurePnpmAvailable() {
  const check = spawnSync('pnpm', ['--version'], {
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 5000,
  });

  if (check.status !== 0) {
    fail(
      '`pnpm` was not found in PATH. Run `corepack enable` to get pnpm on your system and follow with `pnpm install` to bootstrap the workspace.',
    );
  }

  const version = check.stdout?.toString().trim() || 'unknown';
  console.log(`pnpm ${version} is available in PATH.`);
}

function ensureNextBinary() {
  const binCandidates = [
    join(workspace, 'node_modules', '.bin', 'next'),
    join(workspace, 'node_modules', '.bin', 'next.cmd'),
    join(workspace, 'node_modules', 'next', 'package.json'),
  ];

  const found = binCandidates.some((candidate) => existsSync(candidate));

  if (!found) {
    fail(
      'Next.js was not installed in node_modules. Run `pnpm install` inside party-fowl-next before running the dev server.',
    );
  }

  console.log('Next binary is present in node_modules.');
}

function checkCriticalAssets() {
  const missing = [];
  for (const asset of criticalAssetPaths) {
    const resolvedPath = resolve(workspace, asset);
    if (!existsSync(resolvedPath)) {
      missing.push(asset);
    }
  }

  if (!missing.length) {
    console.log('Critical asset check passed.');
    return;
  }

  console.warn('Critical asset check (development only) detected missing files:');
  for (const asset of missing) {
    console.warn(`  • ${asset}`);
  }
}

ensureNodeVersion();
ensurePnpmAvailable();
ensureNextBinary();

const shouldRunAssetCheck = (process.env.NODE_ENV ?? 'development') !== 'production';
if (shouldRunAssetCheck) {
  checkCriticalAssets();
}

console.log('Preflight checks passed.');
