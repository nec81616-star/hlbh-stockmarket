/* 六家公司圖片：可在下方填入自訂檔名或相對路徑。空白則自動嘗試常見檔名。 */
const STOCK_IMAGE_FILES = ['', '', '', '', '', ''];
const stockImageCache = new Map();
function loadStockImage(img, id, name) {
  const n=id+1;
  const stems=[`stock-${n}`,`stock${n}`,`stock_${n}`,name];
  const candidates=[STOCK_IMAGE_FILES[id],stockImageCache.get(id),...['assets/stocks/','stocks/'].flatMap(folder=>stems.flatMap(stem=>['png','PNG','jpg','JPG','jpeg','webp'].map(ext=>folder+stem+'.'+ext)))].filter(Boolean);
  const paths=[...new Set(candidates)]; let i=0;
  img.hidden=false;img.dataset.imageStatus='loading';
  const next=()=>{
    if(i>=paths.length){img.hidden=true;img.dataset.imageStatus='missing'; const parent=img.parentElement;if(parent){let msg=parent.querySelector('.stock-image-error');if(!msg){msg=document.createElement('small');msg.className='stock-image-error';parent.append(msg);}msg.textContent='圖片未找到：stock-'+n+'.png';}return;}
    img.src=new URL(paths[i++],document.baseURI).href;
  };
  img.onload=()=>{stockImageCache.set(id,paths[i-1]);img.dataset.imageStatus='loaded';img.parentElement?.querySelector('.stock-image-error')?.remove();};img.onerror=next;next();
}
