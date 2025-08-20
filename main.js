let currentSlideIndex = 0;
const totalSlides = 10;

function showSlide(index) {
	// Hide all slides
	document.querySelectorAll(".slide").forEach((slide) => {
		slide.classList.remove("active");
	});

	// Show current slide
	document.getElementById(`slide${index + 1}`).classList.add("active");

	// Update progress
	const progress = ((index + 1) / totalSlides) * 100;
	document.getElementById("progressBar").style.width = `${progress}%`;
	document.getElementById("currentSlide").textContent = index + 1;
	document.getElementById("totalSlides").textContent = totalSlides;

	// Update navigation buttons
	document.getElementById("prevBtn").disabled = index === 0;
	document.getElementById("nextBtn").disabled = index === totalSlides - 1;

	if (index === totalSlides - 1) {
		document.getElementById("nextBtn").textContent = "Finalizado ✅";
	} else {
		document.getElementById("nextBtn").textContent = "Próximo →";
	}
}

function nextSlide() {
	if (currentSlideIndex < totalSlides - 1) {
		currentSlideIndex++;
		showSlide(currentSlideIndex);
	}
}

function prevSlide() {
	if (currentSlideIndex > 0) {
		currentSlideIndex--;
		showSlide(currentSlideIndex);
	}
}

function _toggleAnswer(num) {
	const answer = document.getElementById(`answer${num}`);
	answer.classList.toggle("hidden");
}

// Event listeners
document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowRight") nextSlide();
	if (e.key === "ArrowLeft") prevSlide();
});

// Initialize
showSlide(0);
