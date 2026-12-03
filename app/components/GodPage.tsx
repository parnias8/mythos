"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type GodPageProps = {
  name: string;
  image: string;
  backstory: string;
  domains: string;
  symbols: string;
  parents: string;
  siblings: string;
  consort: string;
  facts: string[];
};

export default function GodPage({
  name,
  image,
  backstory,
  domains,
  symbols,
  parents,
  siblings,
  consort,
  facts,
}: GodPageProps) {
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
      if (section) {
        observer.observe(section);
      }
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
            max-w-[1120px]
            mx-auto
            mt-36
            rounded-[42px]
            border border-white/40
            bg-black/10
          "
        >
          {/* Curved God Name */}
          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
              -top-[225px]
              w-[420px]
              h-[180px]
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
                  id="godNameArc"
                  d="M 55 135 Q 210 5 365 135"
                  fill="none"
                />
              </defs>

              <text
                fill="white"
                fontSize="58"
                className="
                  font-[family-name:var(--font-montage)]
                  tracking-[0.08em]
                "
              >
                <textPath
                  href="#godNameArc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {name}
                </textPath>
              </text>
            </svg>
          </div>

          {/* God Statue */}
          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
              -top-[150px]
              w-[300px]
              h-[300px]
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

          {/* Divider */}
          <div className="border-t border-white/20" />

          {/* Attributes */}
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
              ATTRIBUTES
            </h2>

            <div className="space-y-10 text-lg md:text-xl tracking-wide">
              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3>Domains</h3>
                <p>{domains}</p>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3>Symbols</h3>
                <p>{symbols}</p>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3>Parents</h3>
                <p>{parents}</p>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3>Siblings</h3>
                <p>{siblings}</p>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-2">
                <h3>Consort</h3>
                <p>{consort}</p>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="border-t border-white/20" />

          {/* Did You Know */}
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