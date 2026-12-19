const projectDetails = {
  keef: {category:"CAMPAIGN / 2026",title:"KEEF — حملة بصرية",body:"مشروع تجاري لمنتج KEEF، يتضمن معالجة بصرية مرتبطة بمشروب القهوة الباردة وتطبيقات إعلانية للمنتج. تم إدراج المشروع اعتماداً على ملف الأعمال المرسل.",note:"تُضاف صور التصميمات الأصلية وتفاصيل نطاق التنفيذ بعد اعتماد ملفات المشروع."},
  qutaibi: {category:"BRAND VISUALS / 2026",title:"مجموعة القطيبي",body:"مجموعة من المواد البصرية المرتبطة بقطاع المعادن الثمينة، بما في ذلك تصاميم الذهب والفضة ومحتوى تعريفي وتجاري.",note:"تُراجع أسماء التطبيقات والنصوص النهائية من صفحات ملف الأعمال قبل النشر."},
  bank: {category:"IDENTITY APPLICATIONS / 2026",title:"بنك القطيبي الإسلامي",body:"تطبيقات بصرية ومواد تعريفية مرتبطة ببنك القطيبي الإسلامي، كما تظهر ضمن ملف الأعمال المرسل.",note:"صور المشروع الأصلية مطلوبة لاستبدال المعالجة التجريدية الحالية."},
  alsmo: {category:"PRODUCT DESIGN / 2026",title:"السمو",body:"مجموعة تصميمات لمنتج السمو وتطبيقات بصرية بألوان متعددة، مدرجة ضمن ملف الأعمال.",note:"يُستكمل وصف المشروع بعد مراجعة صور المنتج والتطبيقات الأصلية."},
  tedx: {category:"ART DIRECTION / 2026",title:"TEDx Aden Youth",body:"مواد بصرية مرتبطة بفعالية TEDx Aden Youth، تشمل تطبيقات للهوية ومواد تعريفية ورعاية.",note:"المعالجة الحالية تمهيدية وليست إعادة إنتاج للشعار الرسمي أو مواد الفعالية."},
  thunder: {category:"CONTENT DESIGN / 2026",title:"Thunder Production",body:"تصميم محتوى وسرد بصري حول الإنتاج المرئي، مع رسائل تشرح قيمة التخطيط والجودة والمرونة في صناعة المحتوى.",note:"يُستبدل الغلاف التجريدي بأعمال المشروع الأصلية عند إضافتها."}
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
  dialogContent.innerHTML = `<p class="eyebrow">${project.category}</p><h2>${project.title}</h2><p>${project.body}</p><p class="dialog-note">${project.note}</p>`;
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
