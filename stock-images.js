/* 六家公司圖片：預設讀取專案根目錄的 stocks/stock-1.png ～ stock-6.png。若你要改檔名，可直接修改下方陣列。 */
const STOCK_IMAGE_FILES = [
  'stocks/stock-1.png',
  'stocks/stock-2.png',
  'stocks/stock-3.png',
  'stocks/stock-4.png',
  'stocks/stock-5.png',
  'stocks/stock-6.png'
];
const stockImageCache = new Map();
function loadStockImage(img, id, name) {
  const n = Number(id) + 1;
  const custom = STOCK_IMAGE_FILES[id] || STOCK_IMAGE_FILES[n-1] || '';
  const stems = [
    `stock-${n}`,
    `stock${n}`,
    `stock_${n}`,
    String(name || '').trim()
  ].filter(Boolean);
  const folderCandidates = ['stocks/', 'assets/stocks/'];
  const autoCandidates = folderCandidates.flatMap(folder => stems.flatMap(stem => [
    `${folder}${stem}.png`, `${folder}${stem}.PNG`, `${folder}${stem}.jpg`, `${folder}${stem}.JPG`,
    `${folder}${stem}.jpeg`, `${folder}${stem}.JPEG`, `${folder}${stem}.webp`, `${folder}${stem}.WEBP`
  ]));
  const paths = [...new Set([custom, stockImageCache.get(id), ...autoCandidates].filter(Boolean))];
  let i = 0;
  img.hidden = false;
  img.dataset.imageStatus = 'loading';
  const tryNext = () => {
    if (i >= paths.length) {
      img.hidden = true;
      img.dataset.imageStatus = 'missing';
      const parent = img.parentElement;
      if (parent) {
        let msg = parent.querySelector('.stock-image-error');
        if (!msg) {
          msg = document.createElement('small');
          msg.className = 'stock-image-error';
          parent.append(msg);
        }
        msg.textContent = `圖片未找到：stock-${n}.png`;
      }
      return;
    }
    img.src = new URL(paths[i++], document.baseURI).href + (paths[i-1].includes("?") ? "&" : "?") + "v=52";
  };
  img.onload = () => {
    stockImageCache.set(id, paths[i-1]);
    img.hidden = false;
    img.dataset.imageStatus = 'loaded';
    img.parentElement?.querySelector('.stock-image-error')?.remove();
  };
  img.onerror = tryNext;
  tryNext();
}
