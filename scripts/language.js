'use strict';
const language = document.querySelector('#language');
const translations = [
  ['title','Pannatat Buranasanti | นักพัฒนาซอฟต์แวร์ (Junior)','Pannatat Buranasanti | 初级软件开发工程师'],
  ['.skip','ข้ามไปยังเนื้อหา','跳至正文'],
  ['nav a[href="#about"],#about h2','เกี่ยวกับผม','关于我'],
  ['nav a[href="#skills"],#skills h2','ทักษะ','技能'],
  ['nav a[href="#contact"]','ติดต่อ','联系'],
  ['.hero .tag',' กำลังมองหางาน',' 正在求职'],
  ['.role','นักพัฒนาซอฟต์แวร์ (Junior)','初级软件开发工程师'],
  ['.hero p','ผมทำเว็บและใช้ AI ช่วยลดงานซ้ำ ๆ','网站开发、AI 工程与自动化'],
  ['.actions .button','ส่งข้อความถึงผม ↓','联系我 ↓'],
  ['.strip span','🇹🇭 กรุงเทพฯ ประเทศไทย','🇹🇭 泰国曼谷'],
  ['.strip a','เลื่อนลง ↓','向下滚动 ↓'],
  ['#about div','ผมเรียนจบปริญญาตรีด้านบริหารธุรกิจ สาขาระบบสารสนเทศและนวัตกรรมดิจิทัล เมื่อปี 2568 ผมชอบทำเว็บที่เชื่อมต่อกับบริการต่าง ๆ ผ่าน API และเขียนเครื่องมือไว้เปรียบเทียบคำตอบของ AI','我于 2025 年取得信息系统与数字创新专业的工商管理学士学位。我喜欢将网页与 API 对接，也喜欢开发工具来评估 AI 的回答。'],
  ['#about p','ตอนนี้ผมกำลังมองหางานในกรุงเทพฯ หรือนนทบุรี สนใจทั้งงานพัฒนาเว็บและซอฟต์แวร์ งานด้านวิศวกรรม AI และการนำ AI มาช่วยทำงานซ้ำ ๆ ให้เป็นอัตโนมัติ','我正在曼谷或暖武里寻找软件与网站开发、AI 集成与自动化或 AI 工程方向的初级岗位。'],
  ['dl div:nth-child(1) dt','พัฒนาหน้าเว็บ','网页前端'],
  ['dl div:nth-child(2) dt','ระบบหลังบ้านและ API','后端与 API'],
  ['dl div:nth-child(3) dt','ฐานข้อมูล','数据库'],
  ['dl div:nth-child(4) dt','เครื่องมือและระบบอัตโนมัติ','自动化与工具'],
  ['#contact h2','ติดต่อผม','联系我'],
  ['label:nth-child(1)','ชื่อ','姓名'],
  ['label:nth-child(2)','อีเมล','邮箱'],
  ['label:nth-child(3)','เรื่อง','主题'],
  ['label:nth-child(4)','ข้อความ','留言'],
  ['fieldset button','ส่งข้อความ ↗','发送留言 ↗'],
  ['footer a','กลับขึ้นด้านบน ↑','返回顶部 ↑'],
  ['#theme','โหมดมืด','深色模式','aria-label'],
  ['#language','ภาษา','语言','aria-label'],
  ['nav','เมนูหลัก','主导航','aria-label'],
  ['form','ติดต่อ Pannatat','联系 Pannatat','aria-label'],
  ['input[hidden]','เว้นว่างไว้','请留空','aria-label'],
  ['meta[name=description]','Pannatat Buranasanti นักพัฒนาซอฟต์แวร์ที่สนใจการพัฒนาเว็บและการนำ AI มาใช้ในระบบอัตโนมัติ','Pannatat Buranasanti，专注于网站开发和 AI 自动化的初级软件开发工程师。','content']
];
const updates = [];
for (const [selector, th, zh, attr] of translations) {
  for (const el of document.querySelectorAll(selector)) {
    const node = attr ? null : [...el.childNodes].find(n=>n.nodeType===3 && n.data.trim());
    const values = [attr ? el.getAttribute(attr) : node.data, th, zh];
    updates.push(i=>attr ? el.setAttribute(attr,values[i]) : node.data=values[i]);
  }
}
const messages = {
  ready:['All fields are required. Messages go through Formspree.','กรอกข้อมูลให้ครบทุกช่องก่อนส่งข้อความผ่าน Formspree','所有字段均为必填项。留言通过 Formspree 发送。'],
  invalid:['Use plain text without angle brackets or control characters.','กรุณาตรวจช่องนี้อีกครั้ง ใช้ข้อความธรรมดาและหลีกเลี่ยงเครื่องหมาย < หรือ >','请使用纯文本，勿输入尖括号或控制字符。'],
  wait:['Please wait {n} seconds before trying again.','กรุณารอ {n} วินาทีก่อนลองอีกครั้ง','请等待 {n} 秒后重试。'],
  sending:['Sending…','กำลังส่ง…','发送中…'],
  limit:['Too many requests. Wait at least a minute or email me directly.','กรุณารออย่างน้อย 1 นาทีแล้วลองส่งอีกครั้ง หรือส่งอีเมลถึงผมได้เลย','请求过多，请至少等待一分钟或直接发邮件。'],
  sent:['Thank you. Formspree accepted your message.','ส่งข้อความเรียบร้อยแล้ว ขอบคุณครับ','谢谢，Formspree 已接收您的留言。'],
  timeout:['Request timed out. Delivery is unconfirmed. Your draft is still here.','ระบบใช้เวลาตอบกลับนานกว่าปกติ จึงยังไม่ทราบว่าส่งสำเร็จหรือไม่ ข้อความของคุณยังอยู่ในแบบฟอร์ม','请求超时，尚未确认送达。草稿仍在表单中。'],
  error:['Submission unconfirmed. Try again later or email me directly.','ยังไม่ทราบว่าส่งข้อความสำเร็จหรือไม่ ลองอีกครั้งภายหลังหรือส่งอีเมลถึงผมได้เลย','尚未确认提交成功，请稍后重试或直接发邮件。'],
  offline:['Form unavailable. Please email me directly.','ขณะนี้ใช้แบบฟอร์มไม่ได้ กรุณาติดต่อผมทางอีเมล','表单暂不可用，请直接发邮件。']
};
let currentStatus = 'offline', seconds = 0;
function showStatus(key, n=0) {
  currentStatus=key;
  seconds=n;
  document.querySelector('[role=status]').textContent=messages[key][language.selectedIndex].replace('{n}',n);
}
function motionLabel(stopped) {
  return (stopped ? ['Play animation','เล่นภาพเคลื่อนไหว','播放动画'] : ['Pause animation','หยุดภาพเคลื่อนไหวชั่วคราว','暂停动画'])[language.selectedIndex];
}
function applyLanguage() {
  document.documentElement.lang=language.value;
  updates.forEach(update=>update(language.selectedIndex));
  const control=document.querySelector('#motion');
  control.setAttribute('aria-label',motionLabel(control.textContent==='▶'));
  showStatus(currentStatus,seconds);
}
try {
  const saved=localStorage.getItem('tat-language');
  if (['en','th','zh-Hans'].includes(saved)) language.value=saved;
} catch {}
language.onchange=()=>{
  applyLanguage();
  try { localStorage.setItem('tat-language',language.value); } catch {}
};
applyLanguage();
