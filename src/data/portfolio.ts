export interface AvailabilityPeriod {
  id: string;
  label: string;
  type: string;
  period: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
  gpax: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    context?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  role: string;
  techStack: string[];
  liveUrl: string;
  githubUrl?: string;
  status?: string;
}

export const PERSONAL_INFO = {
  fullNameTh: "นายวชิรวิทย์ ปัญญาศรีวิชัย",
  displayNameTh: "วชิรวิทย์ ปัญญาศรีวิชัย",
  fullNameEn: "Wachirawit Panyasriwichai",
  initials: "WP",
  role: "Full-Stack Developer Intern / Co-op",
  status:
    "นักศึกษาชั้นปีที่ 3 หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์ มหาวิทยาลัยแม่โจ้",
  location: "อำเภอสันทราย จังหวัดเชียงใหม่",
  headlineSummary:
    "พัฒนาเว็บแอปพลิเคชันแบบ End-to-End ตั้งแต่โครงสร้างฐานข้อมูล API ไปจนถึง UI ที่ใช้งานง่ายและดูแลต่อได้จริง",
  aboutParagraphs: [
    "กำลังศึกษาระดับปริญญาตรีชั้นปีที่ 3 สาขาวิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ สนใจการออกแบบและพัฒนาซอฟต์แวร์แบบ Full-Stack ที่เชื่อมโยงทั้งฝั่ง Frontend, Backend API และการจัดการฐานข้อมูลเข้าด้วยกันอย่างเป็นระบบ",
    "ให้ความสำคัญกับโค้ดที่อ่านง่าย Type-safe ด้วย TypeScript โครงสร้างโปรเจกต์ที่ขยายต่อได้ และการทดสอบใช้งานจริงบนเบราว์เซอร์ทั้งเดสก์ท็อปและมือถือ",
  ],
  email: "wachirawit.panyasriwichai@gmail.com",
  githubUrl: "https://github.com/wachirawitDev",
  githubHandle: "github.com/wachirawitDev",
  resumePath: "/resume.pdf",
  profileImagePath: "/profile.jpg",
} as const;

