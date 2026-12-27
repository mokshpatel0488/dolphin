export const academy = {
  name: "Dolphin Academy",
  shortName: "Dolphin",
  phoneDisplay: "+91 98253 56154",
  phone: "919825356154",
  address: "Elite One13, near Vandematram Cross Road, Gota, Ahmedabad, Gujarat 382481",
  mapsUrl: "https://share.google/E2Ne71ADShUQ96qss",
  facebookUrl: "https://www.facebook.com/dolphinacademyahmedabad/",
};

export const foundersPhoto = {
  src: "/academy/founders-portrait.png",
  alt: "The two founders of Dolphin Academy",
  width: 768,
  height: 783,
};

export type FounderProfile = {
  name: string | null;
  introduction: string | null;
};

export const founderProfiles: FounderProfile[] = [
  { name: "Ishit Shah", introduction: null },
  { name: "Jay Patel", introduction: null },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Faculty", href: "/faculty" },
  { label: "Achievements", href: "/achievements" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const strengths = [
  { title: "Concept-led learning", text: "A clear focus on understanding core ideas rather than relying only on memorisation.", icon: "lightbulb" },
  { title: "Personal guidance", text: "Dedicated attention intended to help each learner clarify doubts and build confidence.", icon: "user" },
  { title: "Structured preparation", text: "Organised academic support designed around consistent study and revision.", icon: "calendar" },
  { title: "Supportive environment", text: "A welcoming setting where questions, practice and steady progress are encouraged.", icon: "heart" },
];

export const approach = [
  { number: "01", title: "Understand", text: "Build strong academic foundations through clear explanations of Science, Social Science and essential school concepts." },
  { number: "02", title: "Explore", text: "Go beyond memorisation. Develop curiosity, understand concepts and discover how subjects connect to the world around you." },
  { number: "03", title: "Practise", text: "Strengthen your understanding through regular practice, problem-solving and structured academic preparation." },
  { number: "04", title: "Excel", text: "Prepare with greater confidence through focused guidance, revision and a consistent approach to learning." },
];

export const courses = [
  {
    slug: "science",
    title: "Science education",
    board: "GSEB / CBSE experience",
    classes: "Classes 9–12",
    subjects: "Science subjects",
    description: "Science coaching is listed in the academy's public Facebook profile for Classes 9–12. Subject coverage and current availability should be confirmed directly.",
  },
  {
    slug: "social-science",
    title: "Social Science",
    board: "GSEB / CBSE experience",
    classes: "Classes 7–10",
    subjects: "Social Science",
    description: "Social Science teaching is listed for Classes 7–10. Confirm the current class schedule, subject structure and board support with the academy.",
  },
];

export const branches = [
  { name: "Vandematram · Gota", area: "Gota, Ahmedabad", featured: true, mapsUrl: academy.mapsUrl },
  { name: "Sola", area: "Near Science City", mapsUrl: "https://maps.google.com/maps?ftid=0x395e9dac9158dfed:0x666fbe7b435f5f0e" },
  { name: "Ghatlodiya", area: "Ahmedabad", mapsUrl: "https://share.google/2wSvXE4nXRdVqwQzo" },
  { name: "Vaishnodevi Circle", area: "Ahmedabad", mapsUrl: "https://share.google/zGEiwQh8jItbYuVw1" },
  { name: "New Gota", area: "Ahmedabad", mapsUrl: "https://share.google/9KiLkTdQcGIsJee4U" },
];

export const facebookPhotos = [
  {
    src: "/academy/01-achievement.webp",
    alt: "Student achievement announcement shared by Dolphin Academy on Facebook",
    postUrl: "https://www.facebook.com/dolphinacademyahmedabad/photo/?fbid=1590018873147865",
  },
  {
    src: "/academy/03-post.webp",
    alt: "Dolphin Academy student achievement artwork from its official Facebook page",
    postUrl: "https://www.facebook.com/dolphinacademyahmedabad/photo/?fbid=1559159122900507",
  },
  {
    src: "/academy/04-post.webp",
    alt: "Dolphin Academy admission and student achievement post shared on Facebook",
    postUrl: "https://www.facebook.com/dolphinacademyahmedabad/photo/?fbid=1509978904485196",
  },
  {
    src: "/academy/06-post.webp",
    alt: "Dolphin Academy academic results poster from its official Facebook gallery",
    postUrl: "https://www.facebook.com/dolphinacademyahmedabad/photo/?fbid=1385700960246325",
  },
  {
    src: "/academy/07-post.webp",
    alt: "Dolphin Academy student results artwork shared on Facebook",
    postUrl: "https://www.facebook.com/dolphinacademyahmedabad/photo/?fbid=1385700903579664",
  },
  {
    src: "/academy/08-post.webp",
    alt: "Dolphin Academy academic achievement post from Facebook",
    postUrl: "https://www.facebook.com/dolphinacademyahmedabad/photo/?fbid=1385700866913001",
  },
];
