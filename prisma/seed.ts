import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminPassword = await bcrypt.hash("admin123456", 12);
  const studentPassword = await bcrypt.hash("student123456", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@linguallearn.com" },
    update: {},
    create: {
      email: "admin@linguallearn.com",
      name: "Admin User",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@example.com" },
    update: {},
    create: {
      email: "student@example.com",
      name: "Test Student",
      password: studentPassword,
      role: "STUDENT",
      nationality: "Canada",
      language: "English",
    },
  });

  const student2Password = await bcrypt.hash("fatima123456", 12);
  const student2 = await prisma.user.upsert({
    where: { email: "fatima@example.com" },
    update: {},
    create: {
      email: "fatima@example.com",
      name: "Fatima Ahmed",
      password: student2Password,
      role: "STUDENT",
      nationality: "UAE",
      language: "Arabic",
      gender: "Female",
    },
  });

  const courses = await Promise.all([
    prisma.course.upsert({
      where: { id: "course-arabic-grammar" },
      update: {},
      create: {
        id: "course-arabic-grammar",
        title: "Arabic Grammar",
        description:
          "Learn Arabic fundamentals including Nahw, Sarf, grammar rules, vocabulary, reading and writing skills for understanding classical Arabic texts.",
        semester: 1,
        price: 0,
        isFree: true,
        category: "language",
      },
    }),
    prisma.course.upsert({
      where: { id: "course-tajweed" },
      update: {},
      create: {
        id: "course-tajweed",
        title: "Tajweed",
        description:
          "Master the rules of Quranic recitation including Makharij, articulation points, and proper pronunciation with guided demonstrations.",
        semester: 1,
        price: 4900,
        isFree: false,
        category: "quran",
      },
    }),
    prisma.course.upsert({
      where: { id: "course-fard-uloom" },
      update: {},
      create: {
        id: "course-fard-uloom",
        title: "Fard Uloom",
        description:
          "Essential Islamic knowledge that every Muslim should know, covering Aqeedah, Fiqh of worship, and core obligations.",
        semester: 1,
        price: 4900,
        isFree: false,
        category: "islamic-studies",
      },
    }),
    prisma.course.upsert({
      where: { id: "course-aalimah" },
      update: {},
      create: {
        id: "course-aalimah",
        title: "Dars-e-Nizami (Aalimah Course)",
        description:
          "Comprehensive Islamic scholarship program covering Tafsir, Hadith, Fiqh, Usul, Arabic, and other classical Islamic sciences.",
        semester: 1,
        price: 9900,
        isFree: false,
        category: "aalimah",
      },
    }),
  ]);

  for (const course of courses) {
    for (let i = 1; i <= 5; i++) {
      await prisma.lecture.upsert({
        where: { id: `lecture-${course.id}-${i}` },
        update: {},
        create: {
          id: `lecture-${course.id}-${i}`,
          courseId: course.id,
          title: `Lesson ${i}: ${course.title}`,
          description: `${course.title} - Lesson ${i} covering key concepts and principles.`,
          youtubeUrl: "https://www.youtube.com/watch?v=XI2OkTKmElQ",
          orderIndex: i,
        },
      });
    }

    await prisma.assignment.upsert({
      where: { id: `assignment-${course.id}-1` },
      update: {},
      create: {
        id: `assignment-${course.id}-1`,
        courseId: course.id,
        title: `${course.title} - Lesson Activity`,
        description: `Complete the activity for ${course.title}. You can upload photos of your handwritten notebook work or type your answers directly.`,
        type: "BOTH",
      },
    });

    await prisma.enrollment.upsert({
      where: {
        userId_courseId: { userId: student.id, courseId: course.id },
      },
      update: {},
      create: { userId: student.id, courseId: course.id },
    });
  }

  const examDate = new Date();
  examDate.setDate(examDate.getDate() - 1);

  await prisma.exam.upsert({
    where: { id: "exam-aqeedah-mid" },
    update: {},
    create: {
      id: "exam-aqeedah-mid",
      courseId: "course-arabic-grammar",
      title: "Arabic Grammar Midterm",
      description: "Midterm examination covering Lessons 1-5",
      scheduledAt: examDate,
      duration: 30,
      passingScore: 60,
      afterLecture: 3,
      questions: {
        create: [
          {
            id: "q1",
            text: "What is the literal meaning of Aqeedah?",
            type: "MCQ",
            options: ["That which the heart is tied to", "Knowledge of God", "Rules of worship", "History of Islam"],
            correctAnswer: "That which the heart is tied to",
            points: 1,
            orderIndex: 1,
          },
          {
            id: "q2",
            text: "Tawhid means the belief in the oneness of Allah.",
            type: "TRUE_FALSE",
            correctAnswer: "True",
            points: 1,
            orderIndex: 2,
          },
          {
            id: "q3",
            text: "What are the three categories of Tawhid?",
            type: "MCQ",
            options: [
              "Rububiyyah, Uluhiyyah, Asma wa Sifat",
              "Iman, Islam, Ihsan",
              "Fard, Sunnah, Nafl",
              "Quran, Hadith, Ijma",
            ],
            correctAnswer: "Rububiyyah, Uluhiyyah, Asma wa Sifat",
            points: 2,
            orderIndex: 3,
          },
          {
            id: "q4",
            text: "The correct Aqeedah is derived from which primary sources?",
            type: "MCQ",
            options: [
              "Quran and Sunnah",
              "Philosophy and logic",
              "Cultural traditions",
              "Personal opinions",
            ],
            correctAnswer: "Quran and Sunnah",
            points: 1,
            orderIndex: 4,
          },
          {
            id: "q5",
            text: "Define Tawhid Ar-Rububiyah in your own words.",
            type: "SHORT_ANSWER",
            correctAnswer: "oneness of lordship",
            points: 2,
            orderIndex: 5,
          },
        ],
      },
    },
  });

  // Enroll student2 only in the free course
  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: student2.id, courseId: "course-arabic-grammar" } },
    update: {},
    create: { userId: student2.id, courseId: "course-arabic-grammar" },
  });

  console.log("Seed complete:", { admin: admin.email, student: student.email, student2: student2.email, courses: courses.length });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
