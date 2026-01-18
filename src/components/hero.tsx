import { DATA } from "@/data/resume";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "./ui/button";
import { Icons } from "./icons";

export function Hero() {
  return (
    <section id="hero">
      <div className="mx-auto w-full max-w-5xl space-y-8 mt-20">
        <div className="relative flex items-center justify-center w-full min-h-24">
          <div className="absolute left-0">
            <Avatar className="size-24 rounded-full">
              <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
          </div>
          <span className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
            Hi, I{"'"}m
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex-col flex flex-1 space-y-1.5">
            <div className="flex">
              <span
                className="inline-block text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  transform: "translateY(-8px) translateZ(0px)",
                }}
              >
                {DATA.name} 👋
              </span>
            </div>
            <div className="flex">
              <span
                className="inline-block max-w-[600px] md:text-xl"
                style={{
                  opacity: 1,
                  filter: "blur(0px)",
                  transform: "translateY(-8px) translateZ(0px)",
                }}
              >
                {DATA.description}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-8 flex gap-4">
          <Button asChild>
            <Link href="/resume.pdf">
              <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Resume / CV
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={`mailto:${DATA.contact.email}`}>
              <Icons.email className="mr-2 h-4 w-4" />
              Get in touch
            </Link>
          </Button>
        </div>
        <div className="mt-8 flex gap-2">
          {Object.values(DATA.contact.social).map((social) => {
            if (!social.navbar) return null;
            return (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 dark:text-gray-300 flex items-center gap-2"
              >
                <span className="size-6">
                  <social.icon />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
