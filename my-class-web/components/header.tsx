import Link from "next/link";

export function Header() {
  const links = [
    { title: "Beans", href: "/beans" },
    { title: "Roasting", href: "/roasting" },
    { title: "Cafés", href: "/cafes" },
  ];

  return (
    <header className="absolute top-0 z-30 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-white"
        >
          Roast<span className="text-amber-500">Craft</span>
        </Link>

        <nav className="flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent pb-1 text-sm font-medium text-stone-200 transition hover:border-amber-500 hover:text-amber-400"
            >
              {link.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
