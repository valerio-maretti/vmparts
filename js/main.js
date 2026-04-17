// VM Parts — vanilla JS (slider, lightbox, mobile menu)

(() => {
	// ---------- Mobile menu ----------
	const toggle = document.querySelector('.nav-toggle');
	const nav = document.querySelector('.nav');
	if (toggle && nav) {
		toggle.addEventListener('click', () => {
			const open = nav.classList.toggle('is-open');
			toggle.setAttribute('aria-expanded', String(open));
		});
		nav.querySelectorAll('a').forEach(a =>
			a.addEventListener('click', () => nav.classList.remove('is-open'))
		);
	}

	// ---------- Hero slider ----------
	const slides = document.querySelectorAll('.slide');
	const dots = document.querySelectorAll('.slide-dots button');
	if (slides.length > 1) {
		let current = 0;
		const go = (i) => {
			slides[current].classList.remove('is-active');
			dots[current]?.classList.remove('is-active');
			current = (i + slides.length) % slides.length;
			slides[current].classList.add('is-active');
			dots[current]?.classList.add('is-active');
		};
		dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
		setInterval(() => go(current + 1), 6000);
	}

	// ---------- Lightbox ----------
	const triggers = document.querySelectorAll('[data-lightbox]');
	if (triggers.length && typeof HTMLDialogElement !== 'undefined') {
		const group = {};
		triggers.forEach(t => {
			const g = t.dataset.lightbox;
			(group[g] ||= []).push(t.href);
		});

		const dlg = document.createElement('dialog');
		dlg.className = 'lightbox';
		dlg.innerHTML = `
			<div class="lightbox-inner">
				<img alt="" />
				<button class="lb-btn lb-close" aria-label="Chiudi">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
				</button>
				<button class="lb-btn lb-prev" aria-label="Precedente">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
				</button>
				<button class="lb-btn lb-next" aria-label="Successiva">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
				</button>
				<div class="lb-counter"></div>
			</div>`;
		document.body.appendChild(dlg);

		const img = dlg.querySelector('img');
		const counter = dlg.querySelector('.lb-counter');
		let set = [], idx = 0;

		const render = () => {
			img.src = set[idx];
			counter.textContent = `${idx + 1} / ${set.length}`;
			dlg.querySelector('.lb-prev').style.display = set.length > 1 ? '' : 'none';
			dlg.querySelector('.lb-next').style.display = set.length > 1 ? '' : 'none';
		};

		triggers.forEach(t => {
			t.addEventListener('click', (e) => {
				e.preventDefault();
				set = group[t.dataset.lightbox];
				idx = set.indexOf(t.href);
				render();
				dlg.showModal();
			});
		});

		dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
		dlg.querySelector('.lb-prev').addEventListener('click', () => {
			idx = (idx - 1 + set.length) % set.length; render();
		});
		dlg.querySelector('.lb-next').addEventListener('click', () => {
			idx = (idx + 1) % set.length; render();
		});

		dlg.addEventListener('click', (e) => {
			if (e.target === dlg) dlg.close();
		});

		document.addEventListener('keydown', (e) => {
			if (!dlg.open) return;
			if (e.key === 'ArrowLeft')  dlg.querySelector('.lb-prev').click();
			if (e.key === 'ArrowRight') dlg.querySelector('.lb-next').click();
		});
	}
})();
