import Link from "next/link";

export function Footer() {
  const links = [
    { title: "Home", href: "/" },
    { title: "Single-Origin Beans", href: "/beans" },
    { title: "Roasting Process", href: "/roasting" },
    { title: "Neighborhood Cafés", href: "/cafes" },
  ];

  return (
    <footer className="mt-16 border-t border-stone-800 bg-stone-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Roast<span className="text-amber-500">Craft</span>
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-6 text-stone-400">
            Small-batch specialty coffee roasted in-house and served across
            three neighborhood cafés.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-widest text-white">
            EXPLORE
          </h3>
          <div className="mt-4 flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-stone-400 transition hover:text-amber-400"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-widest text-white">
            HOURS
          </h3>
          <div className="mt-4 space-y-2 text-sm text-stone-400">
            <p>Mon – Fri: 7:00 AM – 6:00 PM</p>
            <p>Sat – Sun: 8:00 AM – 5:00 PM</p>
            <p>hello@roastcraft.coffee</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 border-t border-stone-800 px-6 py-5 text-xs text-stone-500 sm:flex-row">
        <p>© 2026 RoastCraft Coffee Roasters</p>
        <p>Built with Next.js App Router & Tailwind CSS</p>
      </div>
    </footer>
  );
}
