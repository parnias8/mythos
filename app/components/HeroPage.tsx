
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type HeroPageProps = {
  name: string;
  image: string;
  backstory: string;
  parents: string;
  wife: string;
  children: string;
  myths: {
    title: string;
    description: string;
  }[];
  facts: string[];
};

const sectionNames = [
  "BACKSTORY",
  "FAMILY",
  "MYTHS & LEGENDS",
  "DID YOU KNOW?",
];

export default function HeroPage({
  name,
  image,
  backstory,
  parents,
  wife,
  children,
  myths,
  facts,
}: HeroPageProps) {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.index
            );

            setActiveSection(index);
          }
        });
      },
      {
        threshold: 0.4,
      }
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
          bg-[url('/images/stars.png')]
          bg-cover
          bg-center
          bg-fixed
        "
      >
        {/* Main Card */}
        <div
          className="
            relative
            max-w-280
            mx-auto
            mt-36
            rounded-[42px]
            border border-white/40
            bg-black/10
          "
        >
          {/* Curved Hero Name */}
          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
              -top-56.25
              w-105
              h-45
              z-30
              pointer-events-none
            "
          >
            <svg
              viewBox="0 0 420 180"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <path
                  id="heroNameArc"
                  d="M 55 135 Q 210 5 365 135"
                  fill="none"
                />
              </defs>

              <text
                fill="white"
                fontSize="58"
                className="
                  font-(family-name:--font-montage)
                  tracking-[0.08em]
                "
              >
                <textPath
                  href="#heroNameArc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {name}
                </textPath>
              </text>
            </svg>
          </div>

          {/* Hero Statue */}
          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
              -top-36
              w-75
              h-75
              rounded-full
              border border-white/50
              overflow-hidden
              bg-[#00030d]
              z-20
            "
          >
            <Image
              src={image}
              alt={name}
              fill
              sizes="300px"
              className="object-cover grayscale"
            />
          </div>

          {/* Backstory */}
          <section
            ref={(el) => {
              sectionsRef.current[0] = el;
            }}
            data-index="0"
            className={`
              min-h-[70vh]
              pt-[175px]
              px-10 md:px-14
              pb-16
              flex flex-col justify-center
              transition-all duration-700
              ${
                activeSection === 0
                  ? "opacity-100 translate-y-0"
                  : "opacity-40 translate-y-8"
              }
            `}
          >
            <h2
              className="
                font-[family-name:var(--font-montage)]
                text-2xl md:text-3xl
                tracking-[0.12em]
                mb-7
              "
            >
              BACKSTORY
            </h2>

            <p
              className="
                max-w-[900px]
                text-lg md:text-xl
                leading-relaxed
                tracking-wide
              "
            >
              {backstory}
            </p>
          </section>

          <div className="border-t border-white/20" />

          {/* Family: Parents, Wife, Children */}
          <section
            ref={(el) => {
              sectionsRef.current[1] = el;
            }}
            data-index="1"
            className={`
              min-h-[80vh]
              px-10 md:px-14
              py-20
              flex flex-col justify-center
              transition-all duration-700
              ${
                activeSection === 1
                  ? "opacity-100 translate-y-0"
                  : "opacity-40 translate-y-8"
              }
            `}
          >
            <h2
              className="
                font-[family-name:var(--font-montage)]
                text-2xl md:text-3xl
                tracking-[0.12em]
                mb-12
              "
            >
              FAMILY
            </h2>

            <div className="space-y-10 text-lg md:text-xl tracking-wide">
              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3 className="mb-2 text-white/60">Parents</h3>
                <p>{parents}</p>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3 className="mb-2 text-white/60">Wife</h3>
                <p>{wife}</p>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3 className="mb-2 text-white/60">Children</h3>
                <p>{children}</p>
              </div>
            </div>
          </section>

          <div className="border-t border-white/20" />

          {/* Myths & Legends */}
          <section
            ref={(el) => {
              sectionsRef.current[2] = el;
            }}
            data-index="2"
            className={`
              min-h-[80vh]
              px-10 md:px-14
              py-20
              flex flex-col justify-center
              transition-all duration-700
              ${
                activeSection === 2
                  ? "opacity-100 translate-y-0"
                  : "opacity-40 translate-y-8"
              }
            `}
          >
            <h2
              className="
                font-[family-name:var(--font-montage)]
                text-2xl md:text-3xl
                tracking-[0.12em]
                mb-12
              "
            >
              MYTHS & LEGENDS
            </h2>

            <div className="space-y-12 text-lg md:text-xl tracking-wide">
              {myths.map((myth) => (
                <article
                  key={myth.title}
                  className="transition-transform duration-300 hover:translate-x-2"
                >
                  <h3 className="mb-4 text-xl md:text-2xl">
                    {myth.title}
                  </h3>

                  <p className="max-w-[900px] leading-relaxed">
                    {myth.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <div className="border-t border-white/20" />

          {/* Did You Know */}
          <section
            ref={(el) => {
              sectionsRef.current[3] = el;
            }}
            data-index="3"
            className={`
              min-h-[80vh]
              px-10 md:px-14
              py-20
              flex flex-col justify-center
              transition-all duration-700
              ${
                activeSection === 3
                  ? "opacity-100 translate-y-0"
                  : "opacity-40 translate-y-8"
              }
            `}
          >
            <h2
              className="
                font-[family-name:var(--font-montage)]
                text-2xl md:text-3xl
                tracking-[0.12em]
                mb-10
              "
            >
              DID YOU KNOW?
            </h2>

            <ul
              className="
                max-w-[900px]
                list-disc
                pl-7
                space-y-5
                text-lg md:text-xl
                leading-relaxed
                tracking-wide
              "
            >
              {facts.map((fact, index) => (
                <li
                  key={index}
                  className="
                    transition-transform
                    duration-300
                    hover:translate-x-2
                  "
                >
                  {fact}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
