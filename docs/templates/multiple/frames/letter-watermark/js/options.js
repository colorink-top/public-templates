
const STORAGEKEY = 'letter-watermark-storage-key'

export const defaultWatermarkOptions = {
  letter: 'Just One Page PDF',
  fontFamily: 'serif',
  fontSize: 50,
  letterSpacing: 0,
  opacity: .3,
  color: 'black',
  angle: 45,
  x: 0,
  y: 0,
  hideHeader: false,
  headerLeft: '{{section1}}',
  headerCenter: '',
  headerRight: '',
  hideFooter: false,
  footerLeft: '<a href="{{url}}">{{hostname}}</a>',
  footerCenter: '',
  footerRight: '{{sitePage}}/{{sitePages}}',
  hideSaveDate: false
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
