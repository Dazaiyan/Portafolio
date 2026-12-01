"use client";

import Image from "next/image";
import { ArrowUpRight, ClipboardList, Github, Smartphone } from "lucide-react";
import { useLocale } from "./locale-provider";

type Project = {
  title: string;
  titleEn?: string;
  type: string;
  typeEs?: string;
  description: string;
  descriptionEn?: string;
  techStack: string[];
  codeUrl?: string;
  liveUrl?: string;
  appStoreUrl?: string;
  privateCode?: boolean;
  image?: string;
  imageFit?: "contain";
};

const projects: Project[] = [
  {
    title: "Vellum",
    type: "Web App",
    typeEs: "Aplicación web",
    description: "Plataforma de facturación electrónica para negocios en Ecuador que integra el SRI, punto de venta, inventario y reportes. Cofundador y desarrollador full stack.",
    descriptionEn: "Electronic invoicing platform for businesses in Ecuador with SRI integration, point of sale, inventory, and reporting. Co-founder and full-stack developer.",
    techStack: ["React", "Node.js", "SQL"],
    codeUrl: "https://github.com/Luxtar90/vellumfront",
    liveUrl: "https://vellumec.com/",
    privateCode: true,
    image: "/vellum-dashboard.webp",
  },
  {
    title: "DazaCLI",
    type: "AI CLI",
    typeEs: "CLI con IA",
    description: "Asistente de terminal con Google Gemini que usa llamadas a funciones para gestionar archivos locales y consultar fuentes web.",
    descriptionEn: "Terminal assistant powered by Google Gemini that uses function calling to manage local files and query web sources.",
    techStack: ["Node.js", "TypeScript", "Google Gemini"],
    codeUrl: "https://github.com/Dazaiyan/DazaCLI",
    image: "/dazacli.webp",
  },
  {
    title: "Lupio Pet",
    type: "Mobile app",
    typeEs: "Aplicación móvil",
    description: "Aplicación multiplataforma para crear perfiles digitales de mascotas, publicar alertas y descubrir eventos. Colaboré como desarrollador móvil full stack, diseñando APIs REST y trabajando en la sincronización de datos y la optimización de la interfaz.",
    descriptionEn: "Cross-platform app for creating digital pet profiles, posting lost-pet alerts, and discovering events. I contributed as a full-stack mobile developer, designing REST APIs and working on data synchronisation and UI optimisation.",
    techStack: ["iOS", "Android", "REST APIs"],
    liveUrl: "https://lupio.pet/",
    appStoreUrl: "https://apps.apple.com/us/app/lupio-pet/id6755320290",
    image: "/lupio-logo.png",
    imageFit: "contain",
  },
  {
    title: "Daza Dental Studio",
    type: "Clinical software",
    typeEs: "Software clínico",
    description: "Desarrollé un sistema de gestión clínica que reúne los expedientes de pacientes, los historiales de tratamiento y la agenda de citas. Redujo la carga administrativa en más del 30 %.",
    descriptionEn: "I built a clinical management system that brings together patient records, treatment histories, and appointment scheduling. It reduced administrative overhead by more than 30%.",
    techStack: [],
    liveUrl: "https://dds-software-t2n4-jbf2pr2zw-juans-projects-c1a661cb.vercel.app/login",
    image: "/softwaredds.png",
  },
  {
    title: "Minecraft OpenGL",
    titleEn: "Minecraft OpenGL",
    type: "Graphics",
    typeEs: "Gráficos",
    description: "Implementación práctica estilo Minecraft utilizando OpenGL, con renderizado básico y manipulación 3D.",
    descriptionEn: "Practical Minecraft-style implementation using OpenGL, with basic rendering and 3D manipulation.",
    techStack: ["OpenGL", "Python"],
    codeUrl: "https://github.com/Dazaiyan/MINECRAFT-OPENGL",
    image: "/Minecraft-OpenGL.jpeg",
  },
  {
    title: "Minimalist Shop",
    titleEn: "Minimalist Shop",
    type: "Web App",
    typeEs: "Aplicación web",
    description: "Tienda virtual minimalista construida con Vue y Vite, enfocada en simplicidad, velocidad y UX limpia.",
    descriptionEn: "Minimalist online store built with Vue and Vite, focused on simplicity, speed, and a clean UX.",
    techStack: ["Vue", "Vite", "CSS"],
    codeUrl: "https://github.com/Dazaiyan/Tienda_Vue",
    image: "/Minimalist-Shop.png",
  },
  {
    title: "Parkitia",
    titleEn: "Parkitia",
    type: "Web App",
    typeEs: "Aplicación web",
    description: "Aplicación de gestión de parqueaderos desarrollada con Next.js y Tailwind, enfocada en eficiencia y diseño moderno.",
    descriptionEn: "Parking management app built with Next.js and Tailwind, focused on efficiency and modern design.",
    techStack: ["Next.js", "Tailwind", "TypeScript"],
    codeUrl: "https://github.com/MiguelZea12/parkintia-front",
    image: "/Parkitia.JPG",
  },
];

export function ProjectsSection() {
  const { locale } = useLocale();
  const isSpanish = locale === "es";
  const heading = isSpanish ? "Proyectos" : "Projects";
  const buttonLabel = isSpanish ? "Código" : "Code";

  return (
    <section id="portfolio" className="space-y-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">{heading}</h2>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="relative overflow-hidden rounded-xl border border-slate-200 bg-transparent p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-slate-300" />
            <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              {project.image ? (
                <Image src={project.image} alt={project.title} fill className={project.imageFit === "contain" ? "object-contain p-8" : "object-cover"} sizes="(min-width: 640px) 50vw, 100vw" priority />
              ) : (
                <div className="grid h-full place-items-center text-muted" aria-hidden="true">
                  <ClipboardList className="h-14 w-14" strokeWidth={1.25} />
                </div>
              )}
            </div>

            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-semibold text-slate-900">
                {isSpanish ? project.title : project.titleEn ?? project.title}
              </h3>
              <span className="inline-block rounded-xl bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {isSpanish ? project.typeEs ?? project.type : project.type}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isSpanish ? project.description : project.descriptionEn ?? project.description}
            </p>

            {project.techStack.length > 0 && <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="inline-flex items-center rounded-xl bg-slate-100 px-3 py-1 text-xs text-slate-700">
                  {tech}
                </span>
              ))}
            </div>}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-900 bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-800"
                >
                  {isSpanish ? "Visitar sitio" : "Visit website"}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
              {project.appStoreUrl && (
                <a
                  href={project.appStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[var(--card-border)] px-4 py-2 font-medium text-[var(--foreground)] transition hover:bg-[var(--icon-bg)]"
                >
                  <Smartphone aria-hidden="true" className="h-4 w-4" />
                  App Store
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 font-medium transition ${project.liveUrl ? "border-[var(--card-border)] text-[var(--foreground)] hover:bg-[var(--icon-bg)]" : "border-slate-900 bg-slate-900 text-white hover:bg-slate-800"}`}
                >
                  <Github aria-hidden="true" className="h-4 w-4" />
                  {project.privateCode ? (isSpanish ? "GitHub privado" : "Private GitHub") : buttonLabel}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
