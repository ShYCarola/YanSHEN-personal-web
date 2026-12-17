'use strict'
const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const cpa = 'Composites Part A: Applied Science and Manufacturing'
const works = [
  {
    year:2027, online:2026,
    title:'Thickness effect on the mechanical properties of fiber reinforced polymer composites: a review',
    authors:'Yan Shen, Cheng Qiu, Yong Wang, Jinglei Yang',journal:cpa,volume:212,pages:'110259',
    doi:'10.1016/j.compositesa.2026.110259'
  },
  {
    year:2026,title:'Effect of initiator content on polymerization behavior and mechanical performance of reactive thermoplastic acrylic resin and its composites',
    authors:'Yan Shen, Wutong Du, Ben Zhong Tang, Zhuang Du, Jinglei Yang',journal:cpa,volume:211,pages:'110177',
    doi:'10.1016/j.compositesa.2026.110177'
  },
  {
    year:2025,title:'Unraveling non-linear thickness-property relationships in plain weave carbon fabric/acrylic resin composites: Experimental investigation and mechanistic insights',
    authors:'Yan Shen, Cheng Qiu, Wanrui Zhang, Jianchao Zou, Weizhao Zhang, Jinglei Yang',
    journal:cpa,volume:199,pages:'109184',doi:'10.1016/j.compositesa.2025.109184'
  },
  {
    year:2024,title:'Green manufacturing process design for infusible acrylic resin composites: A data-guided life cycle management model incorporating material-process-property-energy-emission relationships',
    authors:'Yan Shen, Wutong Du, Xuelin Sui, Xinyue Liu, Ben Zhong Tang, Jinglei Yang',
    journal:cpa,volume:181,pages:'108146',doi:'10.1016/j.compositesa.2024.108146'
  },
  {
    year:2022,title:'Temperature distribution analysis of carbon fiber reinforced polymer composites during self-resistance electric heating process',
    authors:'Yan Shen, Yong Lu, Shuting Liu, Xiaozhong Hao',
    journal:'Journal of Reinforced Plastics and Composites',volume:41,number:'19–20',pages:'805–821',doi:'10.1177/07316844211073482'
  },
  {
    year:2021,title:'飞机复合材料构件固化度在线监测方法',en:'Online Monitoring Method for Curing Degree of Aircraft Composite Components',
    authors:'沈艳, 鲁泳, 刘舒霆, 郝小忠',enAuthors:'Yan Shen, Yong Lu, Shuting Liu, Xiaozhong Hao',
    journal:'航空制造技术',enJournal:'Aeronautical Manufacturing Technology',
    volume:64,number:'11',pages:'76–85',doi:'10.16080/j.issn1671-833x.2021.11.076'
  },
  {
    group:'coauthor',year:2027,online:2026,
    title:'Low-energy, green repair approaches for acrylic resin composites with A full-chain multi-criteria evaluation framework',
    authors:'Yizhou Huang, Jiaxuan Fei, Yan Shen, Cheng Qiu, Yile Hu, Jinglei Yang',
    journal:cpa,volume:212,pages:'110274',doi:'10.1016/j.compositesa.2026.110274'
  },
  {
    group:'coauthor',year:2026,online:2025,
    title:'Development of shear-thickening-gel applied carbon fiber reinforced polymer (SACFRP) with enhanced low-velocity impact resistance',
    authors:'Jianchao Zou, Wanrui Zhang, Zhenhao Liao, Yan Shen, Zhibin Han, Lei Yang, Jinglei Yang, Weizhao Zhang',
    journal:'Composites Science and Technology',volume:274,pages:'111464',doi:'10.1016/j.compscitech.2025.111464'
  },
  {
    group:'coauthor',year:2025,online:2024,
    title:'Low-velocity impact behaviors of TFMLs in hydrothermal and thermal-cycling environments',
    authors:'Lei Yang, Zhenhao Liao, Zijing Hong, Yan Shen, Jinglei Yang',
    journal:'Composite Structures',volume:354,pages:'118757',doi:'10.1016/j.compstruct.2024.118757'
  },
  {
    group:'coauthor',year:2024,
    title:'Investigation into the Reinforcement Modification of Natural Plant Fibers and the Sustainable Development of Thermoplastic Natural Plant Fiber Composites',
    authors:'Zhenhao Liao, Yiyun Hu, Yan Shen, Ke Chen, Cheng Qiu, Jinglei Yang, Lei Yang',
    journal:'Polymers',volume:16,number:'24',pages:'3568',doi:'10.3390/polym16243568'
  },
  {
    group:'coauthor',year:2024,
    title:'Designing the Geometry of Compact Tension Specimens for Easy Fracture Toughness Measurement Using Reinforcement Learning',
    authors:'Cheng Qiu, Yuxia Lin, Yan Shen, Hongwei Song, Jinglei Yang',
    journal:'Journal of Applied Mechanics',volume:91,number:'9',pages:'091001',doi:'10.1115/1.4065624'
  },
  {
    group:'coauthor',year:2019,
    title:'Mechanical performance of carbon fiber/epoxy composites cured by self-resistance electric heating method',
    authors:'Shuting Liu, Yingguang Li, Yan Shen, Yong Lu',
    journal:'The International Journal of Advanced Manufacturing Technology',volume:103,pages:'3479–3493',doi:'10.1007/s00170-019-03707-0'
  },
  {
    type:'incollection',year:2026,title:'Hygrothermal Effects in Composites',authors:'Bin Yu, Yan Shen, Jinglei Yang',
    booktitle:'Reference Collection in Materials Science and Materials Engineering',publisher:'Elsevier',pages:'1–25',
    doi:'10.1016/B978-0-443-40421-4.00038-9'
  },
  {
    type:'misc',year:2019,title:'一种树脂基复合材料固化度在线自监测方法',
    en:'An Online Self-Monitoring Method for Curing Degree of Resin-Based Composite Materials',
    authors:'李迎光, 刘舒霆, 沈艳',enAuthors:'Yingguang Li, Shuting Liu, Yan Shen',
    howpublished:'Chinese patent application CN109827995A',url:'https://patents.google.com/patent/CN109827995A/zh'
  }
]
// The visitor may have already switched while the standalone file was loading.
const languageSwitch = $('#lang-en')
let english = languageSwitch.checked
const translate = (zh, en) => english ? en : zh
function labelOf(el) {
  if (!el) return ''
  const text = el.querySelector('span[lang="'+document.documentElement.lang+'"]')
  return (text || el).textContent
}
let kind = 'journal'
const dialog = $('#citation')
const figureView = $('#figure-view')
const figureImage = $('#figure-image')
const figureScroll = $('.figure-scroll')
const scaleButton = $('#figure-scale')
const paperImages = all('.open-figure img').map(img=>[img,img.alt])
function setFigureScale(full,x=.5,y=.5){
  figureScroll.classList.toggle('original',full)
  scaleButton.setAttribute('aria-pressed',String(full))
  scaleButton.textContent=full?translate('适应窗口','Fit to window'):translate('原始尺寸','Actual size')
  figureScroll.scrollLeft=full?figureImage.offsetWidth*x-figureScroll.clientWidth/2:0
  figureScroll.scrollTop=full?figureImage.offsetHeight*y-figureScroll.clientHeight/2:0
}
for(const button of all('.open-figure')){
  const paperCredit=button.closest('figure').querySelector('.paper-credit').firstElementChild
  if(paperCredit.matches('a'))paperCredit.title=works.find(w=>w.doi && paperCredit.href.endsWith(w.doi))?.title || ''
  button.onclick=()=>{
    const source=button.querySelector('img')
    const name=labelOf(button.querySelector('.fig-name'))
    const number=labelOf(button.querySelector('.fig-label'))
    $('#figure-heading').textContent=number+' · '+name
    const caption=document.createElement('span')
    caption.textContent=labelOf(button.closest('figure').querySelector('figcaption'))
    $('#figure-source').replaceChildren(caption,paperCredit.cloneNode(true))
    figureImage.alt=source.alt
    figureImage.src=source.currentSrc || source.src
    figureView.classList.toggle('compact-figure',Number(source.getAttribute('width')) < 500)
    figureView.showModal()
    setFigureScale(false)
  }
}
scaleButton.onclick=()=>setFigureScale(!figureScroll.classList.contains('original'))
figureImage.onclick=event=>{
  if(figureView.classList.contains('compact-figure'))return
  const r=figureImage.getBoundingClientRect()
  setFigureScale(!figureScroll.classList.contains('original'),(event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height)
}
$('#figure-close').onclick=()=>figureView.close()
figureView.addEventListener('click',e=>{
  if(e.target!==figureView)return
  const r=figureView.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)figureView.close()
})
figureView.addEventListener('close',()=>{
  figureImage.removeAttribute('src')
  figureScroll.classList.remove('original')
})
function localize() {
  languageSwitch.checked = english
  document.documentElement.lang = english ? 'en' : 'zh-CN'
  document.title = translate('沈艳 Yan Shen | 香港科技大学 · 复合材料与绿色制造','Yan Shen | Sustainable Composites · HKUST')
  languageSwitch.setAttribute('aria-label', translate('Switch to English','切换至中文'))
  $('#menu').setAttribute('aria-label',translate('导航菜单','Navigation menu'))
  for(const [img,zh] of paperImages) img.alt=translate(zh,img.dataset.altEn)
  $('#figure-close').setAttribute('aria-label',translate('关闭原图','Close figure'))
  for(const button of all('.open-figure')){
    const label=labelOf(button.querySelector('.fig-label'))+' · '+labelOf(button.querySelector('.fig-name'))
    button.title=label
    button.setAttribute('aria-label',translate('放大','Enlarge ')+label)
  }
  updateAlbumLabels()
  renderPapers()
}
function citation(w) {
  const authors = (w.enAuthors || w.authors).split(', ').map(s => {
    const parts=s.split(' ')
    return parts.pop()+', '+parts.join(' ')
  }).join(' and ')
  const meta = {author:authors,title:'{'+(w.en || w.title)+'}',journal:w.enJournal || w.journal,booktitle:w.booktitle,
    publisher:w.publisher,year:w.year,volume:w.volume,number:w.number?.replace('–','--'),pages:w.pages?.replace('–','--'),
    howpublished:w.howpublished,doi:w.doi,url:w.url}
  const key = (authors.split(',')[0]+w.year+(w.en || w.title).split(' ')[0]).replace(/[^a-zA-Z0-9_-]/g,'')
  return '@' + (w.type || 'article') + '{' + key + ',\n' + Object.entries(meta)
    .filter(([,val])=>val).map(([key,val])=>'  '+key+' = {'+val+'}').join(',\n')+'\n}'
}
function showCite(w) {
  const txt=citation(w)
  $('#citation-text').textContent=txt
  $('#bib').href='data:application/x-bibtex;charset=utf-8,'+encodeURIComponent(txt)
  $('#bib').download=txt.split('{')[1].split(',')[0]+'.bib'
  $('#copy').textContent=translate('复制引用','Copy citation')
  dialog.showModal()
}
$('#copy').onclick=async()=>{
  const el=$('#citation-text')
  let ok=false
  try {await navigator.clipboard.writeText(el.innerText);ok=true}
  catch {
    const range=document.createRange()
    range.selectNodeContents(el)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    try {ok=document.execCommand('copy')} catch {}
  }
  $('#copy').textContent=ok ? translate('已复制','Copied') : translate('已选中，请手动复制','Selected · copy manually')
}
$('.x').onclick=()=>dialog.close()
dialog.addEventListener('click', e=>{
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dialog.close()
})
function renderPapers(){
  const html=works.map((w,index)=>{
    const category=w.group || (w.type ? 'other' : 'journal')
    if(category!==kind)return ''
    const link=w.url || 'https://doi.org/'+w.doi
    const authors=(english && w.enAuthors || w.authors).replace(/Yan Shen|沈艳/g,'<strong>$&</strong>')
    const journal=(english && w.enJournal || w.journal)
    const details=journal ? journal+' '+w.volume+(w.number?'('+w.number+')':'')+', '+w.pages :
      w.booktitle ? w.booktitle+' · '+w.publisher+', '+w.pages : translate('中国发明专利申请公开 · 南京航空航天大学','Chinese patent application · Nanjing University of Aeronautics and Astronautics')
    const online = w.online ? '<small>'+translate('在线发表于 '+w.online,'Online '+w.online)+'</small>' : ''
    return '<article class="pub"><div class="year">'+w.year + online + '</div><div class="abstract"><h3><a href="'+link+'" target="_blank" rel="noopener noreferrer">'+
      (english && w.en || w.title)+'</a></h3><p>'+authors+'</p><p class="journal">'+details+'</p>'+
      '<div class="refs"><a href="'+link+'" target="_blank" rel="noopener noreferrer"><svg><use href="#link"/></svg>'+
      (w.doi ? 'DOI' : 'CN109827995A')+'</a><button data-cite="'+index+'">BibTeX</button></div></div></article>'
  }).join('')
  $('#papers').innerHTML=html
  all('[data-cite]').forEach(button=>button.onclick=()=>showCite(works[+button.dataset.cite]))
}
all('[data-kind]').forEach(b=>b.onclick=()=>{
  kind=b.dataset.kind
  all('[data-kind]').forEach(tab=>tab.setAttribute('aria-pressed',tab===b))
  renderPapers()
})
function toggleMenu(open){
  $('#nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu use').setAttribute('href',open?'#close':'#menu-icon')
}
const sections=all('main>section')
function atPageEnd(){
  return window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3
}
languageSwitch.addEventListener('change',()=>{
  const keepEnd=atPageEnd()
  const last=sections[sections.length-1]
  const headingTop=last.querySelector('h2').getBoundingClientRect().top
  const atLastHeading=headingTop >= $('header').getBoundingClientRect().bottom && headingTop < innerHeight && (keepEnd || last.getBoundingClientRect().top<=125)
  const current=sections.filter(section=>section.getBoundingClientRect().top<=125).pop()
  const offset=current?.getBoundingClientRect().top
  english=languageSwitch.checked
  localize()
  // Reposition after translated text and the rebuilt publications have reflowed.
  requestAnimationFrame(()=>{
    if(atLastHeading)last.scrollIntoView({block:'start',behavior:'instant'})
    else if(keepEnd)window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
    else if(current && current.id!=='profile')window.scrollBy({top:current.getBoundingClientRect().top-offset,behavior:'instant'})
    active()
  })
})
languageSwitch.addEventListener('keydown',event=>{
  if(event.key==='Enter' && !event.repeat){
    event.preventDefault()
    languageSwitch.click()
  }
})
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'))
document.addEventListener('click',event=>{if(!event.composedPath().includes($('#menu')))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
const nav=all('#nav a')
function active(){
  const current=atPageEnd() ? sections[sections.length-1] : sections.filter(section=>section.getBoundingClientRect().top<=Math.max(120,innerHeight*.22)).pop()
  const hash='#'+(current?.id||'profile')
  nav.forEach(a=>{
    if(a.hash===hash)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',active,{passive:true})
window.addEventListener('resize',active)
const viewer=$('#viewer')
const lightboxImage=$('#large-photo')
const albums=all('.photo').map(button=>{
  const images=[...button.querySelectorAll('.frame img')]
  const badge=document.createElement('span')
  if(images.length>1){
    badge.className='stack-count'
    const holder=button.querySelector('.forum-info') || button.querySelector('.frame')
    holder.append(badge)
  }
  return {button,images,badge}
})
let currentAlbum=null
let selected=0
function updateAlbumLabels(){
  for(const {images,badge} of albums){
    if(images.length>1)badge.textContent=translate(images.length+' 张',images.length+' photos')
  }
}
const forumAlbum=$('#green-forum-album')
const awardsGrid=$('#awards-grid')
const conferenceGrid=$('#conference-grid')
const galleryGroups=all('#gallery .gallery-group')
function filterPhotos(filter){
  // Keep one album for the poster award, including when browsing conference talks.
  if(filter==='talks')$('#aicomp-album').after(forumAlbum)
  else if(forumAlbum.parentElement!==awardsGrid)awardsGrid.prepend(forumAlbum)
  $('#gallery').dataset.filter=filter
  for(const {button} of albums){
    button.hidden=filter!=='all' && !button.dataset.group.split(' ').includes(filter)
  }
  conferenceGrid.hidden=galleryGroups.some(group=>group.id===filter)
  for(const group of galleryGroups)group.hidden=filter!=='all' && filter!==group.id
  all('button[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter))
  $('#gallery').scrollIntoView({block:'start',behavior:'instant'})
  active()
}
function viewPhoto(index){
  const {button,images}=currentAlbum
  const total=images.length
  selected=(index+total)%total
  const image=images[selected]
  const title=labelOf(button.querySelector('.photo-title'))
  const caption=translate(image.dataset.zhCaption,image.dataset.enCaption)||title
  const info=labelOf(button.querySelector('.photo-info'))
  lightboxImage.alt=caption
  lightboxImage.src=image.src
  $('#shot-title').textContent=caption
  $('#shot-info').textContent=info && total>1 && caption!==title ? info+' · '+title : info
  $('.browse').hidden=total<2
  $('#shot-pos').textContent=(selected+1)+' / '+total
  if(!viewer.open)viewer.showModal()
}
all('button[data-filter]').forEach(btn=>btn.onclick=()=>filterPhotos(btn.dataset.filter))
for(const album of albums){
  album.button.onclick=()=>{
    currentAlbum=album
    viewPhoto(0)
  }
}
$('.dismiss').onclick=()=>viewer.close()
$('#prev-shot').onclick=()=>viewPhoto(selected-1)
$('#next-shot').onclick=()=>viewPhoto(selected+1)
viewer.addEventListener('keydown',event=>{
  if(currentAlbum.images.length<2)return
  if(event.key==='ArrowRight' || event.key==='ArrowLeft'){
    event.preventDefault()
    viewPhoto(selected+(event.key==='ArrowRight'?1:-1))
  }
})
viewer.addEventListener('click',event=>{
  if(event.target!==viewer)return
  const box=viewer.getBoundingClientRect()
  if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom)viewer.close()
})
viewer.addEventListener('close',()=>lightboxImage.removeAttribute('src'))
let gesture=null
lightboxImage.addEventListener('touchstart',event=>{
  gesture=currentAlbum.images.length>1&&event.touches.length===1?event.touches[0]:null
},{passive:true})
lightboxImage.addEventListener('touchend',event=>{
  if(!gesture)return
  const end=event.changedTouches[0]
  const dx=end.clientX-gesture.clientX,dy=end.clientY-gesture.clientY
  gesture=null
  if(Math.abs(dx)>50 && Math.abs(dx)>1.5*Math.abs(dy))viewPhoto(selected+(dx<0?1:-1))
},{passive:true})
lightboxImage.addEventListener('touchcancel',()=>{gesture=null})
localize()
document.documentElement.classList.remove('no-js')
active()
const fiber = $('#fabric')
for(let i=0;i<=50;i++){
  const t=i/50
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d','M 0 '+(465+t*85)+' C 300 '+(605-t*410)+', 540 '+(98+t*540)+', 875 '+(294+t*75)+' S 1100 '+(4+t*380)+', 1240 '+(95+t*194))
  fiber.appendChild(path)
}
