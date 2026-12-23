// Where every sticker goes. Images are in public/christmas/<name>.webp.
//   on   : CSS selector of the element it is stuck to
//   d    : desktop [width px, position]      m : phones [width px, position], leave out to hide
//   rot  : tilt in degrees                   move : 'sway' (hangs) | 'bob' (floats) | none
//   wide : hidden on small laptops (1024-1279px), where there is no free space for it
//   show : 'start' = only at the top of the hero, 'end' = only after the hero has scrolled
const HERO = '#top > .sticky > div'
const row = (n) => `#work article:nth-of-type(${n})`

export const STICKERS = [
  // hero, opening view
  { on: HERO, img: 'merry-christmas', d: [270, { left: '3%', top: '43%' }], m: [128, { left: '3%', top: '16.5%' }], rot: -7, show: 'start' },
  { on: HERO, img: 'big-tree', d: [255, { right: '3%', bottom: '9%' }], rot: 0, show: 'start' },
  { on: HERO, img: 'penguin-gift', d: [118, { right: '21%', bottom: '8%' }], m: [66, { left: '4%', top: '45%' }], rot: -5, show: 'start', move: 'bob' },
  // hero, second view
  { on: HERO, img: 'wreath', d: [92, { right: '2%', top: '3%' }], rot: 6, show: 'end' },
  { on: HERO, img: 'snowman', d: [130, { right: '3%', bottom: '5%' }], m: [84, { right: '4%', top: '9%' }], rot: 4, show: 'end', move: 'bob', wide: true },

  { on: '#about', img: 'eleven-eleven', d: [140, { right: '6%', bottom: '34px' }], m: [84, { right: '20px', bottom: '14px' }], rot: 7 },

  { on: '#work', img: 'ho-ho-ho', d: [128, { right: '21%', top: '44px' }], rot: 6 },
  { on: row(1), img: 'santa-peek', d: [210, { right: '7%', bottom: 'calc(100% - 2px)' }], m: [104, { right: '22px', bottom: 'calc(100% - 1px)' }], rot: 0 },
  { on: row(2), img: 'gingerbread', d: [104, { right: '-26px', top: '-42px' }], m: [62, { right: '14px', top: '-26px' }], rot: 12 },
  { on: row(3), img: 'candy-cane', d: [88, { left: '-34px', top: '-62px' }], m: [48, { left: '6px', top: '-30px' }], rot: -14 },
  { on: row(4), img: 'stocking', d: [96, { right: '-24px', top: '-40px' }], m: [54, { right: '14px', top: '-28px' }], rot: 10 },
  { on: row(5), img: 'cookie-tree', d: [92, { left: '-26px', top: '-44px' }], m: [54, { left: '6px', top: '-30px' }], rot: -10 },

  { on: '#chatbots > div:last-child', img: 'reindeer-peek', d: [170, { right: '9%', bottom: 'calc(100% - 2px)' }], m: [50, { right: '18px', bottom: 'calc(100% - 1px)' }], rot: 0 },
  { on: '#explorations', img: 'penguin-wave', d: [112, { right: '2.5%', top: '66px' }], m: [70, { right: '20px', top: '0px' }], rot: 5, move: 'bob' },
  { on: '#process', img: 'snow-globe', d: [140, { right: '6%', top: '62px' }], m: [70, { right: '20px', top: '14px' }], rot: 5 },
  { on: '#archive > .wrap', img: 'cabin', d: [180, { right: '2%', top: '-8px' }], m: [100, { right: '20px', top: '-62px' }], rot: 0 },
  { on: '#all-projects', img: 'gift', d: [128, { right: '13%', top: '86px' }], m: [50, { right: '18px', top: '6px' }], rot: -6 },
  { on: '#all-projects', img: 'gift-green', d: [104, { right: '5%', top: '118px' }], rot: 8 },
  { on: '#principles', img: 'poinsettia', d: [150, { right: '5%', top: '62px' }], m: [72, { right: '20px', top: '8px' }], rot: 8 },
  { on: '#what-i-do', img: 'deer', d: [150, { right: '32%', bottom: '7%' }], rot: 3 },
  { on: '#skills', img: 'cocoa', d: [148, { right: '6%', top: '66px' }], m: [70, { right: '20px', top: '14px' }], rot: 5, move: 'bob' },
  { on: '#experience', img: 'gingerbread-house', d: [136, { right: '2.5%', top: '66px' }], m: [62, { right: '16px', top: '-8px' }], rot: 3 },
  { on: '#hire > div', img: 'bow', d: [128, { right: '-36px', top: '-76px' }], m: [80, { right: '4px', top: '-50px' }], rot: 14 },
  { on: '#contact > div', img: 'presents', d: [180, { right: '4%', top: '42%' }], rot: 0, wide: true },
  { on: '#contact .mt-14', img: 'santa-rock', d: [210, { left: '50%', bottom: 'calc(100% - 1px)', marginLeft: '-190px' }], m: [118, { right: '0', bottom: 'calc(100% - 1px)' }], rot: 0 },

  // project and journey pages
  { on: 'main.max-w-5xl', img: 'pine-bow', d: [96, { right: '40px', top: '84px' }], m: [62, { right: '20px', top: '78px' }], rot: 8 },
  { on: 'main.max-w-5xl article > .card', img: 'polar-bear', d: [92, { right: '36px', bottom: 'calc(100% - 12px)' }], m: [62, { right: '18px', bottom: 'calc(100% - 8px)' }], rot: 0 },

  // the hat on your name in the top bar
  { on: 'header a[aria-label="Home"]', img: 'hat', d: [24, { left: '-16px', top: '-13px' }], m: [22, { left: '-11px', top: '-12px' }], rot: -28 },
]
