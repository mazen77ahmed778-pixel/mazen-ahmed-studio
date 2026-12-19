const projectDetails = {
  keef: {category:"COMMERCIAL CAMPAIGN / 2026",title:"KEEF — حملات تجارية",body:"مجموعة من التصاميم الإعلانية لمنتج KEEF، تشمل معالجة بصرية لمشروب القهوة الباردة وأفكاراً متنوعة للحملات والمحتوى الرقمي.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحتان 5 و6."},
  qutaibi: {category:"PRODUCT CAMPAIGN / 2026",title:"مجموعة القطيبي — المعادن الثمينة",body:"تصاميم إعلانية لمنتجات الذهب والمعادن الثمينة، مع التركيز على إبراز المنتج ضمن معالجة تجارية واضحة.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحة 7."},
  bank: {category:"BRAND APPLICATIONS / 2026",title:"بنك القطيبي الإسلامي",body:"مجموعة من التطبيقات البصرية والمواد الإعلانية المرتبطة ببنك القطيبي الإسلامي.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحة 10."},
  alsmo: {category:"PRODUCT CAMPAIGN / 2026",title:"السمو",body:"تصاميم إعلانية لمنتجات السمو، تتضمن إبراز العبوات وتقديمها ضمن مشاهد بصرية بألوان واتجاهات مختلفة.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحة 8."},
  tedx: {category:"EVENT VISUALS / 2026",title:"TEDx Aden Youth",body:"مجموعة من المواد البصرية للفعالية، تشمل تصاميم مرتبطة بالرعاة والهوية ومحتوى الفعالية.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحتان 13 و14."},
  thunder: {category:"CONTENT DESIGN / 2026",title:"Thunder Production",body:"تصاميم محتوى وسرد بصري حول الإنتاج المرئي، مع رسائل إعلانية وتعريفية مرتبطة بخدمات الإنتاج.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحة 11."},
  suntop: {category:"COMMERCIAL CAMPAIGN / 2026",title:"سنتوب — حملة تجارية",body:"معالجة إعلانية لمنتج سنتوب ضمن محتوى بصري يركز على حضور المنتج ورسالة الحملة.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحة 9."},
  yemeni: {category:"VISUAL ART / 2026",title:"روح يمنية — أعمال فنية",body:"تجارب فنية ورسومات مستوحاة من العناصر البصرية والروح الثقافية اليمنية.",note:"مرجع المشروع: ملف الأعمال المرسل، الصفحة 3."}
};
const projectImages = {
  keef: ["assets/projects/keef-05.jpg", "assets/projects/keef-06.jpg"],
  qutaibi: ["assets/projects/qutaibi-gold-07.jpg"],
  bank: ["assets/projects/qutaibi-bank-10.jpg"],
  alsmo: ["assets/projects/alsmo-08.jpg"],
  tedx: ["assets/projects/tedx-aden-youth-13.jpg", "assets/projects/tedx-aden-youth-14.jpg"],
  thunder: ["assets/projects/thunder-11.jpg"],
  suntop: ["assets/projects/suntop-09.jpg"],
  yemeni: ["assets/projects/yemeni-art-03.jpg"]
};
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.filter;
  cards.forEach(card => card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category));
}));
const dialog = document.querySelector(".project-dialog");
const dialogContent = document.querySelector(".dialog-content");
document.querySelectorAll(".project-open").forEach(button => button.addEventListener("click", () => {
  const card = button.closest(".project-card");
  const project = projectDetails[card.dataset.project];
  const gallery = (projectImages[card.dataset.project] || []).map((src, index) => `<figure class="dialog-image"><img src="${src}" alt="${project.title} — صورة ${index+1}"></figure>`).join("");
  dialogContent.innerHTML = `<p class="eyebrow">${project.category}</p><h2>${project.title}</h2><p>${project.body}</p><div class="dialog-gallery">${gallery}</div><p class="dialog-note">${project.note}</p>`;
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), {threshold:0.12});
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
