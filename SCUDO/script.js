const cursor = document.querySelector(".cursor");
const cards = document.querySelectorAll(".service-detail");
const modal = document.getElementById("serviceModal");

const modalMedia = document.getElementById("modal-media");
const modalVideo = document.getElementById("modal-video");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const thumbnailsContainer = document.getElementById("thumbnailsContainer");
const mediaCounter = document.getElementById("mediaCounter");

const closeBtn = document.querySelector(".close-btn");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentService = null;
let currentMediaIndex = 0;
let currentMediaList = [];

// Service data with multiple images and videos
const serviceMedia = {
  "Administrative Security": {
    media: [
      { type: "image", url: "admin1.jpg" },
      
      { type: "image", url: "AdministrativeSecurity.jpg" }
    ]
  },
  "Industrial Security": {
    media: [
      { type: "image", url: "IndustrialSecurity.jpg" }
    ]
  },
  "VIP Protection": {
    media: [
      { type: "image", url: "PrivateGuarding.jpg" }
    ]
  },
  "VIP & Airport Services": {
    media: [
      { type: "image", url: "VIPAirport.jpg" }
    ]
  },
  "Event Security": {
    media: [
      { type: "image", url: "event1.jpg" },
      { type: "video", url: "event1.mp4" },
      { type: "video", url: "event2.mp4" },
        { type: "image", url: "EventSecurity.jpg" }
    ]
  },
  "Security Systems": {
    media: [
      { type: "image", url: "SecurityHardware.jpg" }
    ]
  }
};

function openModal(title, text, imgUrl) {
  currentService = title;
  currentMediaIndex = 0;
  
  modalTitle.innerText = title;
  modalText.innerText = text;
  
  // Load media for this service
  if (serviceMedia[title]) {
    currentMediaList = serviceMedia[title].media;
  } else {
    // Default media if service not found
    currentMediaList = [{ type: "image", url: imgUrl }];
  }
  
  updateMediaDisplay();
  updateThumbnails();
  updateMediaCounter();
  
  modal.classList.add("active");
}

function updateMediaDisplay() {
  const mediaItem = currentMediaList[currentMediaIndex];
  
  if (mediaItem.type === "image") {
    modalMedia.style.display = "block";
    modalVideo.style.display = "none";
    modalVideo.pause();
    modalMedia.src = mediaItem.url;
  } else if (mediaItem.type === "video") {
    modalMedia.style.display = "none";
    modalVideo.style.display = "block";
    modalVideo.src = mediaItem.url;
    modalVideo.muted = true;  // DISABLE SOUND - MUTE VIDEO
    modalVideo.load();
  }
}

function updateThumbnails() {
  thumbnailsContainer.innerHTML = "";
  
  currentMediaList.forEach((media, index) => {
    const thumbnail = document.createElement("div");
    thumbnail.className = "thumbnail";
    if (index === currentMediaIndex) {
      thumbnail.classList.add("active");
    }
    
    if (media.type === "image") {
      const img = document.createElement("img");
      img.src = media.url;
      img.alt = `Thumbnail ${index + 1}`;
      thumbnail.appendChild(img);
    } else if (media.type === "video") {
      const videoIcon = document.createElement("div");
      videoIcon.className = "video-thumbnail";
      videoIcon.innerHTML = '<i class="fas fa-play"></i>';
      thumbnail.appendChild(videoIcon);
    }
    
    thumbnail.addEventListener("click", () => {
      currentMediaIndex = index;
      updateMediaDisplay();
      updateThumbnails();
      updateMediaCounter();
    });
    
    thumbnailsContainer.appendChild(thumbnail);
  });
}

function updateMediaCounter() {
  mediaCounter.innerText = `${currentMediaIndex + 1} / ${currentMediaList.length}`;
}

function nextMedia() {
  if (currentMediaIndex < currentMediaList.length - 1) {
    currentMediaIndex++;
    updateMediaDisplay();
    updateThumbnails();
    updateMediaCounter();
  }
}

function prevMedia() {
  if (currentMediaIndex > 0) {
    currentMediaIndex--;
    updateMediaDisplay();
    updateThumbnails();
    updateMediaCounter();
  }
}

// Click handlers for service cards
cards.forEach(card => {
  card.addEventListener("click", () => {
    const title = card.dataset.title;
    const text = card.dataset.text;
    const img = card.dataset.img;
    openModal(title, text, img);
  });
});

// Navigation buttons
prevBtn.addEventListener("click", prevMedia);
nextBtn.addEventListener("click", nextMedia);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("active")) return;
  
  if (e.key === "ArrowLeft") {
    prevMedia();
  } else if (e.key === "ArrowRight") {
    nextMedia();
  } else if (e.key === "Escape") {
    modal.classList.remove("active");
    if (modalVideo) modalVideo.pause();
  }
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
  if (modalVideo) {
    modalVideo.pause();
    modalVideo.muted = true;
  }
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.muted = true;
    }
  }
});

// Custom cursor
if (cursor) {
  document.addEventListener("mousemove", e => {
    cursor.style.top = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
  });
}

// EmailJS (keep as is)
(function(){
  emailjs.init("YOUR_PUBLIC_KEY");
})();

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();
    emailjs.sendForm("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",this)
      .then(()=> alert("Message sent successfully!"))
      .catch(()=> alert("Error sending message"));
  });
}

// Language toggle
let isArabic = false;
window.toggleLang = function() {
  isArabic = !isArabic;
  document.querySelectorAll("[data-en]").forEach(el => {
    el.innerText = isArabic ? el.dataset.ar : el.dataset.en;
  });
  document.body.style.direction = isArabic ? "rtl" : "ltr";
};