'use strict';
const language = document.querySelector('#language');
const translations = [
  ['title','Pannatat Buranasanti | นักพัฒนาซอฟต์แวร์ระดับต้น','Pannatat Buranasanti | 初级软件开发工程师'],
  ['.skip','ข้ามไปยังเนื้อหา','跳至正文'],
  ['nav a[href="#about"],#about h2','เกี่ยวกับผม','关于我'],
  ['nav a[href="#skills"],#skills h2','ทักษะ','技能'],
  ['nav a[href="#projects"],#projects h2','ผลงาน','项目'],
  ['nav a[href="#contact"]','ติดต่อ','联系'],
  ['.hero .tag',' เปิดรับโอกาสงาน',' 正在求职'],
  ['.role','นักพัฒนาซอฟต์แวร์ระดับต้น','初级软件开发工程师'],
  ['.hero p','พัฒนาเว็บไซต์ วิศวกรรม AI และระบบอัตโนมัติ','网站开发、AI 工程与自动化'],
  ['.actions .button','ดูผลงาน ↓','查看项目 ↓'],
  ['.strip span','🇹🇭 กรุงเทพฯ ประเทศไทย','🇹🇭 泰国曼谷'],
  ['.strip a','เลื่อนลง ↓','向下滚动 ↓'],
  ['#about div','ผมจบปริญญาตรีบริหารธุรกิจ สาขาระบบสารสนเทศและนวัตกรรมดิจิทัล ในปี 2025 ผมชอบเชื่อมหน้าเว็บกับ API และสร้างเครื่องมือเพื่อตรวจสอบคำตอบของ AI','我于 2025 年取得信息系统与数字创新专业的工商管理学士学位。我喜欢将网页与 API 对接，也喜欢开发工具来评估 AI 的回答。'],
  ['#about p','ผมกำลังมองหางานระดับเริ่มต้นในกรุงเทพฯ หรือนนทบุรี ด้านการพัฒนาซอฟต์แวร์และเว็บ การเชื่อมต่อ AI และระบบอัตโนมัติ หรือวิศวกรรม AI','我正在曼谷或暖武里寻找软件与网站开发、AI 集成与自动化或 AI 工程方向的初级岗位。'],
  ['dl div:nth-child(1) dt','ส่วนติดต่อผู้ใช้บนเว็บ','网页前端'],
  ['dl div:nth-child(2) dt','ระบบหลังบ้านและ API','后端与 API'],
  ['dl div:nth-child(3) dt','ฐานข้อมูล','数据库'],
  ['dl div:nth-child(4) dt','ระบบอัตโนมัติและเครื่องมือ','自动化与工具'],
  ['article .tag','ผลงานเด่น / v0.1.2','精选项目 / v0.1.2'],
  ['article > p:first-of-type','ผมสร้างเครื่องมือที่ทำงานบนเครื่องผู้ใช้เพื่อเปรียบเทียบผู้ให้บริการด้วยชุดทดสอบสมมติภาษาไทยและอังกฤษ 30 กรณี หลังติดตั้งแล้วสามารถทดลองแบบออฟไลน์ด้วยผู้ให้บริการจำลองสองราย','我开发了一个本地评测工具，用同一组 30 个泰语和英语模拟用例比较不同服务商。配置完成后，可使用两个模拟服务商离线试用。'],
  ['article > p:last-of-type','ตรวจคำตอบทีละข้อว่าตรงทุกตัวอักษร มีข้อความที่กำหนด หรือเป็นไปตาม JSON Schema เปรียบเทียบเวลาตอบกลับ ดูจำนวนโทเคนและค่าใช้จ่ายโดยประมาณเมื่อมีข้อมูล และส่งออกเป็น CSV หรือ JSON','逐条检查回答是否完全匹配、包含指定文本或符合 JSON Schema。比较响应时间，在数据可用时查看令牌用量和预估费用，并导出 CSV 或 JSON。'],
  ['summary','ผลการทดสอบ','测试与验证'],
  ['details p','CI ผ่าน pytest การทดสอบและบิลด์ส่วนหน้า การทดสอบแบบครบวงจร และการสร้าง Docker image ยังไม่ได้ยืนยันการเรียกใช้ LLM จริงหรือการเริ่มทำงานของคอนเทนเนอร์','CI 已通过 pytest、前端测试与构建、端到端测试和 Docker 镜像构建。尚未验证真实大模型推理和容器启动。'],
  ['article > a:last-child','ดูโค้ดบน GitHub ↗','在 GitHub 查看源码 ↗'],
  ['#contact h2','ติดต่อผม','联系我'],
  ['label:nth-child(1)','ชื่อ','姓名'],
  ['label:nth-child(2)','อีเมล','邮箱'],
  ['label:nth-child(3)','หัวข้อ','主题'],
  ['label:nth-child(4)','ข้อความ','留言'],
  ['fieldset button','ส่งข้อความ ↗','发送留言 ↗'],
  ['footer a','กลับด้านบน ↑','返回顶部 ↑'],
  ['#theme','โหมดมืด','深色模式','aria-label'],
  ['#language','ภาษา','语言','aria-label'],
  ['nav','เมนูหลัก','主导航','aria-label'],
  ['form','ติดต่อ Pannatat','联系 Pannatat','aria-label'],
  ['input[hidden]','เว้นว่างไว้','请留空','aria-label'],
  ['article img','เปิดภาพเต็มของแดชบอร์ดแสดงผลจำลอง 60 รายการ อัตราผ่านและเวลาตอบกลับของสองการตั้งค่า','查看完整面板，包含两种配置的 60 条模拟结果、通过率和响应时间','alt'],
  ['meta[name=description]','ผลงานพัฒนาเว็บและระบบอัตโนมัติด้วย AI ของ Pannatat Buranasanti รวมถึง ModelBench สำหรับประเมินภาษาไทยและอังกฤษ','Pannatat Buranasanti 的网站开发与 AI 自动化项目，包括泰英双语评测工具 ModelBench。','content']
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
  ready:['All fields are required. Messages go through Formspree.','กรุณากรอกทุกช่อง ข้อความจะส่งผ่าน Formspree','所有字段均为必填项。留言通过 Formspree 发送。'],
  invalid:['Use plain text without angle brackets or control characters.','ใช้ข้อความธรรมดาโดยไม่มีวงเล็บมุมหรืออักขระควบคุม','请使用纯文本，勿输入尖括号或控制字符。'],
  wait:['Please wait {n} seconds before trying again.','กรุณารอ {n} วินาทีก่อนลองอีกครั้ง','请等待 {n} 秒后重试。'],
  sending:['Sending…','กำลังส่ง…','发送中…'],
  limit:['Too many requests. Wait at least a minute or email me directly.','ส่งถี่เกินไป กรุณารออย่างน้อยหนึ่งนาทีหรือส่งอีเมลโดยตรง','请求过多，请至少等待一分钟或直接发邮件。'],
  sent:['Thank you. Formspree accepted your message.','ขอบคุณครับ Formspree รับข้อความแล้ว','谢谢，Formspree 已接收您的留言。'],
  timeout:['Request timed out. Delivery is unconfirmed. Your draft is still here.','หมดเวลา ยังยืนยันการส่งไม่ได้ ข้อความยังอยู่ในฟอร์ม','请求超时，尚未确认送达。草稿仍在表单中。'],
  error:['Submission unconfirmed. Try again later or email me directly.','ยังยืนยันการส่งไม่ได้ กรุณาลองใหม่ภายหลังหรือส่งอีเมลโดยตรง','尚未确认提交成功，请稍后重试或直接发邮件。'],
  offline:['Form unavailable. Please email me directly.','ฟอร์มยังไม่พร้อม กรุณาส่งอีเมลโดยตรง','表单暂不可用，请直接发邮件。']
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
