export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  departmentId: string;
  experience: string;
  image: string;
  about: string;
}

export const departments: Department[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Expert care for your heart and cardiovascular system. We offer advanced diagnostic and treatment services.",
    icon: "HeartPulse"
  },
  {
    id: "neurology",
    name: "Neurology",
    description: "Comprehensive care for disorders of the brain, spinal cord, and nervous system.",
    icon: "Brain"
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    description: "Specialized treatment for bones, joints, ligaments, tendons, and muscles.",
    icon: "Bone"
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    description: "Compassionate healthcare for infants, children, and adolescents.",
    icon: "Baby"
  },
  {
    id: "oncology",
    name: "Oncology",
    description: "State-of-the-art cancer treatment with a multidisciplinary approach.",
    icon: "Activity"
  }
];

export const doctors: Doctor[] = [
  // Cardiology
  {
    id: "doc-1",
    name: "Dr. Sarah Jenkins",
    specialty: "Interventional Cardiologist",
    departmentId: "cardiology",
    experience: "15+ Years",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Dr. Jenkins specializes in complex coronary interventions and structural heart disease."
  },
  {
    id: "doc-2",
    name: "Dr. Michael Chen",
    specialty: "Cardiac Electrophysiologist",
    departmentId: "cardiology",
    experience: "12 Years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Dr. Chen focuses on diagnosing and treating heart rhythm disturbances."
  },
  
  // Neurology
  {
    id: "doc-3",
    name: "Dr. Emily Rodriguez",
    specialty: "Clinical Neurologist",
    departmentId: "neurology",
    experience: "10 Years",
    image: "https://images.unsplash.com/photo-1594824436998-d50d24f0c4ee?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Specialist in treating severe migraines, epilepsy, and multiple sclerosis."
  },
  {
    id: "doc-4",
    name: "Dr. James Wilson",
    specialty: "Neurosurgeon",
    departmentId: "neurology",
    experience: "18 Years",
    image: "https://images.unsplash.com/photo-1537368910025-702800faa86b?auto=format&fit=crop&q=80&w=300&h=300",
    about: "A leading expert in minimally invasive spine and skull base surgeries."
  },

  // Orthopedics
  {
    id: "doc-5",
    name: "Dr. Robert Taylor",
    specialty: "Orthopedic Surgeon",
    departmentId: "orthopedics",
    experience: "20 Years",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Pioneer in joint replacement and sports medicine."
  },
  {
    id: "doc-6",
    name: "Dr. Lisa Patel",
    specialty: "Sports Medicine Specialist",
    departmentId: "orthopedics",
    experience: "8 Years",
    image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Dedicated to helping athletes recover quickly and safely from injuries."
  },

  // Pediatrics
  {
    id: "doc-7",
    name: "Dr. Amanda Foster",
    specialty: "General Pediatrician",
    departmentId: "pediatrics",
    experience: "14 Years",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300", // Reusing image intentionally for mock
    about: "Providing comprehensive care from newborns to teenagers."
  },
  {
    id: "doc-8",
    name: "Dr. David Kim",
    specialty: "Pediatric Cardiologist",
    departmentId: "pediatrics",
    experience: "11 Years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Specialized in diagnosing congenital heart defects in children."
  },

  // Oncology
  {
    id: "doc-9",
    name: "Dr. Susan Anwar",
    specialty: "Medical Oncologist",
    departmentId: "oncology",
    experience: "16 Years",
    image: "https://images.unsplash.com/photo-1594824436998-d50d24f0c4ee?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Expert in targeted therapies and immunotherapies for solid tumors."
  }
];
