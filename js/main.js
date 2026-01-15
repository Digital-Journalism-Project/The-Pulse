
document.addEventListener("DOMContentLoaded", function() {
    const images = document.querySelectorAll('.gallery-img, .main-article-img');
    const modal = document.getElementById('lightboxModal');
    const modalImg = document.getElementById("lightboxImage");
    const closeBtn = document.getElementsByClassName("close-btn")[0];
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    
    let currentIndex = 0;

    if(images.length > 0) {
        images.forEach((img, index) => {
            img.addEventListener('click', function() {
                modal.style.display = "block";
                modalImg.src = this.src;
                currentIndex = index;
            });
        });

        closeBtn.onclick = function() { modal.style.display = "none"; }
        modal.onclick = function(e) { if (e.target === modal) { modal.style.display = "none"; } }

        function showImage(index) {
            if (index >= images.length) { currentIndex = 0; }
            else if (index < 0) { currentIndex = images.length - 1; }
            else { currentIndex = index; }
            modalImg.src = images[currentIndex].src;
        }

        nextBtn.onclick = function() { showImage(currentIndex + 1); }
        prevBtn.onclick = function() { showImage(currentIndex - 1); }

        document.addEventListener('keydown', function(e) {
            if (modal.style.display === "block") {
                if (e.key === "ArrowLeft") { showImage(currentIndex - 1); }
                if (e.key === "ArrowRight") { showImage(currentIndex + 1); }
                if (e.key === "Escape") { modal.style.display = "none"; }
            }
        });
    }
});