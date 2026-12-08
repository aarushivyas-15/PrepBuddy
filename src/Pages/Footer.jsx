function Footer() {
  const cols = [
    {
      title: "Product",
      links: [
        "Features",
        "Career Paths",
        "Resume Builder",
        "ATS Analyzer",
        "Pricing",
      ],
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Contact", "Press"],
    },
    {
      title: "Resources",
      links: [
        "Roadmaps",
        "Interview Prep",
        "DSA Sheets",
        "Mock Tests",
        "Community",
      ],
    },
    {
      title: "Legal",
      links: ["Privacy", "Terms", "Security", "Cookies", "GDPR"],
    },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-xl">
                🚀
              </div>

              <h2 className="text-xl font-bold">
                CareerOS <span className="text-blue-500">AI</span>
              </h2>
            </div>

            <p className="text-sm text-gray-400 mt-4 max-w-xs leading-6">
              One platform. Every step to your dream job. Prepare, build, track,
              and land your next role.
            </p>

            <p className="text-xs text-gray-500 mt-6">
              © 2026 CareerOS AI. All rights reserved.
            </p>
          </div>

          {/* Footer Links */}
          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold mb-4">{col.title}</h3>

              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="text-sm text-gray-400 hover:text-blue-400 transition"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
