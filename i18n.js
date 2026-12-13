// Cambio de idioma ES / EN.
// El español vive en el HTML. Aquí solo va el inglés, por clave:
// - data-i18n="clave" reemplaza el contenido del elemento.
// - data-i18n-attr="atributo:clave;otro:clave" reemplaza atributos (alt, aria-label, placeholder...).
// - data-en="texto en inglés" es para el texto propio de cada perfil (pages/): se escribe en la misma página.
// El idioma elegido se recuerda en el navegador y también se puede forzar con ?lang=en en la URL.
(function () {
  const STORAGE_KEY = "p2p-lang";

  const en = {
    "meta.title": "Prompt to Prosperity | Superintelligence program for entrepreneurs",
    "meta.description": "Prompt to Prosperity is a hands-on superintelligence training program for Honduran entrepreneurs.",
    "meta.communityTitle": "Community | Prompt to Prosperity",
    "meta.communityDescription": "Members and participating businesses of Prompt to Prosperity.",

    "announce.closed": "Applications are closed. Follow us on <a href=\"#redes\">social media</a> for updates.",
    "lang.label": "Language",
    "nav.label": "Main navigation",
    "nav.home": "Go to the home page",
    "nav.program": "Program",
    "nav.stats": "Stats",
    "nav.community": "Community",
    "nav.about": "About us",
    "nav.apply": "Apply now",

    "hero.kicker": "Superintelligence program for entrepreneurs",
    "hero.description": "A hands-on superintelligence training program for Honduran entrepreneurs.",
    "hero.cta": "Explore the program",
    "hero.video": "Watch the overview video",
    "hero.apply": "Apply now",
    "hero.link.stats": "Cohort 1 by the numbers",
    "hero.link.help": "How you can help",
    "hero.link.community": "Participating businesses",

    "program.eyebrow": "The program",
    "program.title": "About the program",
    "program.lead": "Over 10 months, selected participants get hands-on training in superintelligence (SI), digital tools, mentoring, access to local and international experts, and a community of entrepreneurs eager to grow, innovate and make an impact.",
    "program.audience": "It's designed for people who want to put what they learn to work in their own business and make SI a real tool for growing, streamlining operations and opening up new opportunities. The program combines:",
    "program.method.1": "Hands-on and theory-based workshops",
    "program.method.2": "One-on-one mentoring",
    "program.method.3": "Exercises using your own business",
    "program.method.4": "SI implementation",
    "program.method.5": "Networking with other entrepreneurs",
    "program.photo1": "Entrepreneurs working together on their laptops",
    "program.photo2": "Group of entrepreneurs in a working session",
    "program.photoCaption": "More practice than theory: every participant works on their own business.",
    "program.statsLabel": "Program format",
    "program.stat.months.suffix": " months",
    "program.stat.months": "from start to finish",
    "program.stat.inperson": "in-person meetings",
    "program.stat.virtual": "virtual sessions",
    "program.stat.saturdays": "Saturdays",
    "program.stat.schedule": "6 PM EST (in-person meetings: 11 AM EST)",

    "format.sessions.value": "2 hours",
    "format.sessions.title": "Sessions",
    "format.sessions.text": "Each session covers one topic and lasts 2 hours.",
    "format.workshops.value": "3 hours",
    "format.workshops.title": "SI workshops",
    "format.workshops.text": "Each hands-on SI workshop lasts 3 hours.",
    "format.note": "Sessions spend more time on practice than on theory, and every workshop wraps up with a Q&A.",

    "benefits.during": "full",
    "benefits.months": "months",
    "benefits.access": "of access to",
    "benefits.photo": "Entrepreneur reviewing business data",
    "benefits.item.1": "Free subscriptions to <strong>Claude</strong> and <strong>Canva Pro</strong>",
    "benefits.item.2": "Workshops with local and international experts.",
    "benefits.item.3": "One-on-one mentoring with professionals and experts.",
    "benefits.item.4": "Hands-on training in using superintelligence for business.",
    "benefits.item.5": "Networking with other entrepreneurs, professionals and partners.",
    "benefits.item.6": "Additional resources and materials.",
    "benefits.item.7": "A program backed by the U.S. Embassy in Honduras.",
    "benefits.item.8": "Social media exposure for participating businesses.",
    "benefits.extra.1": "Tools for productivity, operations, marketing, branding and data.",
    "benefits.extra.2": "A chance to present your progress and results.",
    "benefits.extra.3": "Official certificate backed by PtP and the U.S. Embassy in Honduras.<small>Certificates are awarded only to participants who meet the program requirements.</small>",
    "benefits.more": "and much more",
    "benefits.less": "show less",

    "curr.eyebrow": "Curriculum",
    "curr.title": "What entrepreneurs will learn",
    "curr.hint": "Hover over or tap a module to see what it covers.",
    "curr.1.lead": "An introduction to SI and the opportunities it offers entrepreneurs.",
    "curr.1.body": "What superintelligence is, how its tools work and where it can add value in the day-to-day of a business.",
    "curr.2.lead": "How to get better results from SI tools.",
    "curr.2.body": "How to write clear prompts, with context and examples, so every answer is useful and ready to apply to the business.",
    "curr.3.lead": "Automating digital content, managing customer data and strengthening brand positioning.",
    "curr.3.body": "Creating posts, campaigns and messages with SI, and building a consistent brand on social media.",
    "curr.4.lead": "Automating and optimizing processes.",
    "curr.4.body": "Spotting repetitive tasks and getting inventory, schedules and processes in order, to free up time to grow the business.",
    "curr.5.lead": "Analyzing information to make better decisions.",
    "curr.5.body": "Using SI to make sense of sales, customers and costs, spot opportunities and make evidence-based decisions.",

    "results.eyebrow": "Results",
    "results.title": "Expected impact",
    "results.lead": "What every participant takes back to their business after completing the program.",
    "results.1": "Higher productivity",
    "results.1.text": "Less time on repetitive tasks and more time to grow the business.",
    "results.2": "Stronger online presence",
    "results.2.text": "Posts, campaigns and a consistent brand on social media.",
    "results.3": "Better customer service",
    "results.3.text": "Clear messages and well-organized customer data for better responses.",
    "results.4": "Smoother, more efficient processes",
    "results.4.text": "Inventory, schedules and tasks organized with the help of SI.",
    "results.5": "Data-driven decisions",
    "results.5.text": "A clear view of sales, customers and costs to spot opportunities.",
    "results.6": "Bilingual materials to reach new markets",
    "results.6.text": "Content in Spanish and English to introduce the business to more customers, in Honduras and abroad.",

    "stats.eyebrow": "By the numbers · Cohort 1",
    "stats.title": "212 applications, 40 selected",
    "stats.lead": "Data from applicants and from the application form for Honduran entrepreneurs.",
    "stats.cohort": "Cohort 1 · Application figures",
    "stats.applied": "people completed an application",
    "stats.selected": "participants selected for the program",
    "stats.gender": "Applications by gender",
    "stats.gender.aria": "132 women (62.3%) and 78 men (36.8%)",
    "stats.women": "132 women",
    "stats.women.pct": "62.3% of applications",
    "stats.men": "78 men",
    "stats.men.pct": "36.8% of applications",
    "stats.tabs": "Statistics",
    "stats.tab.profile": "Applicant profile",
    "stats.tab.selected": "Selected participants",
    "stats.tab.criteria": "How we select",
    "stats.type": "By business type",
    "stats.type.sub": "40 selected participants",
    "stats.type.product": "Products · 67.5%",
    "stats.type.service": "Services · 32.5%",
    "stats.criteria.intro": "What we look for when selecting participants:",
    "stats.criteria.1": "A complete, high-quality application",
    "stats.criteria.2": "Motivation to be part of the program",
    "stats.criteria.3": "A clear level of commitment",
    "stats.criteria.4": "The business's growth potential",
    "stats.criteria.5": "Interest in using SI in their business",
    "stats.criteria.6": "A clear idea of how they will apply what they learn",
    "stats.criteria.7": "A desire to make a positive impact on their community",
    "chart.responses": "212 responses",
    "chart.selectedSub": "40 selected participants",
    "chart.education": "Education level",
    "chart.english": "English level",
    "chart.years": "Years in business",
    "chart.priorSI": "Prior SI knowledge",
    "chart.sector": "By sector",
    "chart.bachelor": "Bachelor's degree",
    "chart.highschool": "High school",
    "chart.master": "Master's degree",
    "chart.technical": "Technical or other",
    "chart.basic": "Basic",
    "chart.intermediate": "Intermediate",
    "chart.advanced": "Advanced",
    "chart.lt1": "Less than 1 year",
    "chart.1to2": "1–2 years",
    "chart.3to5": "3–5 years",
    "chart.gt5": "More than 5 years",
    "chart.noneExpert": "None or expert",
    "chart.food": "Food",
    "chart.services": "Services",
    "chart.retail": "Retail",
    "chart.tourism": "Tourism",
    "chart.crafts": "Crafts",
    "chart.jewelry": "Jewelry",
    "chart.construction": "Construction",
    "chart.other": "Other",

    "ticker.label": "Key figures",
    "ticker.1": "completed applications",
    "ticker.2": "selected entrepreneurs",
    "ticker.3.value": "62.3%",
    "ticker.3": "of applications came from women",
    "ticker.4": "food businesses",
    "ticker.5": "product-based businesses",
    "ticker.6": "months of training",
    "ticker.7": "virtual sessions",
    "ribbon.label": "Featured businesses",

    "why.eyebrow": "Why we do it",
    "why.title": "The digital divide in entrepreneurship",
    "why.lead": "Many entrepreneurs already know about superintelligence, but few manage to turn it into an advantage for their business. These are the barriers we want to help them overcome:",
    "why.1.title": "They wear many hats.",
    "why.1.text": "They sell, serve customers, make their products and keep the books, which leaves little time to learn new tools.",
    "why.2.title": "They lack specialized technical support.",
    "why.2.text": "They rarely have someone to show them how to apply technology to their particular business.",
    "why.3.title": "They only scratch the surface of SI.",
    "why.3.text": "They use it for one-off tasks, like drafting a message, without tapping into everything it can do for their business.",
    "why.4.title": "They don't build SI into their business processes.",
    "why.4.text": "Without a method, what they learn doesn't turn into more sales, time saved or better decisions.",
    "why.solution.eyebrow": "Our solution",
    "why.solution.text": "We equip Honduran entrepreneurs with practical superintelligence skills to boost their productivity, improve their online presence, manage their businesses more efficiently and create more opportunities for economic growth.",
    "why.solution.1": "Specialized workshops",
    "why.solution.2": "Mentoring",
    "why.solution.3": "SI labs",

    "alliance.eyebrow": "Institutional partners",
    "alliance.title": "Backed by organizations you can trust.",
    "alliance.flag": "Flag of the United States",
    "alliance.embassy": "U.S. Embassy in Tegucigalpa",
    "alliance.partners": "In partnership with",
    "alliance.funding": "Funded by the U.S. Department of State through the Alumni Engagement Innovation Fund (AEIF).",
    "alliance.chip.1": "★ U.S. Embassy in Honduras · Program Sponsor",
    "alliance.chip.2": "★ U.S. Department of State · Alumni Engagement Innovation Fund (AEIF) · Program Funder",
    "alliance.chip.3": "Asociación Despierta Honduras (ADH) · Strategic Partner",
    "alliance.chip.4": "Banco Atlántida · Strategic Partner",
    "alliance.chip.5": "#ExchangeAlumni · Fulbright – Banco Atlántida",

    "apply.eyebrow": "Applications open",
    "apply.title": "Apply to Prompt to Prosperity with your business",
    "apply.text": "Check off the requirements you meet, then apply with your business. Selected participants also join a community of entrepreneurs who learn and grow together.",
    "apply.actions": "Application links",
    "apply.community": "Community",
    "apply.check": "Application requirements",
    "apply.req.1": "Be an entrepreneur with a business that is currently up and running",
    "apply.req.2": "Be highly motivated to learn, innovate and strengthen your business",
    "apply.req.3": "Have basic English skills (A1 or higher)",
    "apply.req.4": "Have access to a computer and a reliable internet connection",
    "apply.req.5": "Be available for all 10 months of the program",
    "apply.req.6": "Commit to completing at least 90% of the sessions, activities and assignments",
    "apply.req.7": "Be genuinely interested in using what you learn to strengthen your business and make a positive impact on your community",
    "apply.status": "{checked} of {total} requirements met",
    "apply.ready": "You meet all the requirements! You can apply now.",

    "help.eyebrow": "Join the movement",
    "help.title": "How you can help",
    "help.lead": "The program grows with every person and organization that joins. Choose the way to help that suits you best.",
    "help.big1.badge": "Next round of applications",
    "help.big1.title": "Be the first to know",
    "help.big1.text": "Follow us on social media to find out when applications open again, and share the news with entrepreneurs you know.",
    "help.big1.cta": "Follow @prompttoprosperity →",
    "help.big2.badge": "Community · Cohort 1",
    "help.big2.title": "Support the participating businesses",
    "help.big2.text": "Get to know the entrepreneurs in the program and choose their products and services. Every purchase is a way to show your support.",
    "help.big2.cta": "See the businesses →",
    "help.options": "More ways to get involved",
    "help.1.title": "Become a mentor",
    "help.1.text": "Guide an entrepreneur one-on-one and share what has worked for you.",
    "help.2.title": "Lead a workshop",
    "help.2.text": "Know marketing, finance, data or technology? Lead a hands-on session for the cohort.",
    "help.3.title": "Donate tools or licenses",
    "help.3.text": "Subscriptions, software or credits entrepreneurs can use every day.",
    "help.4.title": "Offer a space",
    "help.4.text": "Provide a venue for in-person meetings, fairs or work sessions.",
    "help.5.title": "Open doors to new markets",
    "help.5.text": "Connect the businesses with customers, distributors, trade fairs or buyers.",
    "help.6.title": "Offer pro bono services",
    "help.6.text": "Legal, accounting, design or photography support to strengthen the businesses.",
    "help.7.title": "Sponsor the next cohort",
    "help.7.text": "Companies and organizations can fund spots, materials or program events.",
    "help.8.title": "Spread the word",
    "help.8.text": "Recommend us on LinkedIn and your other networks so more potential partners can see our impact.",
    "help.org": "Do you represent an organization? Email us at <a href=\"mailto:prompttoprosperity@gmail.com\">prompttoprosperity@gmail.com</a> →",
    "help.mail.mentor": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20be%20a%20mentor",
    "help.mail.workshop": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20lead%20a%20workshop",
    "help.mail.tools": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20donate%20tools",
    "help.mail.space": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20offer%20a%20space",
    "help.mail.markets": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20help%20open%20new%20markets",
    "help.mail.probono": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20offer%20pro%20bono%20services",
    "help.mail.sponsor": "mailto:prompttoprosperity@gmail.com?subject=I%20want%20to%20sponsor%20the%20program",

    "footer.text": "A hands-on superintelligence training program for Honduran entrepreneurs.",
    "footer.social": "Follow us:",
    "video.close": "Close video",
    "video.label": "Prompt to Prosperity overview video",

    "bot.region": "Frequently asked questions",
    "bot.panel": "Prompty, FAQ assistant",
    "bot.title": "At your service!",
    "bot.close": "Close chat",
    "bot.inputLabel": "Type your question",
    "bot.placeholder": "Type your question...",
    "bot.send": "Send",
    "bot.note": "Automated answers based on our frequently asked questions.",
    "bot.open": "Open Prompty",
    "bot.greeting": "Hi! I'm Prompty, the Prompt to Prosperity assistant. Choose a question below or type your own.",
    "bot.fallback": "I don't have an answer for that yet. Try one of the suggested questions or email us at prompttoprosperity@gmail.com.",
    "bot.related": "Related questions:",

    "community.title": "Members and participating businesses",
    "community.members": "Members",
    "community.businesses": "Businesses",
    "community.membersList": "Member list",
    "community.businessList": "Business list",
    "community.filters": "Business filters",
    "community.generation": "Cohort",
    "community.category": "Category",
    "community.all": "All",
    "community.viewProfile": "View {name}'s profile",
    "community.logo": "{name} logo",
    "community.photo": "{name} photo preview",

    "profile.back": "Back to community",
    "profile.member": "Member",
    "profile.business": "Business",
    "profile.bio": "Bio",
    "profile.bioSoon": "Bio coming soon.",
    "profile.about": "About the business",
    "profile.facts": "Key facts",
    "profile.role": "Role",
    "profile.area": "Focus area",
    "profile.industry": "Industry",
    "profile.location": "Location",
    "profile.generation": "Cohort",
    "profile.website": "Website"
  };

  const esContent = new WeakMap();
  const esAttrs = new WeakMap();
  const listeners = [];
  let lang = "es";

  function readInitialLang() {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");

    if (fromUrl === "en" || fromUrl === "es") {
      return fromUrl;
    }

    try {
      return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "es";
    } catch (error) {
      return "es";
    }
  }

  // Devuelve el texto en el idioma activo; en español usa el texto que recibe.
  function t(key, spanish) {
    return lang === "en" && Object.prototype.hasOwnProperty.call(en, key) ? en[key] : spanish;
  }

  function apply(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((element) => {
      if (!esContent.has(element)) {
        esContent.set(element, element.innerHTML);
      }

      element.innerHTML = t(element.dataset.i18n, esContent.get(element));
    });

    root.querySelectorAll("[data-en]:not(meta)").forEach((element) => {
      if (!esContent.has(element)) {
        esContent.set(element, element.textContent);
      }

      element.textContent = lang === "en" ? element.dataset.en : esContent.get(element);
    });

    root.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      if (!esAttrs.has(element)) {
        esAttrs.set(element, {});
      }

      const saved = esAttrs.get(element);

      element.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attribute, key] = pair.split(":").map((part) => part.trim());

        if (!attribute || !key) {
          return;
        }

        if (!(attribute in saved)) {
          saved[attribute] = element.getAttribute(attribute) || "";
        }

        element.setAttribute(attribute, t(key, saved[attribute]));
      });
    });

    // Textos para lectores de pantalla que se repiten en todas las páginas.
    root.querySelectorAll(".social-link[aria-label], .profile-photo img[alt]").forEach((element) => {
      const attribute = element.matches("img") ? "alt" : "aria-label";

      if (!esAttrs.has(element)) {
        esAttrs.set(element, { [attribute]: element.getAttribute(attribute) });
      }

      const spanish = esAttrs.get(element)[attribute];
      const english = spanish
        .replace(/^Logo de (.+)$/, "$1 logo")
        .replace(/^Correo de (.+)$/, "Email $1")
        .replace(/^(\S+) de (Prompt to Prosperity)$/, "$2 on $1");

      element.setAttribute(attribute, lang === "en" ? english : spanish);
    });

    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "es";

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Sin almacenamiento el cambio sigue funcionando en esta visita.
    }

    apply();
    listeners.forEach((callback) => callback(lang));
  }

  lang = readInitialLang();

  window.i18n = {
    get lang() {
      return lang;
    },
    t,
    apply,
    setLang,
    onChange(callback) {
      listeners.push(callback);
    }
  };

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });

  apply();
})();