export const AVAILABILITY_PERIODS: AvailabilityPeriod[] = [
  {
    id: "internship",
    label: "ฝึกงานอย่างเดียว (Internship)",
    type: "Internship",
    period: "3 พ.ค. – 30 มิ.ย. 2570",
  },
  {
    id: "coop",
    label: "สหกิจศึกษา (Co-op)",
    type: "Co-op",
    period: "5 ก.ค. – 29 ต.ค. 2570",
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: "mju",
    degree: "วิทยาศาสตรบัณฑิต สาขาวิชาวิทยาการคอมพิวเตอร์",
    institution: "คณะวิทยาศาสตร์ มหาวิทยาลัยแม่โจ้",
    location: "อ.สันทราย จ.เชียงใหม่",
    status: "กำลังศึกษาชั้นปีที่ 3",
    gpax: "3.98",
  },
  {
    id: "khunyuam",
    degree: "มัธยมศึกษาตอนปลาย (แผนการเรียน วิทยาศาสตร์-คณิตศาสตร์)",
    institution: "โรงเรียนขุนยวมวิทยา",
    location: "อ.ขุนยวม จ.แม่ฮ่องสอน",
    status: "สำเร็จการศึกษา",
    gpax: "3.63",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    category: "Languages",
    description: "ภาษาหลักที่ใช้พัฒนาเว็บแอปพลิเคชัน งานรายวิชา และแก้โจทย์อัลกอริทึม",
    items: [
      { name: "TypeScript", context: "Full-Stack Web" },
      { name: "JavaScript", context: "Frontend & Node" },
      { name: "Python", context: "Scripting & CS" },
      { name: "Java", context: "OOP & Backend" },
      { name: "Kotlin", context: "Android" },
      { name: "C++", context: "Algorithms" },
      { name: "C", context: "Systems & Logic" },
    ],
  },
  {
    id: "frameworks",
    category: "Frameworks & Libraries",
    description: "เครื่องมือสร้าง UI และ REST API ที่ใช้ในโปรเจกต์จริง",
    items: [
      { name: "Next.js", context: "App Router / SSR" },
      { name: "React", context: "Component UI" },
      { name: "Quasar", context: "Vue UI Framework" },
      { name: "NestJS", context: "Backend API" },
      { name: "Express", context: "Backend API" },
      { name: "Node.js", context: "Backend Runtime" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    description: "ออกแบบ Schema และจัดการข้อมูลทั้งเชิงสัมพันธ์และ NoSQL",
    items: [
      { name: "PostgreSQL", context: "Relational DB" },
      { name: "MySQL", context: "Relational DB" },
      { name: "MongoDB", context: "Document DB" },
      { name: "Prisma", context: "ORM" },
      { name: "Supabase", context: "BaaS & Postgres" },
    ],
  },
  {
    id: "tools",
    category: "Developer Tools",
    description: "สภาพแวดล้อมการพัฒนาและเครื่องมือที่ใช้เป็นประจำ",
    items: [
      { name: "Docker", context: "Containers" },
      { name: "Git / GitHub", context: "Version Control" },
      { name: "VS Code", context: "Web & API Dev" },
      { name: "Android Studio", context: "Mobile Dev" },
    ],
  },
];

/**
 * เพิ่มโปรเจกต์ใหม่ได้ที่ array นี้โดยตรง
 * แต่ละรายการจะถูกเรนเดอร์เป็น ProjectCard ในส่วน Featured Projects อัตโนมัติ
 */
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "book-rental-web-app",
    title: "Book Rental Web App",
    // TODO: เติมรายละเอียดปัญหาที่แก้ให้เจาะจงขึ้นเมื่อพร้อม
    summary:
      "เว็บแอปพลิเคชันระบบเช่าหนังสือออนไลน์ ช่วยจัดการรายการหนังสือ การค้นหา และขั้นตอนการเช่า-คืนอย่างเป็นระบบ",
    // TODO: ระบุบทบาทที่รับผิดชอบ (เช่น ออกแบบ UI, พัฒนา Frontend/Backend API, เชื่อมฐานข้อมูล)
    role: "Full-Stack Developer — พัฒนาส่วนติดต่อผู้ใช้และเชื่อมโยงระบบจัดการข้อมูลการเช่า",
    // TODO: อัปเดต Tech Stack หลักที่ใช้จริงในโปรเจกต์นี้
    techStack: ["Next.js", "TypeScript", "React", "REST API"],
    liveUrl: "https://book-rental-frontend-web.vercel.app/",
    // TODO: ใส่ลิงก์ GitHub Repo ของโปรเจกต์นี้เมื่อเปิดเป็น Public (เช่น "https://github.com/wachirawitDev/book-rental")
    githubUrl: undefined,
  },
  {
    id: "reg-mju",
    title: "REG MJU",
    // TODO: เติมรายละเอียดปัญหาที่แก้ให้เจาะจงขึ้น (เช่น ช่วยนักศึกษาดูตารางเรียน/วางแผนลงทะเบียนได้สะดวกขึ้น)
    summary:
      "เว็บแอปพลิเคชันที่เกี่ยวข้องกับระบบทะเบียนนักศึกษา มหาวิทยาลัยแม่โจ้ เพื่อช่วยให้เข้าถึงและจัดการข้อมูลการเรียนได้สะดวกขึ้น",
    // TODO: ระบุบทบาทที่รับผิดชอบในโปรเจกต์นี้
    role: "Full-Stack Developer — ออกแบบโครงสร้างหน้าจอและการแสดงผลข้อมูลสำหรับนักศึกษา",
    // TODO: อัปเดต Tech Stack หลักที่ใช้จริงในโปรเจกต์นี้
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://regmju.vercel.app",
    // TODO: ใส่ลิงก์ GitHub Repo ของโปรเจกต์นี้เมื่อพร้อม (เช่น "https://github.com/wachirawitDev/reg-mju")
    githubUrl: undefined,
  },
];
