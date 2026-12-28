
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
        threshold: 0.25,
      }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const sectionClass = (index: number) => `
    transition-all duration-700
    ${
      activeSection === index
        ? "opacity-100 translate-y-0"
        : "opacity-50 translate-y-4"
    }
  `;

  return (
    <main className="min-h-screen bg-[#00030d] text-white overflow-hidden">
      <section
        className="
          min-h-screen
          px-3 sm:px-5 md:px-12
          pt-20 sm:pt-24 md:pt-28
          pb-16 md:pb-32
          bg-[url('/images/stars.jpeg')]
          bg-cover bg-center
          bg-scroll md:bg-fixed
        "
      >
        {/* Main Card */}
        <div
          className="
            relative
            w-full max-w-[1120px]
            mx-auto
            mt-32 sm:mt-36 md:mt-36
            rounded-[26px] sm:rounded-[34px] md:rounded-[42px]
            border border-white/40
            bg-black/10
          "
        >
          {/* Curved Hero Name */}
          <div
            className="
              absolute
              left-1/2 -translate-x-1/2
              -top-[132px] sm:-top-44 md:-top-56
              w-[270px] sm:w-[340px] md:w-[420px]
              h-[125px] sm:h-[155px] md:h-[180px]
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
                className="font-[family-name:var(--font-montage)] tracking-[0.08em]"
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
              left-1/2 -translate-x-1/2
              -top-[85px] sm:-top-28 md:-top-36
              w-[155px] h-[155px]
              sm:w-[210px] sm:h-[210px]
              md:w-[260px] md:h-[260px]
              lg:w-[300px] lg:h-[300px]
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
              sizes="(max-width: 640px) 155px, (max-width: 768px) 210px, 300px"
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
              min-h-[55vh] sm:min-h-[65vh] md:min-h-[70vh]
              pt-[100px] sm:pt-[130px] md:pt-[175px]
              px-5 sm:px-8 md:px-14
              pb-12 md:pb-16
              flex flex-col justify-center
              ${sectionClass(0)}
            `}
          >
            <h2 className="
              font-[family-name:var(--font-montage)]
              text-xl sm:text-2xl md:text-3xl
              tracking-[0.12em]
              mb-5 md:mb-7
            ">
              BACKSTORY
            </h2>

            <p className="
              max-w-[900px]
              text-base sm:text-lg md:text-xl
              leading-relaxed
              tracking-wide
            ">
              {backstory}
            </p>
          </section>

          <div className="border-t border-white/20" />

          {/* Family */}
          <section
            ref={(el) => {
              sectionsRef.current[1] = el;
            }}
            data-index="1"
            className={`
              min-h-[55vh] sm:min-h-[65vh] md:min-h-[80vh]
              px-5 sm:px-8 md:px-14
              py-14 sm:py-16 md:py-20
              flex flex-col justify-center
              ${sectionClass(1)}
            `}
          >
            <h2 className="
              font-[family-name:var(--font-montage)]
              text-xl sm:text-2xl md:text-3xl
              tracking-[0.12em]
              mb-8 md:mb-12
            ">
              FAMILY
            </h2>

            <div className="space-y-8 md:space-y-10 text-base sm:text-lg md:text-xl tracking-wide">
              <div>
                <h3 className="mb-2 text-white/60">Parents</h3>
                <p>{parents}</p>
              </div>

              <div>
                <h3 className="mb-2 text-white/60">Wife</h3>
                <p>{wife}</p>
              </div>

              <div>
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
              min-h-[55vh] sm:min-h-[65vh] md:min-h-[80vh]
              px-5 sm:px-8 md:px-14
              py-14 sm:py-16 md:py-20
              flex flex-col justify-center
              ${sectionClass(2)}
            `}
          >
            <h2 className="
              font-[family-name:var(--font-montage)]
              text-xl sm:text-2xl md:text-3xl
              tracking-[0.12em]
              mb-8 md:mb-12
            ">
              MYTHS & LEGENDS
            </h2>

            <div className="space-y-10 md:space-y-12 text-base sm:text-lg md:text-xl tracking-wide">
              {myths.map((myth) => (
                <article key={myth.title}>
                  <h3 className="mb-3 md:mb-4 text-lg sm:text-xl md:text-2xl">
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
              min-h-[55vh] sm:min-h-[65vh] md:min-h-[80vh]
              px-5 sm:px-8 md:px-14
              py-14 sm:py-16 md:py-20
              flex flex-col justify-center
              ${sectionClass(3)}
            `}
          >
            <h2 className="
              font-[family-name:var(--font-montage)]
              text-xl sm:text-2xl md:text-3xl
              tracking-[0.12em]
              mb-8 md:mb-10
            ">
              DID YOU KNOW?
            </h2>

            <ul className="
              max-w-[900px]
              list-disc pl-5 md:pl-7
              space-y-4 md:space-y-5
              text-base sm:text-lg md:text-xl
              leading-relaxed tracking-wide
            ">
              {facts.map((fact, index) => (
                <li key={index}>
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
