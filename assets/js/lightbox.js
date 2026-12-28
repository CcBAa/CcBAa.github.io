/* Full-size view for gallery images on project pages. Needs jQuery. */

function openLightbox(src) {
	var overlay = document.getElementById('lightbox');
	document.getElementById('lightbox-img').src = src;
	overlay.style.display = 'flex';
	requestAnimationFrame(function () { overlay.classList.add('active'); });
}
function closeLightbox() {
	var overlay = document.getElementById('lightbox');
	overlay.classList.remove('active');
	setTimeout(function () { overlay.style.display = 'none'; }, 300);
}
function isLightboxOpen() {
	var overlay = document.getElementById('lightbox');
	return overlay && (overlay.style.display === 'flex' || overlay.classList.contains('active'));
}
// Stop clicks on lightbox from reaching $body (jQuery)
$(document).ready(function () {
	$('#lightbox').on('click', function (e) {
		e.stopPropagation();
		e.stopImmediatePropagation();
		closeLightbox();
	});
	$('#lightbox-img').on('click', function (e) {
		e.stopPropagation();
		e.stopImmediatePropagation();
	});
	$('#lightbox .lightbox-close').on('click', function (e) {
		e.stopPropagation();
		e.stopImmediatePropagation();
		e.preventDefault();
		closeLightbox();
	});
});
// Escape: close lightbox first, prevent article close
$(window).on('keyup.lightbox', function (e) {
	if (e.keyCode === 27 && isLightboxOpen()) {
		e.stopImmediatePropagation();
		closeLightbox();
	}
});
