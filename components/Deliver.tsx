import Image from "next/image";
import Link from "next/link";
import { BikeIcon } from "./icons";
import { Reveal } from "./Motion";

const points = [
  ["Manage deliveries", "Accept orders, view delivery details and update each order’s status as you go."],
  ["Better routes", "Get the best route when you’re carrying several orders."],
  ["Serve your community", "Earn rewards while serving fellow students during the blessed month."],
];

export function Deliver({ photo }: { photo: string | null }) {
  return (
    <section id="deliver" className="wrap grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
      <div className="arch group relative mx-auto aspect-square w-full max-w-md overflow-hidden bg-lamp">
        {photo ? (
          <Image src={photo} alt="A delivery partner carrying meals" fill sizes="(min-width: 768px) 28rem, 90vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center text-deep">
            <div className="transition-transform duration-500 group-hover:translate-x-4 [&>svg]:h-44 [&>svg]:w-44 [&>svg]:stroke-[1.2]">
              <BikeIcon />
            </div>
          </div>
        )}
      </div>
      <div>
        <h2 className="h2">Carry an iftar to a friend</h2>
        <p className="mt-5 text-lg text-ink/75">Join as a delivery partner this Ramadan. You use the same majlisGo app and choose the partner role.</p>
        <ul className="mt-8 space-y-5">
          {points.map(([title, text], i) => (
            <Reveal as="li" delay={i * 0.1} key={title} className="border-l-4 border-leaf pl-4">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-ink/75">{text}</p>
            </Reveal>
          ))}
        </ul>
        <Link href="/#download" className="btn btn-leaf nudge mt-9">Download and join</Link>
      </div>
    </section>
  );
}
