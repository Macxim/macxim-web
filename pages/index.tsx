import React from "react";
import Head from "next/head";
import Header from "../components/Header";
import Link from "next/link";
import Image from "next/image";
import { getSortedProjectsData } from "../lib/projects";
import MLetter from "../components/M";

export async function getStaticProps() {
  const allProjectsData = getSortedProjectsData();
  return {
    props: {
      allProjectsData,
    },
  };
}

export default function Home({ allProjectsData }) {
  return (
    <>
      <Head>
        <title>Maxime Laforet - UI Engineer</title>
        <meta name="author" content="Maxime Laforet" />
        <meta
          name="description"
          content="UI Engineer specializing in Next.js, React, and TypeScript. Building polished interfaces where design and code meet."
        />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta property="og:title" content="Maxime Laforet - UI Engineer" />
        <meta property="og:image" content="/maxime-laforet.jpg" />
        <meta
          property="og:description"
          content="UI Engineer specializing in Next.js, React, and TypeScript"
        />
        <meta property="og:url" content="https://macx.im" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@macxim" />
      </Head>
      <Header />

      <main id="main-content" role="main" className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-8">
                <div className="p-8 bg-white border shadow-sm rounded-2xl border-zinc-200">
                  <Image
                    src="/maxime-laforet.jpg"
                    alt="Maxime Laforet"
                    width={96}
                    height={96}
                    className="mb-6 rounded-full"
                    priority
                  />

                  <h1 className="mb-2 text-3xl font-bold text-zinc-900">
                    Maxime Laforet
                  </h1>

                  <p className="mb-6 text-lg text-zinc-600 font-medium">
                    UI Engineer
                  </p>

                  <div className="mb-8 space-y-4 text-zinc-800 leading-relaxed">
                    <p>
                      I bridge the gap between design and
                      development. I specialize in building highly polished interfaces
                      using React, Next.js, and TypeScript, and modern CSS.
                    </p>
                    <p>
                      10+ years turning complex designs into performant,
                      maintainable production code.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mb-6 text-zinc-600">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-zinc-500">Working remotely in Tenerife, Spain</span>
                  </div>

                  <a
                    href="mailto:me@macx.im"
                    className="block w-full px-6 py-3 mb-6 font-medium text-center text-white transition-colors rounded-lg bg-zinc-900 hover:bg-zinc-800"
                  >
                    Get in touch
                  </a>

                  <div className="flex justify-center gap-4 pt-6 border-t border-zinc-200">
                    <a
                      href="https://github.com/macxim/"
                      className="transition-colors text-zinc-400 hover:text-zinc-900"
                      aria-label="GitHub"
                    >
                      <svg className="w-6 h-6 fill-current">
                        <use xlinkHref="#macxim-Svg--github" />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/maximelaforet"
                      className="transition-colors text-zinc-400 hover:text-zinc-900"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-6 h-6 fill-current">
                        <use xlinkHref="#macxim-Svg--linkedin" />
                      </svg>
                    </a>
                    <a
                      href="https://twitter.com/macxim"
                      className="transition-colors text-zinc-400 hover:text-zinc-900"
                      aria-label="Twitter"
                    >
                      <svg className="w-6 h-6 fill-current">
                        <use xlinkHref="#macxim-Svg--twitter" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <section className="lg:col-span-8">
              <div className="p-8 text-white bg-zinc-900 rounded-2xl lg:p-10 mb-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity group-hover:opacity-20 pointer-events-none select-none">
                  <span className="text-8xl font-black md:text-9xl">〃</span>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-white">
                      Side Projects
                    </h2>
                    <span className="px-3 py-1.5 text-xs font-semibold tracking-wider text-zinc-900 uppercase bg-white rounded-full">
                      Featured
                    </span>
                  </div>
                  <div className="space-y-10">
                    {[
                      {
                        title: "Tonefold",
                        url: "https://tonefold.app/",
                        description:
                          "Turns one idea, article or transcript into native posts for LinkedIn, X, Instagram, Facebook, YouTube and more — written in a brand's own voice. Drafts go through human review, get branded graphics designed in the app, then publish or schedule straight to each platform.",
                      },
                      {
                        title: "Ditto",
                        url: "https://ditto.macx.im/",
                        description:
                          "A design-to-code practice space built on deliberate reproduction. Each study is a faithful rebuild of an existing design — an exercise in seeing, measuring, and internalizing the rules of rhythm, contrast, and craft.",
                      },
                    ].map((project) => (
                      <a
                        key={project.title}
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block transition-transform group/item hover:-translate-y-1"
                      >
                        <h3 className="mb-3 text-2xl font-bold text-zinc-100">{project.title}</h3>
                        <p className="text-lg leading-relaxed text-zinc-400 max-w-2xl">
                          {project.description}
                        </p>
                        <div className="flex items-center gap-2 mt-6 font-medium text-white">
                          <span>View Project</span>
                          <svg className="w-4 h-4 transition-transform group-hover/item:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 bg-white border shadow-sm rounded-2xl border-zinc-200 lg:p-10 mb-6">
                <h2 className="mb-6 text-3xl font-bold text-zinc-900">
                  AI Experiments & Lab
                </h2>
                <p className="mb-10 text-zinc-600">
                  A collection of small projects and experiments exploring the intersection of AI and development.
                  Built with Claude, ChatGPT, and Antigravity.
                </p>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {[
                    {
                      title: "Polyprompt",
                      description: "Collaborative multi-agent workspace for complex brainstorming.",
                      url: "https://github.com/Macxim/Polyprompt",
                    },
                    {
                      title: "Fold",
                      description: "Modern multi-asset portfolio tracking application.",
                      url: "https://github.com/Macxim/fold",
                    },
                    {
                      title: "SignalFlow",
                      description: "Transform ideas into multi-platform content with AI brand voices.",
                      url: "https://github.com/Macxim/signalflow",
                    },
                    {
                      title: "Qwot",
                      description: "Minimalist Chrome extension with curated quotes and backgrounds.",
                      url: "https://github.com/Macxim/qwot/",
                    },
                  ].map((project) => (
                    <a
                      key={project.title}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col p-4 transition-all bg-zinc-50 border border-zinc-200 rounded-xl hover:bg-white hover:shadow-md hover:-translate-y-1"
                    >
                      <h3 className="mb-1 text-lg font-bold text-zinc-900 group-hover:text-zinc-700">
                        {project.title}
                      </h3>
                      <p className="text-sm text-zinc-600">
                        {project.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-white border shadow-sm rounded-2xl border-zinc-200 lg:p-10">
                <h2 className="mb-10 text-3xl font-bold text-zinc-900">
                  Featured Work
                </h2>

                <div className="space-y-16">
                  {allProjectsData.map((project, index) => (
                    <React.Fragment key={project.id}>
                      <article key={project.id} className="group">
                        <Link href={`/projects/${project.id}`}>
                          <div className="relative block mb-4 overflow-hidden shadow-sm cursor-pointer rounded-xl bg-zinc-100 aspect-video transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                            <Image
                              src={project.thumb}
                              alt={`${project.title} screenshot`}
                              fill
                              className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                              priority={index === 0}
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 800px"
                            />
                            <div className="absolute inset-0 z-10 transition-colors duration-300 bg-black/0 group-hover:bg-black/5" />
                          </div>
                        </Link>

                        <div className="flex items-start justify-between gap-4 mb-3">
                          <h3 className="text-2xl font-bold text-zinc-900">
                            <Link
                              href={`/projects/${project.id}`}
                              className="transition-colors hover:text-zinc-600"
                            >
                              {project.title}
                            </Link>
                          </h3>
                          {project.date && (
                            <span className="text-sm text-zinc-500 whitespace-nowrap mt-1.5">
                              {new Date(project.date).getFullYear()}
                            </span>
                          )}
                        </div>

                        {project.excerpt && (
                          <p className="mb-4 text-base leading-relaxed text-zinc-600">
                            {project.excerpt}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2">
                          {project.tags &&
                            project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 text-sm rounded-full bg-zinc-100 text-zinc-700"
                              >
                                {tag}
                              </span>
                            ))}
                        </div>
                      </article>
                      <div className="flex items-center">
                        <div
                          aria-hidden="true"
                          className="w-full border-t border-zinc-200"
                        />
                        <div className="relative flex justify-center">
                          <span className="px-2 bg-white text-zinc-500">
                            <MLetter className="w-4 h-4" />
                          </span>
                        </div>
                        <div
                          aria-hidden="true"
                          className="w-full border-t border-zinc-200"
                        />
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
