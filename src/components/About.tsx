import Image from "next/image";
import Link from "next/link";
import { Lightbulb, ClipboardList, MessagesSquare, HeartHandshake } from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    title: "Creative Ideas",
    description: "Modern and unique designs for every space.",
  },
  {
    icon: ClipboardList,
    title: "Smart Planning",
    description: "Well-planned layouts that maximize comfort.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Communication",
    description: "We keep you updated throughout the project.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description: "Your vision is our priority from start to finish.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-offwhite">
      <div className="container-architect grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:mx-0">
          <Image
            src="/images/about-studio.jpg"
            alt="GreennBugg House Deziign"
            fill
            sizes="(max-width: 1024px) 90vw, 40vw"
            className="rounded-lg object-cover shadow-xl"
          />
          <div className="absolute -bottom-5 -right-5 rounded-lg bg-deepgreen-800 px-6 py-5 text-white shadow-lg">
            <h3 className="text-3xl font-bold">10+</h3>
            <p className="text-sm text-white/80">Years Experience</p>
          </div>
        </div>

        <div>
          <span className="eyebrow">About Us</span>
          <h2 className="mb-6 mt-2 text-3xl font-bold leading-tight text-charcoal-900 sm:text-4xl">
            Designing Beautiful Spaces That Feel Like Home
          </h2>
          <p className="mb-6 leading-8 text-charcoal-700">
            At <strong>GreennBugg House Deziign</strong>, we create modern,
            functional, and elegant spaces that reflect your lifestyle. From
            residential homes to commercial interiors, every project is
            designed with creativity, quality, and attention to detail.
          </p>
          <p className="mb-8 leading-8 text-charcoal-700">
            Our goal is simple—turn your ideas into beautiful spaces that are
            comfortable, practical, and built to last.
          </p>

          <div className="mb-10 grid gap-6 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-deepgreen-700/10 text-deepgreen-700">
                  <item.icon size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-charcoal-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/about" className="btn-secondary">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
