
const STORAGEKEY = 'toc-storage-key'

export const defaultOptions = {
  headerTitle: 'Table of Contents',
  fontFamily: 'serif',
  color: '#0099ff',
  disableDottedLines: false,
  disableTocLinks: false,
  tocLevelIndentation: 1,
  tocTextSizeShrink: 1,
  depth: 4,
}

export const saveOptionsFn = (options)=>{
  localStorage.setItem(STORAGEKEY, JSON.stringify(options))
}

export const getOptionsFn = ()=>{
  const optStr = localStorage.getItem(STORAGEKEY) || ''
  try {
    return JSON.parse(optStr)
  } catch (e){
    return null
  }
}
