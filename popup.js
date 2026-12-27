const BASE = 'https://vmogi.com';
const UTM = '?utm_source=browser-extension&utm_medium=popup';

const ITEMS = [
  {
    name: 'AI Baby Generator',
    desc: 'Future baby portrait from two parent photos',
    path: '/ai-baby-generator',
    cat: ['popular', 'pets'],
    badge: '10 cr',
  },
  {
    name: 'AI Pet Dance',
    desc: '6-second dog or cat dance video with music',
    path: '/ai-pet-dance',
    cat: ['popular', 'video', 'pets'],
    badge: 'Video',
  },
  {
    name: 'AI Baby Dance',
    desc: 'Turn a baby photo into a 6-second dance clip',
    path: '/ai-baby-dance',
    cat: ['popular', 'video', 'pets'],
    badge: 'Video',
  },
  {
    name: 'Pet Rainbow Bridge',
    desc: 'Gentle memorial portrait for dogs and cats',
    path: '/pet-rainbow-bridge',
    cat: ['popular', 'pets'],
    badge: '10 cr',
  },
  {
    name: 'AI Pet & Owner Portrait',
    desc: 'Combine you and your pet into one portrait',
    path: '/ai-pet-and-owner-portrait',
    cat: ['pets'],
    badge: '10 cr',
  },
  {
    name: 'AI Photo Restoration',
    desc: 'Repair faded, scratched or blurry old photos',
    path: '/ai-photo-restoration',
    cat: ['popular', 'pets'],
    badge: '10 cr',
  },
  {
    name: 'AI Hairstyle Changer',
    desc: 'Preview 30 hairstyles on your own photo',
    path: '/ai-hairstyle-changer',
    cat: ['popular'],
    badge: '10 cr',
  },
  {
    name: 'AI Headshot Generator',
    desc: 'Clean studio portrait from a casual photo',
    path: '/ai-headshot-generator',
    cat: ['popular'],
    badge: '10 cr',
  },
  {
    name: 'AI Head Bop Video',
    desc: 'Rhythmic head-bop video with soundtrack',
    path: '/ai-head-bop',
    cat: ['video'],
    badge: 'Video',
  },
  {
    name: 'AI Zombie Video',
    desc: 'Movie-style zombie transformation clip',
    path: '/ai-zombie-filter',
    cat: ['video'],
    badge: 'Video',
  },
  {
    name: 'AI Walking Video',
    desc: 'Animate a standing photo into a walk clip',
    path: '/ai-walking-effect',
    cat: ['video'],
    badge: 'Video',
  },
  {
    name: 'Add Deceased Loved One',
    desc: 'Add a missing family member to a group photo',
    path: '/add-deceased-loved-one-to-photo',
    cat: ['pets'],
    badge: '10 cr',
  },
  {
    name: 'Before & After Maker',
    desc: 'Side-by-side or stacked collage (no upload)',
    path: '/before-after-photo-maker',
    cat: ['free'],
    badge: 'Free',
  },
  {
    name: 'Video Frame Extractor',
    desc: 'Grab full-res PNG/JPG covers from videos',
    path: '/video-frame-extractor',
    cat: ['free'],
    badge: 'Free',
  },
  {
    name: '9:16 Vertical Framer',
    desc: 'Fit wide photos into 9:16 without cropping',
    path: '/vertical-photo-framer',
    cat: ['free'],
    badge: 'Free',
  },
  {
    name: 'Photo Crop & Resize',
    desc: 'Shrink under 10 MB & convert JPG/WebP/PNG',
    path: '/photo-crop-resize-tool',
    cat: ['free'],
    badge: 'Free',
  },
  {
    name: 'Baby Height Predictor',
    desc: 'Adult height estimate from parents’ heights',
    path: '/baby-height-predictor',
    cat: ['free'],
    badge: 'Free',
  },
  {
    name: 'Baby Name Generator',
    desc: '300+ names ranked by flow with your surname',
    path: '/baby-name-generator',
    cat: ['free'],
    badge: 'Free',
  },
];

let activeCat = 'popular';
const listEl = document.getElementById('list');
const searchEl = document.getElementById('q');
const tabs = [...document.querySelectorAll('.tab')];

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const matched = ITEMS.filter((item) => {
    if (q) {
      return (
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
      );
    }
    return item.cat.includes(activeCat);
  });

  listEl.replaceChildren();
  for (const item of matched) {
    const li = document.createElement('li');
    li.className = 'item';

    const a = document.createElement('a');
    a.href = `${BASE}${item.path}${UTM}`;
    a.target = '_blank';
    a.rel = 'noreferrer';

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'item-title';
    title.textContent = item.name;
    const desc = document.createElement('div');
    desc.className = 'item-desc';
    desc.textContent = item.desc;
    info.append(title, desc);

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.badge;

    a.append(info, badge);
    li.append(a);
    listEl.append(li);
  }
}

for (const btn of tabs) {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    for (const t of tabs) t.classList.toggle('active', t === btn);
    searchEl.value = '';
    render();
  });
}

searchEl.addEventListener('input', render);
render();
