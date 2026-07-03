import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      passwordHash,
      name: "Admin",
    },
  });

  const acme = await prisma.client.create({
    data: {
      name: "Jane Cooper",
      company: "Acme Furnishings",
      email: "jane@acmefurnishings.com",
      phone: "+1 555-0101",
      notes: "Long-time client, prefers email over calls.",
    },
  });

  const stark = await prisma.client.create({
    data: {
      name: "Tony Reyes",
      company: "Stark Retail Group",
      email: "tony@starkretail.com",
      phone: "+1 555-0199",
      notes: "New client, onboarded this quarter. Budget-conscious.",
    },
  });

  const website = await prisma.project.create({
    data: {
      name: "Website Redesign",
      clientId: acme.id,
      status: "ACTIVE",
      startDate: new Date("2026-04-01"),
      endDate: new Date("2026-08-01"),
      description: "Full redesign of the e-commerce storefront and brand site.",
      totalBudget: 24000,
      currency: "USD",
    },
  });

  const showroom = await prisma.project.create({
    data: {
      name: "Showroom Catalog Launch",
      clientId: acme.id,
      status: "PAUSED",
      startDate: new Date("2026-02-15"),
      description: "Print and digital catalog for the new showroom line.",
      totalBudget: 9000,
      currency: "USD",
    },
  });

  const posRollout = await prisma.project.create({
    data: {
      name: "POS System Rollout",
      clientId: stark.id,
      status: "ACTIVE",
      startDate: new Date("2026-05-10"),
      endDate: new Date("2026-09-30"),
      description: "Deploy new point-of-sale system across 12 retail locations.",
      totalBudget: 45000,
      currency: "USD",
    },
  });

  const today = new Date();
  const inDays = (n: number) => new Date(today.getTime() + n * 86400000);

  await prisma.task.createMany({
    data: [
      {
        title: "Finalize homepage wireframes",
        projectId: website.id,
        assignedTo: "Maria L.",
        status: "IN_PROGRESS",
        dueDate: inDays(2),
        priority: "HIGH",
        notes: "Waiting on client feedback from last review.",
      },
      {
        title: "Set up staging environment",
        projectId: website.id,
        assignedTo: "Dev Team",
        status: "TODO",
        dueDate: inDays(4),
        priority: "MEDIUM",
      },
      {
        title: "Product photography for catalog",
        projectId: showroom.id,
        assignedTo: "Photo Studio",
        status: "TODO",
        dueDate: inDays(10),
        priority: "LOW",
        notes: "On hold until project resumes.",
      },
      {
        title: "Vendor contract review",
        projectId: posRollout.id,
        assignedTo: "Legal",
        status: "DONE",
        dueDate: inDays(-3),
        priority: "HIGH",
      },
      {
        title: "Hardware install — Location 1-4",
        projectId: posRollout.id,
        assignedTo: "Field Team",
        status: "IN_PROGRESS",
        dueDate: inDays(1),
        priority: "HIGH",
        notes: "Locations 5-12 scheduled next sprint.",
      },
      {
        title: "Staff training schedule",
        projectId: posRollout.id,
        assignedTo: "Tony Reyes",
        status: "TODO",
        dueDate: inDays(6),
        priority: "MEDIUM",
      },
    ],
  });

  await prisma.budgetEntry.createMany({
    data: [
      {
        projectId: website.id,
        concept: "Initial deposit",
        amount: 12000,
        type: "INCOME",
        date: new Date("2026-04-05"),
      },
      {
        projectId: website.id,
        concept: "Design contractor",
        amount: 4500,
        type: "EXPENSE",
        date: new Date("2026-04-20"),
      },
      {
        projectId: website.id,
        concept: "Stock photography licenses",
        amount: 600,
        type: "EXPENSE",
        date: new Date("2026-05-02"),
      },
      {
        projectId: showroom.id,
        concept: "Initial deposit",
        amount: 4000,
        type: "INCOME",
        date: new Date("2026-02-20"),
      },
      {
        projectId: showroom.id,
        concept: "Photography studio rental",
        amount: 1200,
        type: "EXPENSE",
        date: new Date("2026-03-01"),
      },
      {
        projectId: posRollout.id,
        concept: "Milestone 1 payment",
        amount: 18000,
        type: "INCOME",
        date: new Date("2026-05-15"),
      },
      {
        projectId: posRollout.id,
        concept: "Hardware purchase",
        amount: 22000,
        type: "EXPENSE",
        date: new Date("2026-05-25"),
        notes: "POS terminals and card readers for all 12 locations.",
      },
    ],
  });

  await prisma.emailLog.createMany({
    data: [
      {
        projectId: website.id,
        clientId: acme.id,
        subject: "Re: Homepage wireframes feedback",
        body: "Hi team, the wireframes look great overall. Can we move the testimonials section above the fold? Also want to discuss the timeline for the staging review.",
        summary: "Jane approved wireframes with one change: move testimonials above the fold. Wants to discuss staging timeline.",
        receivedAt: inDays(-1),
        sourceAccount: "studio@surifurnishing.com",
      },
      {
        projectId: posRollout.id,
        clientId: stark.id,
        subject: "Hardware delivery delayed",
        body: "Just got word from the supplier that the card readers for locations 9-12 are delayed by two weeks. Wanted to flag this early so we can adjust the install schedule.",
        summary: "Card reader delivery for locations 9-12 delayed by two weeks; install schedule needs adjusting.",
        receivedAt: inDays(-2),
        sourceAccount: "studio@surifurnishing.com",
      },
      {
        projectId: null,
        clientId: stark.id,
        subject: "Question about staff training dates",
        body: "When are we planning the staff training sessions? Want to make sure we give store managers enough notice.",
        summary: "Tony is asking for confirmed staff training dates to notify store managers in advance.",
        receivedAt: inDays(0),
        sourceAccount: "studio@surifurnishing.com",
      },
    ],
  });

  console.log("Seed complete. Login with admin@example.com / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
