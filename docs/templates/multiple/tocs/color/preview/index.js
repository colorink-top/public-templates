import GUI from '../../../../libs/lil-gui.min.js'
import { saveAs } from '../../../../libs/FileSaver.js'
import { initPreviewCssFn } from './css.js'
import { demoData } from "../../demo-data.js";
import { defaultOptions, saveOptionsFn, getOptionsFn } from '../options.js'
import { selectLocalFontFn } from './font.js'

const initOpts = demoData

const optionsParams = {}

function refreshJoppInitJSON(){
  Object.assign(initOpts.templateInfo, {
    name: optionsParams.name,
  }, {
    options: {
      headerTitle: optionsParams.headerTitle,
      fontFamily: optionsParams.fontFamily,
      color: optionsParams.color,
      depth: optionsParams.depth,
      tocTextSizeShrink: optionsParams.tocTextSizeShrink,
      tocLevelIndentation: optionsParams.tocLevelIndentation,
      disableDottedLines: optionsParams.disableDottedLines,
      disableTocLinks: optionsParams.disableTocLinks
    }
  })
  return initOpts
}

async function applyJoppInit() {
  refreshJoppInitJSON()
  saveOptionsFn(initOpts.templateInfo.options);
  await window.joppInit(initOpts);
}

function getJoppPreviewPath(url){
  url = url || new URL(document.location.href);
  const path = url.searchParams.get('joppPreview')
  if (!path) return; // 没有值，直接返回空
  const { origin, pathname} = url;
  if (/^http[s]?:\/\//i.test(path)) return path // 带有协议的路径，直接访问
  if (/^true$/i.test(path)) {
    //if (!pathname) return origin + '/template.json'; // 空路径
    //if (/\/$/.test(pathname)) return origin + pathname + 'template.json'; // 路径以 /结尾
    return origin + pathname.substring(0, pathname.lastIndexOf('/')) + '/template.json'
  } else {
    if (/^\//.test(path)) return origin + path; // 以 / 开头的路径，做为绝对路径
    return origin + pathname.substring(0, pathname.lastIndexOf('/')) + '/' + path;
  }
}

function initGUI(){
  const { templateInfo } = initOpts;
  const options = Object.assign({}, defaultOptions, getOptionsFn(), templateInfo.options)
  const gui = new GUI();
  Object.assign(optionsParams, {
    name: templateInfo.name,
    headerTitle: options.headerTitle || '',
    fontFamily: options.fontFamily || '',
    color: options.color || 'black',
    depth: parseInt(options.depth) || 4,
    tocTextSizeShrink: parseFloat(options.tocTextSizeShrink) || 1,
    tocLevelIndentation: parseInt(options.tocLevelIndentation) || 1,
    disableDottedLines: !!options.disableDottedLines,
    disableTocLinks: !!options.disableTocLinks,
    selectFont: ()=>{
      selectLocalFontFn(optionsParams.headerTitle).then((fontFamily)=>{
        if (fontFamily) {
          fontFamilyController.setValue(fontFamily);
        }
      })
    },
    resetDefault: ()=>{
      Object.assign(optionsParams, defaultOptions, {name: 'TOC'})
      applyJoppInit();
      const controllers = gui.controllersRecursive()
      controllers.forEach((c)=> c.updateDisplay())
    },
    downloadJSON: ()=>{
      const newInitOpts = refreshJoppInitJSON()
      const path = getJoppPreviewPath();
      const blob = new Blob([JSON.stringify({
        ...newInitOpts.templateInfo,
        path,
        template_version: 1,
      }, null, 2)], {type: "text/plain;charset=utf-8"})
      saveAs(blob, optionsParams.name + '_template.json')
      console.log('download json:::', gui.save(), optionsParams)
    }
  }, templateInfo.options)

  gui.add(optionsParams, 'name').onChange(applyJoppInit)
  gui.add(optionsParams, 'headerTitle').onChange(applyJoppInit)
  gui.add(optionsParams, 'selectFont');
  const fontFamilyController = gui.add(optionsParams, 'fontFamily').onChange(applyJoppInit)
  gui.addColor(optionsParams, 'color').onChange(applyJoppInit);
  gui.add(optionsParams, 'tocTextSizeShrink', .5, 1, .1).onChange(applyJoppInit);
  gui.add(optionsParams, 'depth', 1, 7, 1).onChange(applyJoppInit);
  gui.add(optionsParams, 'tocLevelIndentation', 1, 7, 1).onChange(applyJoppInit);
  gui.add(optionsParams, 'disableDottedLines').onChange(applyJoppInit)
  gui.add(optionsParams, 'disableTocLinks').onChange(applyJoppInit)
  gui.add(optionsParams, 'resetDefault')
  gui.add(optionsParams, 'downloadJSON')
}


(async function preview() {
  const joppPreview = getJoppPreviewPath();
  if (joppPreview) {
    const req = await fetch(joppPreview)
    const templateInfo = await req.json()
    const margin = templateInfo.margin || {}
    Object.assign(initOpts, {
      templateInfo,
    })
    await joppInit(initOpts);
    initGUI()
    initPreviewCssFn();
  }
})();
