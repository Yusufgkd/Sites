
// Tema geçişi ve yıl güncelleme (tek kopya)
(function() {
	const stored = localStorage.getItem('theme');
	const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
	const initial = stored || (prefersLight ? 'light' : 'dark');
	document.documentElement.setAttribute('data-theme', initial);

	function updateToggleButton() {
		const btn = document.getElementById('theme-toggle');
		if (!btn) return;
		const isLight = document.documentElement.getAttribute('data-theme') === 'light';
		btn.textContent = isLight ? '🌙' : '☀️';
		btn.setAttribute('aria-label', isLight ? 'Karanlık temaya geç' : 'Aydınlık temaya geç');
		btn.title = isLight ? 'Karanlık temaya geç' : 'Aydınlık temaya geç';
	}

	function setTheme(next) {
		document.documentElement.setAttribute('data-theme', next);
		localStorage.setItem('theme', next);
		updateToggleButton();
	}

	const toggleBtn = document.getElementById('theme-toggle');
	if (toggleBtn) {
		toggleBtn.addEventListener('click', function() {
			const current = document.documentElement.getAttribute('data-theme') || 'dark';
			setTheme(current === 'light' ? 'dark' : 'light');
		});
	}

	updateToggleButton();
})();

// Yıl
const yilEl = document.getElementById('yil');
if (yilEl) {
	yilEl.textContent = new Date().getFullYear();
}


