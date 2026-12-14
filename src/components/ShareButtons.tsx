const targets = (url: string, title: string) => {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { label: "Pinterest", href: `https://pinterest.com/pin/create/button/?url=${u}&description=${t}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { label: "E-mail", href: `mailto:?subject=${t}&body=${u}` },
  ];
};

export function ShareButtons({ url, title }: { url: string; title: string }) {
  return (
    <div>
      <h2 className="text-xl">Partager cette recette</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {targets(url, title).map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-foret/40 px-4 py-2 text-sm font-medium transition-colors hover:bg-foret hover:text-ivoire"
            >
              {item.label}
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
