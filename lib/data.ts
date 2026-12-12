const publicAsset = (path: string) => `${process.env.NODE_ENV === 'production' ? '/CW_project_Resume-Web-Page' : ''}${path}`;

export type ProjectCategory = 'All' | 'Web' | 'AI & Data' | 'Automation' | 'Systems' | 'Game' | 'Research';

export type Project = {
  id: number;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  detail: string;
  stack: string[];
  accent: string;
  visual: string;
  image: string;
  year: string;
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const githubProfile = {
  name: 'Amirhossein Rezaaie',
  username: 'AmirHosseinRezaaie',
  url: 'https://github.com/AmirHosseinRezaaie',
  bio: 'Computer Engineering Student Iran University of Science and Technology · Building side projects & looking for internships',
  location: 'Tehran, Iran',
  publicRepos: 16,
};

export const resumeUrl = publicAsset('/AmirHossein_Rezaaie_Resume.pdf');

export const projects: Project[] = [
  {
    id: 1, title: 'تحلیل احساسات نظرات چندزبانه', category: 'AI & Data', year: '2026',
    description: 'یک مسیر کامل از جمع‌آوری دیدگاه‌های فارسی و انگلیسی تا پیش‌پردازش متن، آموزش مدل‌های یادگیری ماشین و ساخت آزمایشگاه تعاملی برای بررسی نتیجه‌ی تحلیل.',
    detail: 'برای این پروژه داده‌ی نظرات را از دیجی‌کالا، باسلام، طاقچه و Trustpilot جمع‌آوری و ساختاردهی کردم. متن‌ها را با ابزارهای NLP فارسی پاک‌سازی کردم، با TF-IDF به ویژگی‌های عددی تبدیل کردم و مدل‌های Multinomial Naive Bayes، Logistic Regression و Linear SVM را آموزش دادم و مقایسه کردم. در کنار پایپ‌لاین پایتون، یک رابط Next.js ساختم تا مراحل کار و پیش‌بینی متن را به‌شکل تعاملی نمایش بدهم. نتایج آزمایش‌ها بسته به مجموعه‌داده متفاوت‌اند و در README مخزن ثبت شده‌اند.',
    stack: ['Python', 'Web Scraping', 'Hazm', 'NLP', 'TF-IDF', 'scikit-learn', 'Next.js', 'React'],
    accent: '#a7f3d0', visual: 'signal', image: '/project-sentiment-live.png', featured: true,
    repoUrl: 'https://github.com/AmirHosseinRezaaie/Sentiment-Analysis-Reviews', liveUrl: 'https://amirhosseinrezaaie.github.io/Sentiment-Analysis-Reviews/',
  },
  {
    id: 2, title: 'سامانه مدیریت ساختمان BuildingHub', category: 'Web', year: '2026',
    description: 'طراحی یک پلتفرم فارسی و راست‌چین برای مدیریت امور ساختمان، ارتباط مدیر و ساکنان، واحدها، شارژ، پرداخت‌ها و درخواست‌های خدماتی.',
    detail: 'در این پروژه روی معماری یک سامانه‌ی چندمستاجری کار می‌کنم که مدیر ساختمان و ساکنان تجربه‌ها و سطح دسترسی جداگانه دارند. ساختار پروژه به‌صورت monorepo طراحی شده و شامل API مبتنی بر NestJS، رابط Next.js، قراردادهای مشترک TypeScript و PostgreSQL با Row-Level Security است. در طراحی دامنه، ثبت مالی مبتنی بر دفترکل، ثبت رویدادهای حسابرسی و کنترل دسترسی در محدوده‌ی هر ساختمان را در نظر گرفته‌ام.',
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Drizzle ORM', 'RLS'],
    accent: '#c4b5fd', visual: 'building', image: '/project-buildinghub.png', featured: true,
    repoUrl: 'https://github.com/AmirHosseinRezaaie/BuildingHub',
  },
  {
    id: 3, title: 'پلتفرم هوشمندی جامعه تلگرام', category: 'Automation', year: '2026',
    description: 'مجموعه‌ای از ابزارهای گردآوری و تحلیل داده برای کشف گروه‌های مشترک، استخراج پیام‌ها و تبدیل داده‌های خام تلگرام به خروجی ساخت‌یافته.',
    detail: 'برای این مجموعه ابزار، جریان‌های session-based و workerهای دسته‌ای طراحی کرده‌ام تا عملیات جمع‌آوری در مقیاس بزرگ قابل کنترل و بازیابی باشد. بخش‌های مختلف شامل کشف گروه‌های مشترک، استخراج پیام، مدیریت صف و محدودیت‌های Flood، ذخیره‌ی idempotent در PostgreSQL و ارائه‌ی داده از طریق API هستند. برای فایل‌ها و تصاویر پروفایل نیز از ذخیره‌سازی سازگار با S3 و Ceph استفاده شده است.',
    stack: ['Python', 'Telegram API', 'Telethon', 'PostgreSQL', 'FastAPI', 'Ceph / S3', 'Automation'],
    accent: '#fcd34d', visual: 'orbit', image: '/project-telegram.png', featured: true,
  },
  {
    id: 4, title: 'موتور سه‌بعدی Raycasting با C', category: 'Game', year: '2026',
    description: 'پیاده‌سازی یک موتور شبه‌سه‌بعدی به سبک بازی‌های کلاسیک با الگوریتم DDA، نمایش اول‌شخص و ویرایشگر تعاملی نقشه.',
    detail: 'رندرینگ را از پایه با زبان C و کتابخانه‌ی Raylib پیاده‌سازی کردم. موتور با الگوریتم DDA برخورد پرتو با شبکه‌ی نقشه را محاسبه می‌کند و قابلیت‌هایی مثل اصلاح اعوجاج fisheye، سایه‌زنی بر اساس فاصله، حرکت مستقل از نرخ فریم، تشخیص برخورد و حرکت کنار دیوار را دارد. بین نمای سه‌بعدی و ویرایشگر دوبعدی نقشه جابه‌جا می‌شوم و امکان ذخیره و بارگذاری نقشه هم وجود دارد.',
    stack: ['C', 'C99', 'Raylib', 'DDA', 'Computer Graphics', 'Make'],
    accent: '#93c5fd', visual: 'nodes', image: '/project-cad.jpg', featured: true,
    repoUrl: 'https://github.com/AmirHosseinRezaaie/Raycasting-Engine-C',
  },
  {
    id: 5, title: 'بازی Space Shooter', category: 'Game', year: '2026',
    description: 'ساخت یک بازی دوبعدی تیراندازی فضایی با C# و Windows Forms؛ همراه با موج دشمنان، ارتقای سفینه، فروشگاه و ذخیره‌سازی پیشرفت.',
    detail: 'این بازی را با رویکرد شیءگرا و با C# و Windows Forms توسعه دادم. منطق حلقه‌ی بازی، رفتارهای متفاوت دشمنان، موج‌های مرحله‌ای، حرکت و برخورد، امتیاز و آیتم‌ها، سیستم سلامتی، فروشگاه و ارتقای سفینه را پیاده‌سازی کردم. ورود بازیکن و ذخیره‌ی اطلاعات و پیشرفت با SQLite انجام می‌شود. برای پروژه یک تجربه‌ی معرفی وبی و نسخه‌ی قابل‌بازی در مرورگر نیز آماده کرده‌ام.',
    stack: ['C#', '.NET 10', 'Windows Forms', 'OOP', 'SQLite', 'NAudio', 'Next.js', 'Canvas'],
    accent: '#f9a8d4', visual: 'game', image: '/project-spaceshooter.png', featured: true,
    repoUrl: 'https://github.com/AmirHosseinRezaaie/SpaceShooter-Game', liveUrl: 'https://amirhosseinrezaaie.github.io/SpaceShooter-Game/',
  },
  {
    id: 6, title: 'ویرایشگر متن مبتنی بر ساختمان داده', category: 'Systems', year: '2025',
    description: 'یک ویرایشگر متن خط فرمان با C++17 که قابلیت‌های Undo/Redo، تکمیل خودکار کلمات و Clipboard را با ساختمان داده‌های پایه پیاده‌سازی می‌کند.',
    detail: 'در این پروژه کاربرد ساختمان داده‌ها را در یک ابزار واقعی بررسی و پیاده‌سازی کردم. برای تاریخچه‌ی عملیات از Stack و برای پیشنهاد کلمه از Trie استفاده کردم. ویرایش متن، درج و حذف در موقعیت مشخص، کپی و جای‌گذاری، نمایش ساختار Trie و مشاهده‌ی تاریخچه از طریق فرمان‌های CLI در دسترس هستند.',
    stack: ['C++17', 'Data Structures', 'Stack', 'Trie', 'STL', 'CLI'],
    accent: '#fdba74', visual: 'editor', image: '/project-figma.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/DS_Text_Editor',
  },
  {
    id: 7, title: 'Movie Web Scraper', category: 'AI & Data', year: '2025',
    description: 'گردآوری خودکار اطلاعات فیلم، پاک‌سازی و تحلیل داده‌ها، خوشه‌بندی با K-Means و مصورسازی نتایج در یک ابزار پایتونی.',
    detail: 'برای استخراج اطلاعات صفحات از Selenium و BeautifulSoup و برای پردازش داده‌ها از Regular Expressions و Pandas استفاده کردم. بعد از آماده‌سازی داده‌ها، خوشه‌بندی فیلم‌ها با K-Means و نمایش خروجی با Matplotlib انجام می‌شود. پروژه همچنین ورود و خروجی CSV و رابط کنسولی برای اجرای عملیات دارد.',
    stack: ['Python', 'Selenium', 'BeautifulSoup', 'Pandas', 'scikit-learn', 'K-Means', 'Matplotlib'],
    accent: '#a5b4fc', visual: 'data', image: '/project-ml.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/Movie-Web-Scraper',
  },
  {
    id: 8, title: 'مبانی نظری محاسبات و اتوماتا', category: 'Research', year: '2025',
    description: 'پیاده‌سازی و بررسی ماشین تورینگ، مسئله‌ی Busy Beaver، بازی زندگی کانوی و مورچه‌ی لنگتون برای مطالعه‌ی مدل‌های محاسباتی.',
    detail: 'در این پروژه مفاهیم نظریه‌ی محاسبه را با شبیه‌سازی و آزمایش عملی دنبال کردم. ماشین تورینگ و محاسبات یکانی، مسئله‌ی Busy Beaver، اتوماتای سلولی Conway’s Game of Life و Langton’s Ant را پیاده‌سازی کردم و ساخت گیت‌های منطقی با الگوهای glider را بررسی کردم.',
    stack: ['Python', 'Turing Machines', 'Cellular Automata', 'Algorithms', 'Theory of Computation'],
    accent: '#86efac', visual: 'automata', image: '/project-web.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/TLA-Project_Conways-Game-of-Life',
  },
  {
    id: 9, title: 'RayCaster Pro — نسخه‌ی وبی موتور', category: 'Game', year: '2025',
    description: 'نسخه‌ی معرفی و اجرای موتور Raycasting با C؛ شامل نمایش قابلیت‌ها و امکان تجربه‌ی حرکت و ویرایش نقشه.',
    detail: 'در کنار موتور C، یک صفحه‌ی معرفی برای نمایش الگوریتم، قابلیت‌ها و روش اجرا آماده کرده‌ام. این نسخه روی تجربه‌ی مرورگر و توضیح بخش‌های موتور تمرکز دارد و پروژه‌ی اصلی رندرینگ در مخزن جداگانه‌ی C نگهداری می‌شود.',
    stack: ['C', 'Raylib', 'Next.js', 'HTML', 'CSS', 'GitHub Pages'],
    accent: '#67e8f9', visual: 'raycaster', image: '/project-cad.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/My-Raycaster-Launch', liveUrl: 'https://AmirHosseinRezaaie.github.io/My-Raycaster-Launch/',
  },
  {
    id: 10, title: 'ربات هوشمند بهینه‌سازی خرید', category: 'Automation', year: '2026',
    description: 'دستیار خرید در پیام‌رسان بله برای جست‌وجوی کالا و کمک به مقایسه‌ی گزینه‌ها و هزینه‌ی خرید.',
    detail: 'این پروژه را با هدف ساده‌تر کردن جست‌وجوی کالا و تصمیم‌گیری برای خرید طراحی کرده‌ام. تمرکز محصول روی تجربه‌ی مکالمه‌ای، جمع‌آوری اطلاعات محصول و ارائه‌ی گزینه‌های قابل مقایسه در بستر پیام‌رسان بله است.',
    stack: ['Python', 'Bale Messenger', 'Bot Development', 'Automation'],
    accent: '#fbbf24', visual: 'commerce', image: '/project-truck.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/smart-saver-bot',
  },
  {
    id: 11, title: 'طراحی رابط فروشگاه با Figma', category: 'Web', year: '2025',
    description: 'طراحی رابط صفحه‌ی فروشگاهی و آماده‌سازی ساختار بصری تجربه‌ی انتخاب و مشاهده‌ی محصولات.',
    detail: 'در این کار روی طراحی بصری صفحه‌ی فروشگاه، چیدمان بخش‌ها و مسیر مشاهده‌ی محصول تمرکز کردم. فایل‌های طراحی و پیاده‌سازی مرتبط در مخزن پروژه قرار دارند.',
    stack: ['Figma', 'UI Design', 'HTML', 'CSS'],
    accent: '#f9a8d4', visual: 'commerce', image: '/project-figma.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/Store_page_landing-with-Figma',
  },
  {
    id: 12, title: 'معماری پردازنده RISC-V با VHDL', category: 'Systems', year: '2025',
    description: 'پروژه‌ی معماری کامپیوتر با تمرکز بر طراحی و توصیف سخت‌افزاری مبتنی بر VHDL.',
    detail: 'این پروژه در مسیر درس معماری کامپیوتر انجام شده و فایل‌های طراحی در ساختار پروژه‌ی Rezaei_Final_Project نگهداری می‌شوند. تمرکز آن روی مفاهیم معماری پردازنده و توصیف سخت‌افزار با VHDL است.',
    stack: ['VHDL', 'RISC-V', 'Computer Architecture', 'Digital Logic'],
    accent: '#c4b5fd', visual: 'chip', image: '/project-web.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/RISCV-Cpu-Architecture-vhdl',
  },
  {
    id: 13, title: 'ارزیاب عبارت‌های ریاضی', category: 'Systems', year: '2025',
    description: 'پیاده‌سازی یک ارزیاب عبارت ریاضی با ساخت درخت عبارت و استفاده از ساختمان داده‌ها برای تحلیل و محاسبه‌ی عبارت‌ها.',
    detail: 'در این پروژه روی تبدیل عبارت‌های ریاضی به ساختار قابل پردازش و ارزیابی آن‌ها کار کردم. تمرکز پروژه بر ساخت درخت عبارت، تحلیل عملگرها و استفاده از مفاهیم ساختمان داده برای اجرای محاسبات است.',
    stack: ['C++', 'Data Structures', 'Expression Trees', 'Algorithms'],
    accent: '#a5b4fc', visual: 'editor', image: '/project-cad.jpg',
    repoUrl: 'https://github.com/AmirHosseinRezaaie/DS_Project',
  },
];

export const skillGroups = [
  { name: 'زبان‌ها و توسعه نرم‌افزار', description: 'زبان‌ها و ابزارهایی که در پروژه‌های عملی استفاده کرده‌ام.', skills: ['Python', 'C', 'C++', 'C#', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'MATLAB', 'VHDL', 'OOP', 'Data Structures'] },
  { name: 'بک‌اند، داده و زیرساخت', description: 'ساخت سرویس، API و جریان‌های جمع‌آوری و نگهداری داده.', skills: ['Backend Development', 'REST API', 'FastAPI', 'NestJS', 'PostgreSQL', 'SQLite', 'Database Design', 'Data Engineering', 'Web Scraping', 'Git'] },
  { name: 'هوش مصنوعی و پژوهش', description: 'پردازش متن، مدل‌سازی و استخراج بینش از داده‌های خام.', skills: ['Machine Learning', 'NLP', 'TF-IDF', 'scikit-learn', 'Pandas', 'Data Analysis', 'OSINT', 'Social Media Intelligence', 'Automation'] },
];

export const experience = [
  { period: 'تحصیلات کارشناسی', role: 'مهندسی کامپیوتر', place: 'دانشگاه علم و صنعت ایران', detail: 'دانشجوی مهندسی کامپیوتر؛ معدل کارشناسی ۱۸٫۶۰ و معدل دیپلم ۱۹٫۷۴.' },
  { period: 'پروژه‌های عملی و دانشگاهی', role: 'توسعه نرم‌افزار و تحقیق فنی', place: 'پروژه‌های مستقل و درسی', detail: 'توسعه‌ی ابزارهای پایتون، API و پایگاه داده، پروژه‌های یادگیری ماشین، سیستم‌های مبتنی بر C/C++ و اتوماسیون.' },
];

export const contactLinks = [
  { label: 'Telegram', href: 'https://t.me/amirhossein122333', image: publicAsset('/telegram.png'), handle: '@amirhossein122333' },
  { label: 'WhatsApp', href: 'https://wa.me/qr/DXZSKFSOLGCMH1', image: publicAsset('/whatsapp.png'), handle: 'Let’s talk' },
  { label: 'Eitaa', href: 'https://eitaa.com/amirhossein122333', image: publicAsset('/eitaa.png'), handle: '@amirhossein122333' },
];
