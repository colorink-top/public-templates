import { demoData } from "../../demo-data.js";
import { defaultWatermarkOptions, getOptionsFn } from './options.js'

_.templateSettings = {
  escape: /\{\{(.+?)\}\}/g,
  // 禁用默认的 interpolate 匹配，防止冲突（用了一个永不匹配的正则）
};

window.joppInit = async (opts = demoData) => {
  console.log(opts)
  const { pdfInfo, documentInfo, templateInfo={} } = opts
  const { pages, width, height, margin } = pdfInfo

  const tocPages = pages.filter((page)=> page.type === 'toc')
  const contentPages = pages.filter((page)=> page.type === 'content')
  const totalTocPage = tocPages.length;
  const totalContentPage = contentPages.length;

  const rootEl = document.documentElement;
  rootEl.style.setProperty('--marginTop', margin.top + 'px')
  rootEl.style.setProperty('--marginRight', margin.right + 'px')
  rootEl.style.setProperty('--marginBottom', margin.bottom + 'px')
  rootEl.style.setProperty('--marginLeft', margin.left + 'px')
  rootEl.style.setProperty('--width', width + 'px')
  rootEl.style.setProperty('--height', height + 'px')
  document.querySelectorAll('.pages-container').forEach((el)=> el.remove())

  const templateEl = document.querySelector('.template')
  templateEl.style.display = 'none'
  const pagesEl = document.createElement('div')
  pagesEl.classList.add('pages-container');
  const now = new Date();

  let contentPageNum = 0;
  let tocPageNum = 0;
  const watermarkOpts = Object.assign({}, defaultWatermarkOptions, getOptionsFn(), templateInfo.options)
  pages.forEach((page, _index)=>{
    const pageEl = templateEl.cloneNode(true);
    pageEl.style.removeProperty('display');
    pageEl.className = 'page-container'
    switch (page.type) {
      case "toc": {
        tocPageNum++
        pageEl.innerHTML = '';
        pageEl.classList.add('toc-page-container');
        pagesEl.append(pageEl);
        break
      }
      case "content": {
        contentPageNum++
        pageEl.classList.add('content-page-container');
        const varMap = {
          headerLeft: '.header .left',
          headerCenter: '.header .center',
          headerRight: '.header .right',
          footerLeft: '.footer .left',
          footerCenter: '.footer .center',
          footerRight: '.footer .right',
        }
        Object.keys(varMap).forEach((_key)=>{
          const targetSelector = varMap[_key];
          const targetEl = pageEl.querySelector(targetSelector);
          const targetTemplate = _.template(watermarkOpts[_key] || '');

          const targetCtx = {
            ...documentInfo,
            ...page,
            sitePage: contentPageNum,
            sitePages: totalContentPage,
            date: now.toLocaleDateString(),
            isoDate: now.toLocaleDateString('sv-SE'),
            datetime: now.toLocaleString(),
            isoDatetime: now.toISOString()
          }
          const targetStr = targetTemplate(targetCtx);
          targetEl.innerHTML = targetStr
        })
        const dateEl = pageEl.querySelector('.footer .date');
        dateEl.innerText = now.toString();
        const createdWithEl = pageEl.querySelector('.created-with')
        createdWithEl.style.visibility = !!watermarkOpts.hideSaveDate ? 'hidden': 'visible';
        const headerEl = pageEl.querySelector('.header')
        headerEl.style.visibility = !!watermarkOpts.hideHeader ? 'hidden': 'visible';
        const footerEl = pageEl.querySelector('.footer')
        footerEl.style.visibility = !!watermarkOpts.hideFooter ? 'hidden': 'visible';
        pagesEl.append(pageEl);
        const letterWatermarkEl = pageEl.querySelector('.letter-watermark')
        letterWatermarkEl.innerText = watermarkOpts.letter;
        letterWatermarkEl.style.setProperty('--watermarkFontFamily', watermarkOpts.fontFamily)
        letterWatermarkEl.style.setProperty('--watermarkFontSize', watermarkOpts.fontSize + 'px')
        letterWatermarkEl.style.setProperty('--watermarkLetterSpacing', watermarkOpts.letterSpacing + 'px')
        letterWatermarkEl.style.setProperty('--watermarkOpacity', watermarkOpts.opacity)
        letterWatermarkEl.style.setProperty('--watermarkColor', watermarkOpts.color)
        letterWatermarkEl.style.setProperty('--watermarkAngle', watermarkOpts.angle + 'deg')
        letterWatermarkEl.style.setProperty('--watermarkX', watermarkOpts.x + '%')
        letterWatermarkEl.style.setProperty('--watermarkY', watermarkOpts.y + '%')
        break
      }
      default:{
        pageEl.classList.add('other-page-container');
        pageEl.innerHTML = '';
        pagesEl.append(pageEl);
        break
      }
    }
  })
  document.body.append(pagesEl)
};



const url = new URL(document.location.href);
const joppPreview = url.searchParams.get('joppPreview')
if (joppPreview) {
// javascript-obfuscator:disable
  import('./preview/index.js')
// javascript-obfuscator:enable
}
