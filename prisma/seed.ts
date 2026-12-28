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

  const courses = await Promise.all([
    prisma.course.upsert({
      where: { id: "course-aqeedah-s1" },
      update: {},
      create: {
        id: "course-aqeedah-s1",
        title: "Aqeedah",
        description:
          "Study the meaning of Aqeedah, its importance, the correct sources of Aqeedah, the principles of Ahl As-Sunnah, the reasons for deviation and the definition of Tawhid.",
        semester: 1,
        price: 0,
      },
    }),
    prisma.course.upsert({
      where: { id: "course-arabic-s1" },
      update: {},
      create: {
        id: "course-arabic-s1",
        title: "Arabic Language",
        description:
          "Learn Arabic fundamentals including grammar, vocabulary, reading and writing skills for understanding classical and modern Arabic texts.",
        semester: 1,
        price: 0,
      },
    }),
    prisma.course.upsert({
      where: { id: "course-fiqh-s1" },
      update: {},
      create: {
        id: "course-fiqh-s1",
        title: "Fiqh",
        description:
          "Islamic jurisprudence covering the fundamental rulings of worship, purification, prayer, fasting, and other essential practices.",
        semester: 1,
        price: 0,
      },
    }),
    prisma.course.upsert({
      where: { id: "course-hadith-s1" },
      update: {},
      create: {
        id: "course-hadith-s1",
        title: "Hadith",
        description:
          "Study of Prophetic traditions, their authentication, categorization, and their role as a primary source of Islamic knowledge.",
        semester: 1,
        price: 0,
      },
    }),
    prisma.course.upsert({
      where: { id: "course-tafsir-s1" },
      update: {},
      create: {
        id: "course-tafsir-s1",
        title: "Tafsir",
        description:
          "Quranic exegesis covering the interpretation and understanding of selected chapters of the Quran.",
        semester: 1,
        price: 0,
      },
    }),
    prisma.course.upsert({
      where: { id: "course-seerah-s1" },
      update: {},
      create: {
        id: "course-seerah-s1",
        title: "Seerah",
        description:
          "The biography of Prophet Muhammad (peace be upon him), covering his life, mission, and legacy.",
        semester: 1,
        price: 0,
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
          title: `Lecture ${i}`,
          description: `${course.title} - Lecture ${i} covering key concepts and principles.`,
          orderIndex: i,
        },
      });
    }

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
      courseId: "course-aqeedah-s1",
      title: "Aqeedah Midterm",
      description: "Midterm examination covering Lectures 1-5",
      scheduledAt: examDate,
      duration: 30,
      passingScore: 60,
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

  console.log("Seed complete:", { admin: admin.email, student: student.email, courses: courses.length });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
