import { demoData } from '../demo-data.js'
import { defaultOptions, getOptionsFn } from './options.js'

const escapeHTML = (str)=>{
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const generatorTocHtmlFn = (outlines, opts)=>{
  const { depth=4, disableTocLinks=false, tocTextSizeShrink=1} = opts
  if (depth > 0) {
    outlines = outlines.filter((_o)=> _o.sectionLevel < depth + 1)
  }
  if (!outlines || outlines.length === 0) return ''
  let indent = 0;
  const list = outlines.map((outline)=>{
    //const level = entryHead[0] // 0 是headdepth
    const level = outline.sectionLevel // 3 是 sectiondepth
    const fontSize = `${Number((tocTextSizeShrink ** Math.max(0, level - 1)).toFixed(4))}em`;
    const title = outline.title;
    const pageNum = outline.page;
    const targetHref = disableTocLinks ? '' :  `href="${outline.link}"`;
    const disableTocLinksClass = disableTocLinks ? 'disable-toc-links': ''


      let i = 0;
      let ldiff = 0;
      let res = [];
      if (level > indent) {
        ldiff = level - indent;
        i = 0;
        while (i < ldiff) {
          i++;
          res.push('<ul>');
          indent++;
        }
      } else if (level < indent) {
        ldiff = indent - level;
        i = 0;
        while (i < ldiff) {
          i++;
          res.push('</ul>');
          indent--;
        }
      }
    res = res.concat([`<li><div class="jopp-toc-item-text ${disableTocLinksClass}" style="font-size: ${fontSize};"><a ${targetHref}>`, escapeHTML(title), `</a><span class="jopp-toc-item-page">${pageNum}</span></div>`]);
      return res.join('');
    return ``
  })
  return list.join('') + new Array(indent + 1).join('</ul>');
}

const getDefaultMargin = (val)=> val || 60

const disableALinkEventFn = ()=>{
  document.querySelector('.toc-container').addEventListener('click', function(event) {
    // 检查被点击的元素或其父级元素是否为 <a> 标签
    const link = event.target.closest('a');
    
    if (link) {
      // 阻止默认的页面跳转或锚点滚动行为
      event.preventDefault();
      // 阻止事件继续冒泡和触发其他监听器（彻底“不做任何事情”）
      event.stopImmediatePropagation();
    }
  }, true); 
}

disableALinkEventFn();

window.joppInit = async (opts=demoData) => {
  console.log(opts)
  const { documentInfo, pdfInfo, templateInfo={} } = opts;
  const { outlines, width, height, margin } = pdfInfo
  const tocOpts = Object.assign({}, defaultOptions, getOptionsFn(), templateInfo.options);


  const tocContainerEl = document.querySelector('.toc-container');
  tocContainerEl.style.setProperty('--fontFamily', tocOpts.fontFamily);
  tocContainerEl.style.setProperty('--color', tocOpts.color);
  tocContainerEl.style.setProperty('--borderColor', !!tocOpts.disableDottedLines?'transparent': 'currentColor');
  tocContainerEl.style.setProperty('--tocLevelIndentation', `${parseInt(tocOpts.tocLevelIndentation) || 1}em`);
  

  const tocHtml = generatorTocHtmlFn(outlines, tocOpts);
  const htmlStr = `
       <div class="jopp-toc-title">${escapeHTML(tocOpts.headerTitle)}</div>
       <div class="jopp-toc-content">
       ${tocHtml}
       </div>
  `
  tocContainerEl.innerHTML = htmlStr;
};

joppInit();


const url = new URL(document.location.href);
const joppPreview = url.searchParams.get('joppPreview')
if (joppPreview) {
// javascript-obfuscator:disable
  import('./preview/index.js')
// javascript-obfuscator:enable
}
