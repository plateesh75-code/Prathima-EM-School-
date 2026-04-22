export const SCHOOL_INFO = {
  name: "PRATHIMA ENGLISH MEDIUM SCHOOL",
  tagline: "Where Every Child Becomes an Ideal (Prathima)",
  email: "sriprathimaschool@gmail.com",
  phones: ["8790898823", "9577039999"],
  address: "Plot No.240 & 241, Datla Homes, Royal Valley, Jarajapupeta, Nellimarla, Vizianagaram – 535217",
  whatsapp: "8790898823",
};

const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth();
// Academic year typically starts in June. Admissions for the upcoming year usually start in Jan.
// If it's very late in the year (Nov/Dec), we're likely looking at next year's admissions.
export const ACADEMIC_YEAR = currentMonth >= 10 
  ? `${currentYear + 1}-${(currentYear + 2).toString().slice(-2)}` 
  : `${currentYear}-${(currentYear + 1).toString().slice(-2)}`;

export const HIGHLIGHTS = [
  "Skill-Based Curriculum",
  "Holistic Development",
  "NEP 2020 Curriculum",
  "Co-Curricular Excellence",
  "Strong Academic Foundation",
];

export const STAFF = {
  principal: {
    name: "Chandra Shekhar",
    title: "Principal",
  },
  director: {
    name: "M. Santosh Kumar",
    title: "Director",
  },
};

export const FEATURES = [
  {
    title: "Skill-Based Curriculum",
    items: ["Communication Skills", "Critical Thinking", "Creativity"],
    color: "blue",
  },
  {
    title: "Holistic Development",
    items: ["Personality Development", "Moral Values", "Yoga & Meditation"],
    color: "green",
  },
  {
    title: "Co-Curricular Activities",
    items: ["Arts & Crafts", "Sports & Games", "Cultural Activities"],
    color: "orange",
  },
];

export const CLASSES = [
  "LKG", "UKG", "1st Class", "2nd Class", "3rd Class", "4th Class", "5th Class", "6th Class", "7th Class"
];

export const ASSETS = {
  logo: "/logo.png",
  building: "/building.png",
  curriculum: "/curriculum.png",
  whyChoose: "/why_choose.png",
  invitation: "/invitation.png",
};
