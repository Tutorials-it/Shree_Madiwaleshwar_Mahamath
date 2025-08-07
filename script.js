// // let currentIndex = 0;
// // const slides = document.querySelectorAll(".slide");
// // const track = document.querySelector(".slider-track");

// // function updateSlider() {
// //   const slideWidth = slides[0].clientWidth + 20; // include gap
// //   track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
// // }

// // function prevSlide() {
// //   if (currentIndex > 0) {
// //     currentIndex--;
// //     updateSlider();
// //   }
// // }

// // function nextSlide() {
// //   if (currentIndex < slides.length - 3) {
// //     currentIndex++;
// //     updateSlider();
// //   }
// // }
//   let currentIndex = 0;
//   const slides = document.querySelectorAll(".slide");
//   const track = document.querySelector(".slider-track");

//   function updateSlider() {
//     const slideWidth = slides[0].clientWidth + 20;
//     track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
//   }

//   function prevSlide() {
//     if (currentIndex > 0) {
//       currentIndex--;
//       updateSlider();
//     }
//   }

//   function nextSlide() {
//     if (currentIndex < slides.length - 3) {
//       currentIndex++;
//       updateSlider();
//     }
//   }

//   // Click-to-preview functionality
//   const previewContainer = document.createElement("div");
//   previewContainer.className = "preview-container";
//   previewContainer.innerHTML = `
//     <div class="preview-overlay">
//       <span class="close-btn">&times;</span>
//       <img class="preview-image" src="" alt="Preview" />
//     </div>
//   `;
//   document.body.appendChild(previewContainer);

//   const previewImg = previewContainer.querySelector(".preview-image");
//   const closeBtn = previewContainer.querySelector(".close-btn");

//   slides.forEach(slide => {
//     slide.addEventListener("click", () => {
//       const img = slide.querySelector("img");
//       previewImg.src = img.src;
//       previewContainer.classList.add("active");
//     });
//   });

//   closeBtn.addEventListener("click", () => {
//     previewContainer.classList.remove("active");
//   });

//   // Close on clicking outside the image
//   previewContainer.addEventListener("click", e => {
//     if (e.target.classList.contains("preview-overlay")) {
//       previewContainer.classList.remove("active");
//     }
//   });

