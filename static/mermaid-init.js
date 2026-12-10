// Renders ```mermaid code blocks as diagrams. Opt in per page with:
//   [extra]
//   scripts = ["mermaid-init.js"]
(function () {
	var blocks = document.querySelectorAll('pre code[data-lang="mermaid"]');
	if (!blocks.length) return;

	blocks.forEach(function (code) {
		var pre = code.closest("pre");
		var target = pre.closest(".pre-container") || pre;
		var el = document.createElement("pre");
		el.className = "mermaid";
		el.textContent = code.textContent;
		target.replaceWith(el);
	});

	var root = document.documentElement.dataset.theme;
	var dark = root ? root === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;

	import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs").then(function (m) {
		m.default.initialize({ startOnLoad: false, theme: dark ? "dark" : "default", flowchart: { curve: "linear" } });
		m.default.run({ querySelector: "pre.mermaid" });
	});
})();
