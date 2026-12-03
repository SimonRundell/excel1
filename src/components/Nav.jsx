import { useLocation, useNavigate } from "react-router-dom";

const PAGES = [
  { slug: "", label: "Home" },
  { slug: "basics", label: "Formula basics" },
  { slug: "lookup", label: "Functions" },
  { slug: "practice", label: "Practice worksheets" },
  { slug: "quiz", label: "Quick-fire quiz" },
  { slug: "cheatsheet", label: "Cheat sheet" },
];

/** Which top-level nav tab should read as selected for a given route path. */
function parentSlug(pathname) {
  const path = pathname.replace(/^\/+/, "");
  if (path.startsWith("fn/")) return "lookup";
  if (path.startsWith("prac/") || path === "practice") return "practice";
  return path;
}

export default function Nav() {
  const location = useLocation();
  const navigate = useNavigate();
  const current = parentSlug(location.pathname);

  return (
    <nav className="subnav" aria-label="Pages">
      <div className="wrap" role="tablist" aria-label="Site pages">
        {PAGES.map((page) => (
          <button
            key={page.slug || "home"}
            className="page-tab"
            role="tab"
            aria-selected={current === page.slug}
            onClick={() => navigate("/" + page.slug)}
          >
            {page.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
