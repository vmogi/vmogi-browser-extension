const BASE = 'https://vmogi.com';
const UTM = '?utm_source=browser-extension&utm_medium=context-menu';

const MENU_ITEMS = [
  { id: 'vmogi-baby', title: 'AI Baby Generator', path: '/ai-baby-generator' },
  { id: 'vmogi-pet-dance', title: 'AI Pet Dance Video', path: '/ai-pet-dance' },
  {
    id: 'vmogi-rainbow',
    title: 'Pet Rainbow Bridge Photo',
    path: '/pet-rainbow-bridge',
  },
  {
    id: 'vmogi-restore',
    title: 'AI Photo Restoration',
    path: '/ai-photo-restoration',
  },
  {
    id: 'vmogi-hairstyle',
    title: 'AI Hairstyle Changer',
    path: '/ai-hairstyle-changer',
  },
  { id: 'vmogi-showcases', title: 'Browse Real Showcases', path: '/showcases' },
  {
    id: 'vmogi-free',
    title: 'Free Local Photo & Video Tools',
    path: '/free-tools',
  },
  { id: 'vmogi-all', title: 'All 65 VMogi Effects', path: '/effects' },
];

const api = typeof browser !== 'undefined' ? browser : chrome;

api.runtime.onInstalled.addListener(() => {
  api.contextMenus.removeAll(() => {
    api.contextMenus.create({
      id: 'vmogi-root',
      title: 'Edit with VMogi',
      contexts: ['image', 'page'],
    });
    for (const item of MENU_ITEMS) {
      api.contextMenus.create({
        id: item.id,
        parentId: 'vmogi-root',
        title: item.title,
        contexts: ['image', 'page'],
      });
    }
  });
});

api.contextMenus.onClicked.addListener((info) => {
  const match = MENU_ITEMS.find((m) => m.id === info.menuItemId);
  if (!match) return;
  api.tabs.create({ url: `${BASE}${match.path}${UTM}` });
});
