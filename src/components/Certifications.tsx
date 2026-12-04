import Image from "next/image";
import { certifications } from "@/lib/content";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./Section";

const linkClass = "text-accent text-sm font-medium underline underline-offset-4";

export default function Certifications() {
  return (
    <Section id="certifications" className="border-border border-b">
      <SectionHeading label="Certifications" title="Courses completed" />

      <ul className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        {certifications.map((certification, i) => (
          <Reveal
            key={certification.title}
            as="li"
            delay={i * 70}
            className="border-border border-t pt-6"
          >
            <article className="grid gap-5">
              <div className="flex aspect-[3/2] items-center justify-center">
                <Image
                  {...certification.image}
                  alt=""
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <p className="text-text-muted text-sm">{certification.issuer}</p>
                <h3 className="pretty mt-1.5 text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
                  {certification.title}
                </h3>
                <p className="text-text-muted mt-3 text-sm">
                  Issued <time dateTime={certification.dateTime}>{certification.issued}</time>
                </p>
                {certification.credentialId ? (
                  <p className="text-text-muted mt-1 text-sm">
                    Credential ID: {certification.credentialId}
                  </p>
                ) : null}

                {certification.certificate && certification.verification ? (
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <a href={certification.certificate} className={linkClass}>
                      View certificate (PDF)
                    </a>
                    <a href={certification.verification} className={linkClass}>
                      Verify credential
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
