
import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";
import { resolve } from "node:path";

import {
  profile,
  about,
  skillGroups,
  projects,
  education,
} from "../src/data/portfolio.js";

const outputDir = resolve("public");
mkdirSync(outputDir, { recursive: true });

const outputPath = resolve(outputDir, "resume.pdf");

const doc = new PDFDocument({
  size: "A4",
  margins: {
    top: 42,
    bottom: 42,
    left: 45,
    right: 45,
  },
  bufferPages: true,
});

doc.pipe(createWriteStream(outputPath));

const cyan = "#34a3d3";
const emerald = "#059669";
const dark = "#172033";
const muted = "#475569";

function heading(title) {
  doc.moveDown(0.6);
  doc.font("Helvetica-Bold")
    .fontSize(11)
    .fillColor(emerald)
    .text(title.toUpperCase());

  doc.moveDown(0.2);

  doc.moveTo(45, doc.y)
    .lineTo(550, doc.y)
    .strokeColor("#cbd5e1")
    .lineWidth(0.6)
    .stroke();

  doc.moveDown(0.35);
}

function paragraph(text, options = {}) {
  doc.font("Helvetica")
    .fontSize(options.size || 9)
    .fillColor(options.color || dark)
    .text(text, {
      lineGap: 2,
      ...options,
    });
}

function bullet(text) {
  doc.font("Helvetica")
    .fontSize(8.8)
    .fillColor(dark)
    .text(`- ${text}`, {
      indent: 5,
      lineGap: 1,
    });
}

// HEADER
doc.font("Helvetica-Bold")
  .fontSize(22)
  .fillColor(dark)
  .text(profile.name);

doc.moveDown(0.2);

doc.font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(emerald)
  .text(profile.title);

doc.moveDown(0.4);

doc.font("Helvetica")
  .fontSize(8.5)
  .fillColor(muted)
  .text(
    `${profile.location} | ${profile.email}`
  );

doc.moveDown(0.2);

doc.fontSize(8.5)
  .fillColor(emerald)
  .text(profile.linkedin, {
    link: profile.linkedin,
    underline: true,
    continued: true,
  })
  .text("  |  ");

doc.fontSize(8.5)
  .fillColor(emerald)
  .text(profile.github, {
    link: profile.github,
    underline: true,
  });

// SUMMARY
heading("Professional Summary");

paragraph(
  `${about.paragraphs.join(" ")} ${about.specialization}.`
);

// SKILLS
heading("Technical Skills");

skillGroups.forEach((group) => {
  doc.font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(dark)
    .text(`${group.title}: `, {
      continued: true,
    });

  doc.font("Helvetica")
    .fontSize(8.8)
    .fillColor(muted)
    .text(group.items.join(", "));
});

// PROJECTS
heading("Projects");

projects
  .filter((project) =>
    project.name === "Personal Developer Portfolio" ||
    project.name === "Food Delivery / Restaurant Web App"||
    project.name === "90 Days of Backend Development"
  )
  .forEach((project) => {
    doc.font("Helvetica-Bold")
      .fontSize(9.5)
      .fillColor(dark)
      .text(project.name, {
        continued: true,
      });

    doc.font("Helvetica")
      .fontSize(8)
      .fillColor(emerald)
      .text(` | ${project.role}`);

    paragraph(project.summary, {
      size: 8.8,
    });

    paragraph(`Tech Stack: ${project.stack.join(", ")}`, {
      size: 8.5,
      color: muted,
    });

    bullet(`Key features: ${project.features.join(", ")}`);

    if (project.repo) {
      doc.font("Helvetica")
        .fontSize(8)
        .fillColor(emerald)
        .text("GitHub Repository", {
          link: project.repo,
          underline: true,
        });
    }
    doc.moveDown(0.4);
    if (project.demo) {
      doc.font("Helvetica")
        .fontSize(8)
        .fillColor(cyan)
        .text("Live Demo", {
          link: project.demo,
          underline: true,
        });
    }

    doc.moveDown(0.4);
  });

// EDUCATION
heading("Education");

doc.font("Helvetica-Bold")
  .fontSize(9.5)
  .fillColor(dark)
  .text(education.degree);

paragraph(
  `${education.college} | ${education.semester} | Expected Graduation: ${education.graduation}`,
  { size: 8.8, color: muted }
);

// FOOTER
doc.moveDown(0.8);

doc.font("Helvetica-Oblique")
  .fontSize(8)
  .fillColor(muted)
  .text(
    "Open to Frontend Developer and React Developer Internship opportunities.",
    { align: "center" }
  );

doc.end();

doc.on("end", () => {
  console.log(`Resume generated successfully: ${outputPath}`);
});
