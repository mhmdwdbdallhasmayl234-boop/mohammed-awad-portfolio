(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }));
  }
  const translations = new Map({
    "أنا محمد عوض، طالب تقنية معلومات ومطوّر وصانع أفكار. أتعلم بالبناء، وأطوّر نفسي بمشاريع حقيقية.": "I’m Mohammed Awad, an IT student, developer, and builder of ideas. I learn by creating and improving through real projects.","تجاوز إلى المحتوى":"Skip to content","القائمة":"Menu","من أنا":"About","مشاريعي":"Projects","كتاباتي":"Writing","صناعة المحتوى":"Content Creation","مهاراتي":"Skills","رحلتي":"Journey","إنجازاتي":"Milestones","تواصل":"Contact","طالب تقنية معلومات · مطور · كاتب · صانع محتوى":"IT Student · Developer · Writer · Content Creator","أبني اليوم،":"Building Today,","لأصنع أثر الغد.":"Creating Tomorrow’s Impact.","أنا محمد عوض؛ طالب تقنية معلومات ومطور وكاتب وصانع محتوى. أجمع بين شغفي بالتقنية والبرمجة، وحبي للكتابة وصناعة محتوى يلامس الناس. أشارك هنا مشاريعي وأفكاري وأعمالي الإبداعية وما أتعلمه في رحلتي.":"I’m Mohammed Awad, an IT student, developer, writer, and content creator. I bring together technology, programming, writing, and meaningful storytelling. This portfolio showcases my projects, ideas, creative work, and learning journey.","استكشف مشاريعي":"Explore Projects","تعرف عليّ":"About Me","مستمر في البناء والتعلم":"Always Building & Learning","01 — ABOUT":"01 — ABOUT","من أنا؟":"Who I Am","أؤمن أن البرمجة ليست كتابة شيفرة فقط؛ بل فهم مشكلة، وتصميم حل، ثم تحسينه باستمرار.":"I believe programming is more than writing code: it is understanding a problem, designing a solution, and improving it continuously.","أنا طالب تقنية معلومات ومطوّر في بداية مساري العملي. أتعلم من خلال بناء منتجات رقمية حقيقية، من الفكرة والتصميم إلى التطوير والنشر. إلى جانب التقنية، أكتب وأصنع محتوى يطرح الأفكار ويقرّب المعرفة من الناس. أؤمن بالتعلّم المستمر، والعمل المتقن، والوضوح بشأن ما أنجزته وما زلت أتعلمه.":"I am an IT student and an early-career developer. I learn by building real digital products, from idea and design to development and deployment. Alongside technology, I write and create content that shares ideas and connects with people. I value continuous learning, thoughtful work, and honesty about what I have achieved and what I am still learning.","02 — SELECTED WORK":"02 — SELECTED WORK","مشاريع أبنيها":"Selected Projects","منتجات بدأت من فكرة، وأعمل على تطويرها وتحسينها.":"Products that started as ideas and continue to evolve.","تفاصيل المشروع ↗":"Project Details ↗","المستودع ↗":"Repository ↗","03 — WRITING":"03 — WRITING","الكتابة":"Writing","الكتابة مساحة أعبّر فيها عن الأفكار وأناقش القضايا والموضوعات التي تستحق التأمل.":"Writing is where I explore ideas and discuss topics worth thinking about.","مقالات ونصوص":"Articles & Essays","أهتم بكتابة النصوص والمقالات بأسلوب واضح وقريب من القارئ.":"I write articles and pieces in a clear, accessible style.","قضايا المجتمع":"Community Topics","أكتب حول موضوعات تهم المجتمع السوداني، وأحاول أن أطرح الأسئلة وأفتح مساحة للحوار.":"I write about issues that matter to Sudanese society, raising questions and opening space for dialogue.","ستُضاف نماذج مختارة من كتاباتي هنا عند تجهيزها للنشر.":"Selected writing samples will appear here as they are ready.","04 — CONTENT CREATION":"04 — CONTENT CREATION","أعمل على تطوير حضوري كصانع محتوى، من الفكرة إلى صياغة الرسالة وتقديمها للجمهور.":"I am developing my voice as a content creator, from shaping an idea to communicating it to an audience.","أفكار ورسائل":"Ideas & Messages","تطوير أفكار لمنشورات ومحتوى يثير الاهتمام ويشجع على التفاعل.":"Developing ideas for posts and content that spark interest and engagement.","محتوى رقمي":"Digital Content","صياغة ونشر محتوى عبر المنصات الرقمية، مع الاهتمام باللغة والرسالة والجمهور.":"Creating and publishing digital content with care for language, message, and audience.","هذه المحفظة ستُحدّث تدريجياً بإضافة روابط ونماذج من الأعمال المنشورة.":"This portfolio will grow with links and examples of published work.","05 — SKILLS & LEARNING":"05 — SKILLS & LEARNING","المهارات والتعلّم":"Skills & Learning","أفصل بين التقنيات التي تعاملت معها في مشاريعي والمجالات التي أعمل على تعلّمها.":"A distinction between tools I have used in projects and areas I am currently learning.","تطبيق عملي في المشاريع":"Used in Projects","تقنيات استخدمتها":"Technologies I Have Used","استخدمت هذه الأدوات في بناء ونشر مشاريعي، وما زلت أطور مستواي فيها.":"I have used these tools to build and deploy my projects, and I continue to improve.","قيد التعلّم والتطوير":"Currently Learning","مجالات أدرسها":"Areas I Am Studying","أتعلم هذه المجالات تدريجياً، ولا أقدمها باعتبارها خبرة احترافية مكتملة.":"I am developing these skills progressively and do not present them as established professional expertise.","06 — THE JOURNEY":"06 — THE JOURNEY","رحلتي التقنية":"My Journey","الآن":"Present","أبني وأتعلم":"Building & Learning","تطوير منتجاتي، وتحسين جودة الكود، وتوثيق ما أتعلمه خطوة بخطوة.":"Developing my products, improving code quality, and documenting what I learn.","المرحلة القادمة":"Next Chapter","هندسة البرمجيات والأمن":"Software Engineering & Security","تعميق فهمي لهندسة البرمجيات وأساسيات الأمن السيبراني والتدرب في بيئات قانونية.":"Deepening my knowledge of software engineering and cybersecurity through ethical practice.","07 — MILESTONES":"07 — MILESTONES","محطات وإنجازات":"Milestones & Achievements","محطات مرتبطة بأعمال تم تنفيذها فعلياً، وليست شهادات أو اعتمادات مهنية.":"A record of completed work, not professional certifications or credentials.","بناء NEX AI":"Building NEX AI","تحويل فكرة مساعد عربي إلى مشروع تقني قابل للتطوير.":"Turning an Arabic AI assistant concept into an evolving product.","تطوير STORYK":"Developing STORYK","العمل على تطبيق للحالات والمحتوى السوداني والعربي.":"Building an app for Sudanese and Arabic status content.","نشر المحفظة الشخصية":"Publishing My Portfolio","إنشاء موقع لتوثيق المشاريع ومسار التعلم ونشره عبر GitHub Pages.":"Creating a home for my projects and learning journey and publishing it online.","08 — GET IN TOUCH":"08 — GET IN TOUCH","لنبنِ شيئاً مفيداً.":"Let’s Build Something Useful.","للتعاون التقني أو مناقشة الأفكار والمشاريع، يسعدني التواصل معك عبر واتساب أو GitHub.":"For technical collaboration or project discussions, feel free to reach me on WhatsApp or GitHub.","راسلني على واتساب ↗":"Message me on WhatsApp ↗","تابع أعمالي على GitHub ↗":"Explore my GitHub ↗","العودة للأعلى ↑":"Back to Top ↑","صُنع بشغف للتعلم والبناء.":"Built with a passion for learning and creating."});
  const languageButton = document.querySelector("#language-toggle");
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  const englishOriginal = textNodes.map(node => node.nodeValue);
  const arabicTranslations = new Map(
    [...translations.entries()].map(([arabic, english]) => [english, arabic])
  );
  let english = false;

  // The page content is authored in English; render Arabic by default.
  textNodes.forEach((node, index) => {
    const raw = englishOriginal[index];
    const trimmed = raw.trim();
    if (!trimmed) return;
    const arabic = arabicTranslations.get(trimmed);
    if (arabic) node.nodeValue = raw.replace(trimmed, arabic);
  });

  if (languageButton) {
    languageButton.textContent = "EN";
    languageButton.setAttribute("aria-label", "Switch to English");
    languageButton.addEventListener("click", () => {
      english = !english;
      textNodes.forEach((node, index) => {
        const raw = englishOriginal[index];
        const trimmed = raw.trim();
        if (!trimmed) return;
        if (english) {
          node.nodeValue = raw;
        } else {
          const arabic = arabicTranslations.get(trimmed);
          node.nodeValue = arabic ? raw.replace(trimmed, arabic) : raw;
        }
      });
      document.documentElement.lang = english ? "en" : "ar";
      document.documentElement.dir = english ? "ltr" : "rtl";
      languageButton.textContent = english ? "عربي" : "EN";
      languageButton.setAttribute("aria-label", english ? "Switch to Arabic" : "Switch to English");
      document.title = english
        ? "Mohammed Awad | Developer, Writer & Creator"
        : "محمد عوض | مطور وكاتب وصانع محتوى";
      if (toggle) toggle.textContent = english ? "Menu" : "القائمة";
    });
  }
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();