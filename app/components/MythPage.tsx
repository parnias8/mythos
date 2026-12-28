
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type MythPageProps = {
  name: string;
  image: string;
  characters: {
    name: string;
    description: string;
  }[];
  relations: {
    title: string;
    description: string;
  }[];
  story: string;
  facts: string[];
};

export default function MythPage({
  name,
  image,
  characters,
  relations,
  story,
  facts,
}: MythPageProps) {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionsRef.current.indexOf(
              entry.target as HTMLElement
            );

            if (index !== -1) {
              setActiveSection(index);
            }
          }
        });
      },
      { threshold: 0.4 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-[#00030d] text-white">
      <section
        className="
          min-h-screen
          px-5 md:px-12
          pt-24 md:pt-28
          pb-32
          bg-[url('/images/stars.jpeg')]
          bg-cover bg-center bg-fixed
        "
      >
        <div className="relative max-w-[1120px] mx-auto mt-36 rounded-[42px] border border-white/40 bg-black/10">

          {/* Curved Myth Title */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-[209px] w-[620px] h-[200px] z-30 pointer-events-none">
            <svg
              viewBox="0 0 620 200"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <path
                  id="mythNameArc"
                  d="M 35 100 Q 310 -55 585 100"
                />
              </defs>

              <text
                fill="white"
                fontSize={
                  name.length > 12
                    ? 38
                    : name.length > 8
                    ? 46
                    : 58
                }
                className="font-(family-name:--font-montage)"
                letterSpacing="3"
              >
                <textPath
                  href="#mythNameArc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {name}
                </textPath>
              </text>
            </svg>
          </div>

          {/* Circular Statue Image */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-[150px] w-[300px] h-[300px] rounded-full border border-white/50 overflow-hidden bg-[#00030d] z-20">
            <Image
              src={image}
              alt={name}
              fill
              sizes="300px"
              className="object-cover grayscale"
              priority
            />
          </div>

          {/* CHARACTERS */}
          <section
            ref={(el) => {
              sectionsRef.current[0] = el;
            }}
            className={`min-h-[70vh] pt-[175px] px-10 md:px-14 pb-16 flex flex-col justify-center transition-all duration-700 ${
              activeSection === 0
                ? "opacity-100 translate-y-0"
                : "opacity-40 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-(family-name:--font-montage) tracking-wider mb-10">
              CHARACTERS
            </h2>

            <div className="flex flex-col gap-8">
              {characters.map((character, index) => (
                <div key={index}>
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">
                    {character.name}
                  </h3>

                  <p className="text-white/70 leading-8 text-sm md:text-base">
                    {character.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="border-t border-white/20" />

          {/* THEIR RELATIONS */}
          <section
            ref={(el) => {
              sectionsRef.current[1] = el;
            }}
            className={`min-h-[80vh] px-10 md:px-14 py-20 flex flex-col justify-center transition-all duration-700 ${
              activeSection === 1
                ? "opacity-100 translate-y-0"
                : "opacity-40 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-(family-name:--font-montage) tracking-wider mb-10">
              THEIR RELATIONS
            </h2>

            <div className="flex flex-col gap-8">
              {relations.map((relation, index) => (
                <div key={index}>
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">
                    {relation.title}
                  </h3>

                  <p className="text-white/70 leading-8 text-sm md:text-base">
                    {relation.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="border-t border-white/20" />

          {/* THE STORY */}
          <section
            ref={(el) => {
              sectionsRef.current[2] = el;
            }}
            className={`min-h-[80vh] px-10 md:px-14 py-20 flex flex-col justify-center transition-all duration-700 ${
              activeSection === 2
                ? "opacity-100 translate-y-0"
                : "opacity-40 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-(family-name:--font-montage) tracking-wider mb-10">
              THE STORY
            </h2>

            <p className="text-white/70 leading-9 text-sm md:text-base whitespace-pre-line">
              {story}
            </p>
          </section>

          <div className="border-t border-white/20" />

          {/* DID YOU KNOW */}
          <section
            ref={(el) => {
              sectionsRef.current[3] = el;
            }}
            className={`min-h-[80vh] px-10 md:px-14 py-20 flex flex-col justify-center transition-all duration-700 ${
              activeSection === 3
                ? "opacity-100 translate-y-0"
                : "opacity-40 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-(family-name:--font-montage) tracking-wider mb-10">
              DID YOU KNOW?
            </h2>

            <ul className="flex flex-col gap-6">
              {facts.map((fact, index) => (
                <li
                  key={index}
                  className="flex gap-4 text-white/70 leading-8 text-sm md:text-base"
                >
                  <span className="text-white/50">✦</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
