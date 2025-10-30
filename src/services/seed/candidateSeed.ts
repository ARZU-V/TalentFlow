import { faker } from "@faker-js/faker";
import { jobsSeed, type Job } from "./jobsSeed"; // <-- 1. Import your jobs

faker.seed(54321);

export interface Candidate {
  id: string;
  name: string;
  email: string;
  avatar: string; // <-- 2. Added avatar
  stage: "applied" | "screening" | "interview" | "offer" | "hired" | "rejected";
  jobId: string;
  phone: string;
  resume: string;
  notes: string[];
  appliedAt: Date;
  updatedAt: Date;
  // Application-specific fields
  coverLetter?: string;
  experience?: string;
  skills?: string[];
  education?: string;
}

// 3. Weighted stages for more realism
const weightedStages: Candidate["stage"][] = [
  "applied",
  "applied",
  "applied",
  "applied",
  "screening",
  "screening",
  "screening",
  "interview",
  "interview",
  "offer",
  "rejected",
  "rejected",
  "hired",
];

// 4. New realistic supporting data
const softSkills = [
  "Teamwork",
  "Communication",
  "Problem-Solving",
  "Agile",
  "Scrum",
  "Leadership",
  "Time Management",
];

const realisticNotes = [
  "Strong technical background. Good fit for the team.",
  "Called for initial screening, left a voicemail.",
  "Good culture fit, but missing key skills in {SKILL}.",
  "Excellent interview. Proceeding to offer stage.",
  "Candidate withdrew application.",
  "References checked out. All positive.",
  "Sent technical assessment.",
  "Completed assessment, scored 85%.",
];

const educationLevels = [
  "Bachelor's in Computer Science",
  "Master's in Software Engineering",
  "Bachelor's in Information Technology",
  "Self-taught (Bootcamp Graduate)",
  "PhD in Machine Learning",
  "Associate's in Web Development",
];

function generateCandidate(index: number, jobs: Job[]): Candidate {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const name = `${firstName} ${lastName}`;
  const appliedAt = faker.date.past({ years: 1 });

  // --- 5. Interconnected Data ---
  const selectedJob = faker.helpers.arrayElement(jobs);
  const jobTags = selectedJob.tags || []; // Get tags from the job

  // 6. Generate realistic skills based on the job
  const numTechSkills = faker.number.int({ min: 2, max: 4 });
  const numSoftSkills = faker.number.int({ min: 1, max: 2 });

  const techSkills =
    jobTags.length > 0
      ? faker.helpers.arrayElements(jobTags, numTechSkills)
      : ["Problem-Solver"]; // Fallback
      
  const candidateSkills = [
    ...techSkills,
    ...faker.helpers.arrayElements(softSkills, numSoftSkills),
  ];

  // --- 7. Realistic Content ---
  const experience = `${faker.number.int({
    min: 1,
    max: 8,
  })} years of experience as a ${faker.person.jobTitle()}. Proficient in ${techSkills.join(
    ", "
  )}. Strong background in building scalable applications and working in agile environments.`;

  const coverLetter = `Dear Hiring Manager at ${selectedJob.companyName},

I am writing to express my strong interest in the ${
    selectedJob.title
  } position. With my background in ${techSkills.join(
    " and "
  )}, I am confident I would be a valuable asset to your team.

${faker.lorem.paragraph()}

I am excited about this opportunity and welcome the chance to discuss my qualifications.

Best regards,
${name}`;

  const numNotes = faker.number.int({ min: 0, max: 2 });
  const notes = faker.helpers
    .arrayElements(realisticNotes, numNotes)
    .map((note) =>
      note.replace(
        "{SKILL}",
        faker.helpers.arrayElement(jobTags.length > 0 ? jobTags : ["general API"])
      )
    );

  return {
    id: `candidate-${index + 1}`,
    name,
    email: faker.internet.email({ firstName, lastName }),
    avatar: `https://avatar.vercel.sh/${encodeURIComponent(name)}.png?size=100`, // 8. Auto-generated avatar
    stage: faker.helpers.arrayElement(weightedStages),
    jobId: selectedJob.id,
    phone: faker.phone.number(),
    resume: "https://example.com/fake-resume.pdf", // More "realistic" URL
    notes,
    appliedAt,
    updatedAt: faker.date.between({ from: appliedAt, to: new Date() }), // 9. Guarantees updatedAt is after appliedAt
    coverLetter,
    experience,
    skills: candidateSkills,
    education: faker.helpers.arrayElement(educationLevels),
  };
}

// 10. Generate candidates using the imported jobsSeed
export const candidatesSeed: Candidate[] = Array.from({ length: 1000 }, (_, i) =>
  generateCandidate(i, jobsSeed)
);