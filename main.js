(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }));
  }

  // Arabic is the canonical default. Every pair is [Arabic, English].
  const pairs = [
    ["تجاوز إلى المحتوى","Skip to content"],["القائمة","Menu"],
    ["طالب تقنية معلومات · مطور · كاتب · صانع محتوى","IT Student · Developer · Writer · Content Creator"],
    ["أبني اليوم،","Building Today,"],["لأصنع أثر الغد.","Creating Tomorrow’s Impact."],
    ["أنا محمد عوض، طالب تقنية معلومات ومطوّر وصانع أفكار. أتعلم بالبناء، وأطوّر نفسي بمشاريع حقيقية.","I’m Mohammed Awad, an IT student, developer, and builder of ideas. I learn by creating and improving through real projects."],
    ["أنا محمد عوض، طالب تقنية معلومات ومطور وكاتب وصانع محتوى. أجمع بين التقنية والبرمجة والكتابة وصناعة محتوى هادف. تعرض هذه المحفظة مشاريعي وأفكاري وأعمالي الإبداعية ورحلتي في التعلم.","I’m Mohammed Awad, an IT student, developer, writer, and content creator. I bring together technology, programming, writing, and meaningful storytelling. This portfolio showcases my projects, ideas, creative work, and learning journey."],
    ["استكشف مشاريعي","Explore Projects"],["تعرف عليّ","About Me"],
    ["مستمر في البناء والتعلم","Always Building & Learning"],
    ["01 — ABOUT","01 — ABOUT"],["من أنا","Who I Am"],
    ["أنا طالب تقنية معلومات ومطوّر في بداية مساري المهني. أتعلم من خلال بناء منتجات رقمية حقيقية، من الفكرة والتصميم إلى التطوير والنشر. وإلى جانب التقنية، أكتب وأصنع محتوى يشارك الأفكار ويقرّبها من الناس. أقدّر التعلم المستمر والعمل المتقن والصدق بشأن ما أنجزته وما زلت أتعلمه.","I am an IT student and an early-career developer. I learn by building real digital products, from idea and design to development and deployment. Alongside technology, I write and create content that shares ideas and connects with people. I value continuous learning, thoughtful work, and honesty about what I have achieved and what I am still learning."],
    ["02 — SELECTED WORK","02 — SELECTED WORK"],["مشاريعي المختارة","Selected Projects"],
    ["منتجات بدأت كأفكار وما زلت أعمل على تطويرها.","Products that started as ideas and continue to evolve."],
    ["مساعد ذكي باللغة العربية للكتابة والبحث وتحليل الصور والإجابة عن الأسئلة.","An Arabic AI assistant for writing, research, image analysis, and answering questions."],
    ["تفاصيل المشروع ↗","Project Details ↗"],["المستودع ↗","Repository ↗"],
    ["تطبيق للحالات السودانية والعربية، يجمع النصوص والصور وأدوات المشاركة في تجربة واحدة.","An app for Sudanese and Arabic status content, bringing text, images, and sharing tools together."],
    ["03 — WRITING","03 — WRITING"],["الكتابة","Writing"],
    ["الكتابة مساحة أستكشف فيها الأفكار وأناقش الموضوعات التي تستحق التفكير.","Writing is where I explore ideas and discuss topics worth thinking about."],
    ["مقالات ونصوص","Articles & Essays"],["أكتب مقالات ونصوصاً بأسلوب واضح وسهل الوصول.","I write articles and pieces in a clear, accessible style."],
    ["قضايا المجتمع","Community Topics"],["أكتب عن القضايا التي تهم المجتمع السوداني، وأطرح الأسئلة وأفتح مساحة للحوار.","I write about issues that matter to Sudanese society, raising questions and opening space for dialogue."],
    ["ستُضاف نماذج مختارة من كتاباتي هنا عندما تصبح جاهزة.","Selected writing samples will appear here as they are ready."],
    ["04 — CONTENT CREATION","04 — CONTENT CREATION"],["المحتوى","Content"],
    ["أعمل على تطوير صوتي كصانع محتوى، من صياغة الفكرة إلى إيصالها للجمهور.","I am developing my voice as a content creator, from shaping an idea to communicating it to an audience."],
    ["أفكار ورسائل","Ideas & Messages"],["أطوّر أفكاراً للمنشورات والمحتوى الذي يجذب الاهتمام ويشجع على التفاعل.","Developing ideas for posts and content that spark interest and engagement."],
    ["النشر الرقمي","Digital Publishing"],["أنشئ وأنشر محتوى رقمياً مع الاهتمام باللغة والرسالة والجمهور.","Creating and publishing digital content with care for language, message, and audience."],
    ["ستتطور هذه المحفظة بإضافة روابط وأمثلة من الأعمال المنشورة.","This portfolio will grow with links and examples of published work."],
    ["05 — SKILLS & LEARNING","05 — SKILLS & LEARNING"],["المهارات والتعلم","Skills & Learning"],
    ["أميّز بين الأدوات التي استخدمتها في مشاريعي والمجالات التي أتعلمها حالياً.","A distinction between tools I have used in projects and areas I am currently learning."],
    ["استخدمتها في المشاريع","Used in Projects"],["تقنيات استخدمتها","Technologies I Have Used"],
    ["استخدمت هذه الأدوات لبناء مشاريعي ونشرها، وما زلت أعمل على تطوير مستواي فيها.","I have used these tools to build and deploy my projects, and I continue to improve."],
    ["أتعلم حالياً","Currently Learning"],["مجالات أدرسها","Areas I Am Studying"],
    ["أطوّر هذه المهارات تدريجياً، ولا أقدمها باعتبارها خبرة مهنية مكتملة.","I am developing these skills progressively and do not present them as established professional expertise."],
    ["06 — THE JOURNEY","06 — THE JOURNEY"],["رحلتي","My Journey"],["الآن","Present"],
    ["البناء والتعلم","Building & Learning"],["أطوّر منتجاتي، وأحسّن جودة الكود، وأوثّق ما أتعلمه.","Developing my products, improving code quality, and documenting what I learn."],
    ["الفصل القادم","Next Chapter"],["هندسة البرمجيات والأمن السيبراني","Software Engineering & Cybersecurity"],
    ["أعمّق معرفتي بهندسة البرمجيات والأمن السيبراني من خلال الممارسة الأخلاقية.","Deepening my knowledge of software engineering and cybersecurity through ethical practice."],
    ["07 — MILESTONES","07 — MILESTONES"],["محطات وإنجازات","Milestones & Achievements"],
    ["سجل للأعمال المنجزة، وليس للشهادات أو الاعتمادات المهنية.","A record of completed work, not professional certifications or credentials."],
    ["بناء NEX AI","Building NEX AI"],["تحويل فكرة مساعد ذكي عربي إلى منتج قابل للتطوير.","Turning an Arabic AI assistant concept into an evolving product."],
    ["تطوير STORYK","Developing STORYK"],["بناء تطبيق لمحتوى الحالات السودانية والعربية.","Building an app for Sudanese and Arabic status content."],
    ["نشر محفظتي الشخصية","Publishing My Portfolio"],["إنشاء مساحة لمشاريعي ورحلتي التعليمية ونشرها على الإنترنت.","Creating a home for my projects and learning journey and publishing it online."],
    ["08 — GET IN TOUCH","08 — GET IN TOUCH"],["لنبنِ شيئاً مفيداً.","Let’s Build Something Useful."],
    ["للتعاون التقني أو مناقشة المشاريع، يسعدني التواصل عبر واتساب أو GitHub.","For technical collaboration or project discussions, feel free to reach me on WhatsApp or GitHub."],
    ["راسلني عبر واتساب ↗","Message me on WhatsApp ↗"],["استكشف GitHub الخاص بي ↗","Explore my GitHub ↗"],
    ["واتساب:","WhatsApp:"],["سيُضاف البريد الإلكتروني بعد تحديد عنوان التواصل الذي أريد نشره.","An email address will be added once I choose the contact address to publish."],
    ["صُنع بشغف للتعلم والبناء.","Made with a passion for learning and building."],["العودة إلى الأعلى ↑","Back to Top ↑"],
    ["الصورة الشخصية لمحمد عوض","Mohammed Awad’s profile photo"],
    ["المطور · الكاتب · صانع المحتوى","Developer · Writer · Creator"],
    ["// نبذة عن المطور","// About the developer"],["مستمر في البناء والتعلم","Building and learning continuously"]
  ];

  const arToEn = new Map(pairs);
  const enToAr = new Map(pairs.map(([ar,en]) => [en,ar]));
  const button = document.querySelector("#language-toggle");
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const original = textNodes.map(node => node.nodeValue);
  let currentLanguage = "ar";

  function render(language) {
    const dictionary = language === "ar" ? enToAr : arToEn;
    textNodes.forEach((node, index) => {
      const raw = original[index];
      const trimmed = raw.trim();
      if (!trimmed) return;
      const translated = dictionary.get(trimmed);
      if (translated !== undefined) node.nodeValue = raw.replace(trimmed, translated);
      else node.nodeValue = raw;
    });
    currentLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    if (button) {
      button.textContent = language === "ar" ? "EN" : "عربي";
      button.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }
    if (menuButton) menuButton.textContent = language === "ar" ? "القائمة" : "Menu";
    document.title = language === "ar"
      ? "محمد عوض | مطور وكاتب وصانع محتوى"
      : "Mohammed Awad | Developer, Writer & Creator";
  }

  // Force Arabic on every fresh page load, independent of cached browser state.
  render("ar");
  if (button) button.addEventListener("click", () => {
    render(currentLanguage === "ar" ? "en" : "ar");
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();