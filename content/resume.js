/*
 * Your resume. The Resume page renders it, and the chatbot answers from it.
 * Text fields take a string or { en, he }; list fields take an array or
 * { en: [...], he: [...] }. A highlight is a string, or { title, text } for a
 * bold lead-in.
 *
 * Kept in step with public/Ori_Basson_CV.pdf (the "Download resume" file).
 * When the PDF changes, update this file too so the page and the chatbot match.
 */
export default {
  summary: {
    en: 'AI Solution Engineer building production voice and chat agents end to end: conversation and system prompt architecture, tool and function calling layers, API and CRM integrations, and the evaluation pipelines that keep agents reliable in front of real customers. I own solutions from business requirement to live traffic, writing agent tooling in TypeScript and the data and automation layer in Python, PowerShell and SQL.\n\nI came into AI from running the operation itself. Before building agents for insurance claims, I supervised the call center they now support, so I know which calls cost the most, where customers drop off, which steps a regulator cares about and what an agent must never decide alone. That grounding lets me sit with business owners, turn a vague request into a scoped agent with clear success metrics and explicit failure boundaries, and pick the flows where automation returns value instead of the ones that simply demo well.',
    he: 'בנייה מקצה לקצה של סוכני קול וצ׳אט בפרודקשן: ארכיטקטורת שיחה ו-system prompts, שכבות tool ו-function calling, אינטגרציות API ו-CRM, ותהליכי ההערכה (evals) ששומרים על אמינות הסוכנים מול לקוחות אמיתיים. אחריות על הפתרון מהדרישה העסקית ועד תעבורה חיה: כלים לסוכנים ב-TypeScript, ושכבת הנתונים והאוטומציה ב-Python, ‏PowerShell ו-SQL.\n\nהדרך ל-AI עברה דרך התפעול עצמו. לפני בניית הסוכנים לתביעות ביטוח הגיע הפיקוח על המוקד שהם תומכים בו היום, ומשם ההיכרות עם השיחות שעולות הכי הרבה, הנקודות שבהן לקוחות נושרים, השלבים שחשובים לרגולטור ומה שסוכן לעולם לא צריך להחליט לבד. הרקע הזה מאפשר לשבת עם בעלי העסק, להפוך בקשה כללית לסוכן מוגדר עם מדדי הצלחה ברורים וגבולות כשל מפורשים, ולבחור את התהליכים שבהם אוטומציה באמת מחזירה ערך ולא רק נראית טוב בהדגמה.',
  },

  experience: [
    {
      company: { en: 'jeen.ai (Jeen Talk)', he: 'jeen.ai ‏(Jeen Talk)' },
      role: { en: 'AI Solution Engineer', he: 'הנדסת פתרונות AI' },
      start: '2026',
      end: '',
      summary: {
        en: 'Building production voice agents on Jeen Talk, from conversation design to live customer calls.',
        he: 'בניית סוכנים קוליים בפרודקשן על פלטפורמת Jeen Talk, מעיצוב השיחה ועד שיחות חיות עם לקוחות.',
      },
      highlights: {
        en: [
          'Design and build voice agents end to end: conversation flows, system prompts, tool and function calling, and the integrations behind them.',
          'Turn customer workflows into scoped agent flows with input validation, clear failure boundaries, and human handoff where the agent should not decide alone.',
          'Test and iterate on real calls, reviewing transcripts and edge cases to keep agent behavior reliable in production.',
        ],
        he: [
          'תכנון ובנייה של סוכנים קוליים מקצה לקצה: זרימות שיחה, system prompts, ‏tool ו-function calling, והאינטגרציות שמאחוריהם.',
          'הפיכת תהליכי עבודה של לקוחות לזרימות סוכן מוגדרות, עם ולידציה של קלט, גבולות כשל ברורים והעברה לנציג אנושי במקומות שבהם הסוכן לא צריך להחליט לבד.',
          'בדיקה ושיפור על שיחות אמיתיות, כולל מעבר על תמלולים ומקרי קצה, כדי לשמור על התנהגות אמינה של הסוכן בפרודקשן.',
        ],
      },
      tech: ['Voice agents', 'Function calling', 'System prompts', 'Integrations'],
    },
    {
      company: { en: 'Libra Insurance', he: 'ליברה ביטוח' },
      role: { en: 'AI Project Management + AI Engineering', he: 'ניהול פרויקטי AI והנדסת AI' },
      start: '2024',
      end: '2026',
      summary: {
        en: 'Built and operated the company\'s production AI agent platform: Hebrew voice and chat agents wired directly into core insurance systems and serving live customer traffic.',
        he: 'בנייה ותפעול של פלטפורמת סוכני ה-AI של החברה בפרודקשן: סוכני קול וצ׳אט בעברית שמחוברים ישירות למערכות הליבה של הביטוח ומשרתים תעבורת לקוחות חיה.',
      },
      highlights: {
        en: [
          { title: 'Enterprise multi-agent systems', text: 'Designed and shipped them on Wonderful\'s agent platform and directly on enterprise LLM APIs, owning system prompt architecture, multi-step reasoning flows, cross-turn state management and graceful handling of edge cases and model failure modes.' },
          { title: 'Platform partnership', text: 'Partnered directly with Wonderful to productionize agents on their platform, feeding live insurance requirements back into it, and built other agents outside it where the use case needed full control over the stack.' },
          { title: 'Custom agent tools', text: 'Wrote them in TypeScript with function calling, live CRM reads and writes, customer authentication flows and persistent key-value state across conversations.' },
          { title: 'Automated evaluation pipelines', text: 'LLM-based classifiers with structured Hebrew tagging rubrics, transcript scoring and quality dashboards used by business teams to monitor performance at scale.' },
          { title: 'API reverse engineering', text: 'Turned undocumented CRM APIs, captured from network traffic, into full specifications and importable Postman collections, unblocking integrations the vendor did not expose.' },
          { title: 'Data and automation', text: 'Developed SQL against the core policy database for agent data access, reconciliation reporting and production data fixes, and automated recurring operational work in Python and PowerShell, including policy renewal processing and secure SFTP pipelines to Ministry of Finance systems.' },
          { title: 'Production debugging', text: 'Debugged incidents across the stack, including WebSocket audio streaming failures between the recording service and the ASR provider, and call data discrepancies between agent logs and call center reporting.' },
          { title: 'Roadmap ownership', text: 'Mapped call and claim workflows with business stakeholders, ranked candidates by volume, cost and automation feasibility, and defined success metrics and human-in-the-loop boundaries before development started.' },
          { title: 'Pilot to production', text: 'Acted as the translation layer between operations, compliance and engineering, and drove agents from pilot through pre-production testing to live customer traffic with development, IT, cybersecurity, SOC and operations teams.' },
        ],
        he: [
          { title: 'מערכות Multi-Agent ארגוניות', text: 'תכנון והעלאה לאוויר על פלטפורמת הסוכנים של Wonderful וישירות מעל ממשקי LLM ארגוניים, עם אחריות על ארכיטקטורת ה-system prompts, זרימות חשיבה רב-שלביות, ניהול state בין תורות בשיחה וטיפול חלק במקרי קצה ובכשלים של המודל.' },
          { title: 'שותפות עם הפלטפורמה', text: 'עבודה ישירה עם Wonderful על העלאת סוכנים לפרודקשן בפלטפורמה שלהם, תוך העברת דרישות ביטוח אמיתיות בחזרה לפלטפורמה, ובניית סוכנים אחרים מחוץ לה כשהשימוש דרש שליטה מלאה ב-stack.' },
          { title: 'כלים ייעודיים לסוכנים', text: 'פיתוח ב-TypeScript עם function calling, קריאה וכתיבה חיות ב-CRM, תהליכי אימות לקוחות ושמירת state מסוג key-value בין שיחות.' },
          { title: 'תהליכי הערכה אוטומטיים', text: 'מסווגים מבוססי LLM עם רובריקות תיוג מובנות בעברית, ניקוד תמלולים ודשבורדים של איכות שצוותי העסק משתמשים בהם כדי לעקוב אחרי הביצועים בהיקף גדול.' },
          { title: 'הנדסה לאחור של APIs', text: 'פענוח APIs לא מתועדים של ה-CRM מתוך תעבורת רשת לכדי מפרטים מלאים ו-Postman collections, שפתחו אינטגרציות שהספק לא חשף.' },
          { title: 'נתונים ואוטומציה', text: 'פיתוח SQL מול מסד הנתונים של הפוליסות לגישת הסוכנים לנתונים, דוחות התאמה ותיקוני נתונים בפרודקשן, ואוטומציה של עבודה תפעולית חוזרת ב-Python וב-PowerShell, כולל עיבוד חידושי פוליסות ותהליכי SFTP מאובטחים למערכות משרד האוצר.' },
          { title: 'דיבאג תקלות פרודקשן', text: 'פתרון תקלות לאורך כל ה-stack, כולל כשלים בהזרמת אודיו ב-WebSocket בין שירות ההקלטה לספק ה-ASR, ופערים בנתוני השיחות בין לוגים של הסוכנים לדיווחי המוקד.' },
          { title: 'בעלות על ה-Roadmap', text: 'מיפוי תהליכי שיחות ותביעות יחד עם בעלי העניין העסקיים, דירוג מועמדים לפי נפח, עלות והיתכנות לאוטומציה, והגדרת מדדי הצלחה וגבולות human-in-the-loop לפני תחילת הפיתוח.' },
          { title: 'מפיילוט לפרודקשן', text: 'גשר בין התפעול, הציות והפיתוח, והובלת סוכנים מפיילוט דרך בדיקות טרום-פרודקשן ועד תעבורת לקוחות חיה, יחד עם צוותי פיתוח, IT, סייבר, SOC ותפעול.' },
        ],
      },
      tech: ['TypeScript', 'Python', 'SQL', 'PowerShell', 'Function calling', 'CRM', 'Postman', 'Wonderful'],
    },
    {
      company: { en: 'Libra Insurance', he: 'ליברה ביטוח' },
      role: { en: 'Claims Call Center Shift Supervisor', he: 'ניהול משמרת במוקד שירות תביעות' },
      start: '2023',
      end: '2024',
      summary: {
        en: 'The operational foundation behind every agent above. I supervised the workflow that the AI platform now automates.',
        he: 'הבסיס התפעולי שמאחורי כל הסוכנים שלמעלה: פיקוח על תהליך העבודה שפלטפורמת ה-AI מבצעת היום אוטומטית.',
      },
      highlights: {
        en: [
          'Ran daily claims call center operations, trained representatives and handled escalated customer cases.',
          'Learned the claim lifecycle, the regulatory constraints and the real failure points from inside the process, which is why the agents I build fit the way the business actually operates rather than an idealized flow chart.',
          'Worked directly with operations and claims teams, which later shortened requirement gathering and made agent adoption easier internally.',
        ],
        he: [
          'ניהול התפעול היומי של מוקד התביעות, הכשרת נציגים וטיפול בפניות לקוחות שהוסלמו.',
          'היכרות מבפנים עם מחזור החיים של תביעה, המגבלות הרגולטוריות ונקודות הכשל האמיתיות, ובזכותה הסוכנים מתאימים לאופן שבו העסק עובד בפועל ולא לתרשים זרימה אידיאלי.',
          'עבודה ישירה עם צוותי התפעול והתביעות, שקיצרה בהמשך את איסוף הדרישות והקלה על אימוץ הסוכנים בארגון.',
        ],
      },
    },
    {
      company: { en: 'Military Service (IDF)', he: 'שירות צבאי (צה״ל)' },
      role: { en: 'Network Administrator', he: 'ניהול רשתות' },
      start: '2023',
      end: '2023',
      highlights: {
        en: [
          'Active Directory administration, user provisioning and permission management.',
          'Installation and configuration of Cisco network equipment, telephony systems, meeting rooms and end user workstations.',
        ],
        he: [
          'ניהול Active Directory, הקמת משתמשים וניהול הרשאות.',
          'התקנה והגדרה של ציוד רשת Cisco, מערכות טלפוניה, חדרי ישיבות ועמדות קצה.',
        ],
      },
    },
  ],

  education: [
    {
      degree: { en: 'Cybersecurity Implementation, Professional Certification', he: 'הסמכה מקצועית ביישום סייבר' },
      school: { en: 'Kernelios College', he: 'מכללת Kernelios' },
      location: { en: 'Israel', he: 'ישראל' },
      details: {
        en: 'Network security architecture, segmentation and traffic filtering, endpoint hardening, log analysis, and identity and access management including Active Directory security policy and GPO hardening.',
        he: 'ארכיטקטורת אבטחת רשתות, סגמנטציה וסינון תעבורה, הקשחת עמדות קצה, ניתוח לוגים וניהול זהויות והרשאות, כולל מדיניות אבטחה ב-Active Directory והקשחת GPO.',
      },
    },
  ],

  skills: [
    { group: { en: 'Agents', he: 'סוכנים' }, items: ['Agent Architecture', 'Tool & Function Calling Design', 'Multi-Agent Orchestration', 'Voice & Chat Agents', 'MCP'] },
    { group: { en: 'Prompting', he: 'פרומפטים' }, items: ['System Prompt Engineering', 'Multi-Step Reasoning Flows', 'Structured Output', 'Edge Case Handling'] },
    { group: { en: 'Evaluation', he: 'הערכה ואיכות' }, items: ['LLM-as-Judge Classifiers', 'Tagging Rubrics', 'Transcript Analysis', 'Quality Dashboards', 'Regression Testing'] },
    {
      group: { en: 'Business', he: 'עסקי' },
      items: {
        en: ['Requirement Discovery', 'Scoping & Success Metrics', 'Impact & ROI Prioritization', 'Human-in-the-Loop Design'],
        he: ['איסוף דרישות מול בעלי עניין', 'הגדרת היקף ומדדי הצלחה', 'תעדוף לפי השפעה ו-ROI', 'תכנון Human-in-the-Loop'],
      },
    },
    {
      group: { en: 'Domain', he: 'תחום' },
      items: {
        en: ['Insurance Claims Lifecycle', 'Call Center Operations', 'CRM Process Design', 'Compliance & Regulatory Constraints'],
        he: ['מחזור החיים של תביעת ביטוח', 'תפעול מוקד שירות', 'תכנון תהליכי CRM', 'ציות ומגבלות רגולטוריות'],
      },
    },
    { group: { en: 'Languages', he: 'שפות תכנות' }, items: ['Python', 'TypeScript', 'SQL', 'PowerShell', 'Bash'] },
    { group: { en: 'APIs & Data', he: 'APIs ונתונים' }, items: ['REST Integration', 'Postman', 'Network Trace Analysis', 'SQL Server', 'Reporting Pipelines'] },
    { group: { en: 'Tooling', he: 'כלי עבודה' }, items: ['Git', 'Claude Code'] },
    { group: { en: 'Platforms', he: 'פלטפורמות' }, items: ['Windows Server', 'Active Directory & GPO', 'IIS (reverse proxy, CORS)', 'Microsoft 365', 'Microsoft Graph API', 'SFTP Automation'] },
    { group: { en: 'Security', he: 'אבטחה' }, items: ['Network Hardening', 'Firewall Configuration', 'Endpoint Protection'] },
  ],

  languages: [
    { name: { en: 'Hebrew', he: 'עברית' }, level: { en: 'Native', he: 'שפת אם' } },
    { name: { en: 'English', he: 'אנגלית' }, level: { en: 'Professional working proficiency', he: 'רמה מקצועית' } },
  ],

  // { name, issuer, year, url }
  certifications: [],
};
