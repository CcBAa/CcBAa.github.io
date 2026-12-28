/* Shared by every page that has a #back-to-top button. */

(function () {
	var btn = document.getElementById('back-to-top');

	function checkScroll() {
		// Articles scroll with the page itself, not inside #main
		if (window.pageYOffset > 300) {
			btn.classList.add('visible');
		} else {
			btn.classList.remove('visible');
		}
	}

	window.addEventListener('scroll', checkScroll, { passive: true });

	btn.addEventListener('click', function (e) {
		// A click that reaches <body> would close the open article
		e.stopPropagation();
		window.scrollTo({ top: 0, behavior: 'smooth' });
	});
})();
