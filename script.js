/* ================= GLOBAL EXPORT ================= */
window.form = document.getElementById("rsvpForm");
window.guestName = document.getElementById("guestName");
window.attendanceHeader = document.getElementById("attendanceHeader");
window.attendanceOptions = document.getElementById("attendanceOptions");
window.attendanceText = document.getElementById("attendanceText");
window.radios = document.querySelectorAll(".radio");
window.guestCount = document.getElementById("guestCount");
window.counts = document.querySelectorAll(".count");
window.message = document.getElementById("message");
window.wordCount = document.getElementById("wordCount");
window.wishContainer = document.querySelector(".wish-list-container");

/* STATE */
window.status = "";
window.selectedCount = "";

// ================= ///////////////////////////////HALAMAN PERTAMA OVERLAY =================

document.addEventListener('DOMContentLoaded', function () {
    const animatedH3 = document.querySelectorAll('#overlay h3.animate-from-right');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // cukup sekali
            }
        });
    }, {
        threshold: 0.1 // 10% terlihat
    });

    animatedH3.forEach(h3 => observer.observe(h3));
});


document.addEventListener('DOMContentLoaded', function () {
    const animatedH1 = document.querySelectorAll('#overlay h1.names.animate-from-left');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // 10% terlihat
    });

    animatedH1.forEach(h1 => observer.observe(h1));
});


document.addEventListener('DOMContentLoaded', function () {
    const animatedElements = document.querySelectorAll('#overlay p.animate-from-bottom, #overlay button.animate-from-bottom');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // 10% terlihat
    });

    animatedElements.forEach(el => observer.observe(el));
});








document.addEventListener('DOMContentLoaded', () => {
    const leftCurtain = document.querySelector('.curtain.left');
    const rightCurtain = document.querySelector('.curtain.right');

    if (leftCurtain && rightCurtain) {
        // buka tirai
        setTimeout(() => {
            leftCurtain.classList.add('open');
            rightCurtain.classList.add('open');
        }, 100); // delay kecil biar lebih smooth

        // hapus tirai setelah animasi selesai
        setTimeout(() => {
            leftCurtain.remove();
            rightCurtain.remove();
        }, 2100); // durasi transition + buffer
    }
});















// =====================
//////////////////////////////////////////////////////////////////////////// BUKA OVERLAY
// =====================
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("overlay");
    const main = document.getElementById("main-content");
    const btn = document.getElementById("openInvitation");
    const music = document.getElementById("music");

    // STATE AWAL (WAJIB)
    overlay.style.display = "block";
    main.style.display = "none";
    document.body.classList.add("overlay-lock");
    localStorage.removeItem("invitationOpened");

    btn.addEventListener("click", () => {
        overlay.style.display = "none";
        main.style.display = "block";
        document.body.classList.remove("overlay-lock");

        if (music) {
            music.currentTime = 0;
            music.play().catch(() => { });
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("overlay");
    const main = document.getElementById("main-content");
    const btn = document.getElementById("openInvitation");
    const music = document.getElementById("music");

    // Cek localStorage → jika sudah dibuka sebelumnya, langsung main content
    if (localStorage.getItem("invitationOpened") === "true") {
        overlay.style.display = "none";
        main.style.display = "block";
        document.body.classList.remove("overlay-lock"); // scroll aktif
        if (music) music.play().catch(() => { });
    } else {
        overlay.style.display = "flex";
        main.style.display = "none";
        document.body.classList.add("overlay-lock"); // scroll dikunci
    }

    // Klik tombol buka undangan
    btn.addEventListener("click", () => {
        overlay.style.display = "none";
        main.style.display = "block";
        document.body.classList.remove("overlay-lock"); // scroll aktif
        if (music) {
            music.currentTime = 0;
            music.play().catch(() => { });
        }
        localStorage.setItem("invitationOpened", "true");
    });
});





document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.3
    });

    document.querySelectorAll(".kiri-atas").forEach(el => {
        observer.observe(el);
    });

});












// =====================///////////////////////////////////////////HEROOOOOO
// COUNTDOWN
// =====================
const countdownElements = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
};

const weddingDate = new Date('Maret 22, 2026 00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    if (distance < 0) return;

    countdownElements.days.textContent = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
    countdownElements.hours.textContent = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
    countdownElements.minutes.textContent = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
    countdownElements.seconds.textContent = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();


document.addEventListener("DOMContentLoaded", () => {
    const photo = document.querySelector(".frame-photo");

    if (!photo) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        },
        { threshold: 0.3 }
    );

    observer.observe(photo);
});


document.addEventListener('DOMContentLoaded', function () {
    const h2Element = document.querySelector('.vintage-frame .scroll-animate');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // animasi jalan
                observer.unobserve(entry.target);  // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (h2Element) observer.observe(h2Element); // observe H2 saja
});


document.addEventListener('DOMContentLoaded', function () {
    const h1Element = document.querySelector('.names.scroll-animate');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi
                observer.unobserve(entry.target);  // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (h1Element) observer.observe(h1Element); // observe H1 saja
});



document.addEventListener('DOMContentLoaded', function () {
    const pElement = document.querySelector('.scroll-animate.delay-3');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // animasi jalan
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (pElement) observer.observe(pElement); // observe P saja
});


document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.scroll-animate');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi
                observer.unobserve(entry.target);   // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    elements.forEach(el => observer.observe(el));
});








document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.3
    });

    document.querySelectorAll(".dekor-1").forEach(el => {
        observer.observe(el);
    });

});














/////////////////////////////////////////////////////////ANIMASI SAMBUTAN

document.addEventListener('DOMContentLoaded', function () {
    const scrollElements = document.querySelectorAll('.sambutan .doa');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    scrollElements.forEach(el => observer.observe(el));
});





document.addEventListener('DOMContentLoaded', function () {
    const h3Element = document.querySelector('.salam');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi
                observer.unobserve(entry.target);  // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (h3Element) observer.observe(h3Element); // observe H3 saja
});






document.addEventListener('DOMContentLoaded', function () {
    const qsElement = document.querySelector('.qs');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi
                observer.unobserve(entry.target);  // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (qsElement) observer.observe(qsElement); // observe div qs saja
});












////============================================================PENGANTIN=======

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card-pengantin');

    cards.forEach((card, index) => {

        // tentukan arah berdasarkan urutan card
        if (index === 0) {
            card.classList.add('from-right'); // WANITA
        } else if (index === 1) {
            card.classList.add('from-left'); // PRIA
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    card.classList.add('show');
                    observer.unobserve(card); // animasi jalan 1x
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(card);
    });
});



document.addEventListener('DOMContentLoaded', function () {
    const imgElement = document.querySelector('.card-pengantin .foto-frame img');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi
                observer.unobserve(entry.target);  // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (imgElement) observer.observe(imgElement); // observe foto saja
});




document.addEventListener('DOMContentLoaded', function () {
    const imgElements = document.querySelectorAll('.card-pengantin .foto-frame img');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    imgElements.forEach(img => observer.observe(img)); // observe semua foto
});


document.addEventListener('DOMContentLoaded', function () {
    const element = document.querySelector('.nama-sacramento');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (element) observer.observe(element); // observe H2 ini saja
});



document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.nama-sacramento');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    elements.forEach(el => observer.observe(el)); // observe semua H2.nama-sacramento
});


document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.anak, .orangtua');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    elements.forEach(el => observer.observe(el)); // observe semua paragraf
});



const danElement = document.querySelector('.dan');

const danObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    },
    {
        threshold: 0.4
    }
);

if (danElement) {
    danObserver.observe(danElement);
}




document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.3
    });

    document.querySelectorAll(".pengantin-1").forEach(el => {
        observer.observe(el);
    });

});





document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.3
    });

    document.querySelectorAll(".pengantin-1, .pengantin-2").forEach(el => {
        observer.observe(el);
    });

});














///////////////////////////////////////////////AKAD RESEPSI===============


document.addEventListener('DOMContentLoaded', () => {
    const frames = document.querySelectorAll('.event-frame');

    frames.forEach((frame, index) => {

        // arah animasi
        if (index === 0) {
            frame.classList.add('from-right');
        } else {
            frame.classList.add('from-left');
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    frame.classList.add('show');
                    observer.unobserve(frame); // jalan 1x doang
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(frame);
    });
});



document.addEventListener('DOMContentLoaded', function () {
    const eventTitle = document.querySelector('.event-title');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari atas
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (eventTitle) observer.observe(eventTitle); // observe H3 saja
});


document.addEventListener('DOMContentLoaded', function () {
    const titles = document.querySelectorAll('.event-title');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari atas
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    titles.forEach(title => observer.observe(title)); // observe semua H3.event-title
});



document.addEventListener('DOMContentLoaded', function () {
    const numbers = document.querySelectorAll('.date-number');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.classList.add('show'); // fade-in
                observer.unobserve(el);   // hanya sekali

                // animasi hitung angka
                const target = parseInt(el.textContent, 10);
                let count = 0;
                const duration = 1000; // total animasi 1 detik
                const stepTime = Math.abs(Math.floor(duration / target));

                const counter = setInterval(() => {
                    count++;
                    el.textContent = count;
                    if (count >= target) {
                        clearInterval(counter);
                    }
                }, stepTime);
            }
        });
    }, {
        threshold: 0.1
    });

    numbers.forEach(el => observer.observe(el));
});


document.addEventListener('DOMContentLoaded', function () {
    const dayElement = document.querySelector('.day');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (dayElement) observer.observe(dayElement); // observe elemen ini saja
});



document.addEventListener('DOMContentLoaded', function () {
    const monthElement = document.querySelector('.month');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    if (monthElement) observer.observe(monthElement); // observe elemen ini saja
});




document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.event-year, .event-time, .event-location, .btn-map');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // animasi hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    elements.forEach(el => observer.observe(el)); // observe semua elemen
});



document.addEventListener('DOMContentLoaded', function () {
    const dayElements = document.querySelectorAll('.day');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    dayElements.forEach(el => observer.observe(el)); // observe semua elemen .day
});





document.addEventListener('DOMContentLoaded', function () {
    const monthElements = document.querySelectorAll('.month');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // trigger animasi dari bawah
                observer.unobserve(entry.target);   // hanya sekali
            }
        });
    }, {
        threshold: 0.1 // muncul saat 10% terlihat
    });

    monthElements.forEach(el => observer.observe(el)); // observe semua elemen .month
});





document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.3
    });

    document.querySelectorAll(".resepsi-img").forEach(el => {
        observer.observe(el);
    });

});





document.addEventListener("DOMContentLoaded", () => {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // animasi sekali
            }
        });
    }, {
        threshold: 0.2
    });

    const elements = document.querySelectorAll(".resepsi-img-2");
    elements.forEach(el => observer.observe(el));

});










// ===================== LOVE STORY JS =====================

// ===================== LOVE STORY JS =====================











///////////////////////////////////////////////////////////////////////GALLERY
// =====================
// LIGHTBOX
// =====================
let currentIndex = 0;
let zoomed = false;

// ambil semua gambar gallery
const images = Array.from(document.querySelectorAll('.gallery-grid img')).map(img => img.src);

/* ================= LIGHTBOX ================= */
function openLightbox(i) {
    currentIndex = i;
    updateLightbox();
    document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
    zoomed = false;
    document.getElementById('lightbox-img').style.transform = 'scale(1)';
    document.getElementById('shareMenu').style.display = 'none';
}

function changeSlide(n) {
    currentIndex = (currentIndex + n + images.length) % images.length;
    updateLightbox();
}

function updateLightbox() {
    document.getElementById('lightbox-img').src = images[currentIndex];
    document.getElementById('counter').innerText = `${currentIndex + 1} / ${images.length}`;
}

/* ================= ZOOM ================= */
function zoomImage() {
    zoomed = !zoomed;
    document.getElementById('lightbox-img').style.transform = zoomed ? 'scale(1.6)' : 'scale(1)';
}

function resetZoom() {
    if (zoomed) {
        zoomed = false;
        document.getElementById('lightbox-img').style.transform = 'scale(1)';
    }
}

/* ================= SHARE ================= */
function toggleShare() {
    const menu = document.getElementById('shareMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

function share(type) {
    const url = images[currentIndex];
    if (type === 'wa') window.open(`https://wa.me/?text=${url}`);
    if (type === 'fb') window.open(`https://facebook.com/sharer/sharer.php?u=${url}`);
    if (type === 'ig') alert('Share Instagram via Story / DM');
}





document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll('.gallery-section.floral-gallery .gallery-frame .gallery-title');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
});







document.addEventListener("DOMContentLoaded", function () {
    const groups = ['group-1', 'group-2', 'group-3'];

    groups.forEach((groupName, groupIndex) => {
        const images = document.querySelectorAll(`.gallery-grid img.${groupName}`);

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    images.forEach((img, i) => {
                        setTimeout(() => {
                            img.classList.add('show');
                        }, i * 150); // animasi per gambar di dalam group
                    });
                    obs.disconnect(); // cukup sekali per group
                }
            });
        }, { threshold: 0.1 });

        if (images.length) observer.observe(images[0]); // observe gambar pertama di group
    });
});





const lightbox = document.querySelector(".lightbox");

let startX = 0;
let endX = 0;

lightbox.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", e => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const diff = startX - endX;

    // threshold biar ga sensitif
    if (Math.abs(diff) < 50) return;

    if (diff > 0) {
        // swipe kiri → next
        changeSlide(1);
    } else {
        // swipe kanan → prev
        changeSlide(-1);
    }
}




const observer4 = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".group-4").forEach(function (el) {
    observer4.observe(el);
});












document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.3
    });

    document.querySelectorAll(".gallery-dekor-1").forEach(el => {
        observer.observe(el);
    });

});





document.addEventListener("DOMContentLoaded", () => {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // animasi sekali
            }
        });
    }, {
        threshold: 0.2
    });

    const elements = document.querySelectorAll(".gallery-dekor-2");
    elements.forEach(el => observer.observe(el));

});







////////////////////////////////////////////////////////gifts

// TOGGLE INFO PENGIRIM
// =====================
// Pastikan hanya ada 1 fungsi toggle
// Toggle Section Info Pengirim
const btnGift = document.getElementById('btn-gift');
const sectionGift = document.getElementById('info-kirim');

btnGift.addEventListener('click', function (e) {
    e.preventDefault();
    sectionGift.classList.toggle('show');

    if (sectionGift.classList.contains('show')) {
        sectionGift.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// Copy teks biasa
function copyText(number) {
    navigator.clipboard.writeText(number).then(() => {
        alert("Nomor rekening berhasil disalin ✅");
    });
}

// Copy + buka WhatsApp
function copyWa(number) {
    navigator.clipboard.writeText(number).then(() => {
        window.open(`https://wa.me/${number}`, '_blank');
    });
}

// =====================
// COPY & WHATSAPP
// =====================
function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("Berhasil disalin ✅");
    });
}

function copyAndWa(number) {
    navigator.clipboard.writeText(number).then(() => {
        alert("Nomor rekening berhasil disalin ✅");
        window.open(`https://wa.me/${number}`, "_blank");
    });
}

function copyWa(number) {
    navigator.clipboard.writeText(number).then(() => {
        alert("Nomor berhasil disalin ✅");
        window.open(`https://wa.me/${number}`, "_blank");
    });
}


document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".wedding-gifts");

    if (section) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        obs.unobserve(entry.target); // muncul sekali
                    }
                });
            },
            { threshold: 0.3 } // 30% section terlihat baru muncul
        );

        observer.observe(section);
    }
});




document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.gifts-box h2');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // hanya sekali
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => observer.observe(el));
});




document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.gifts-text');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // hanya sekali
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => observer.observe(el));
});



document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.gifts-actions');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // hanya sekali
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => observer.observe(el));
});







// =====================
// RSVP RSVP RSVP RSVPRSVP RSVPRSVP RSVP
// =====================
const wishBtn = document.getElementById("wishBtn");
const form = document.getElementById("rsvpForm");
const attendanceHeader = document.getElementById("attendanceHeader");
const attendanceOptions = document.getElementById("attendanceOptions");
const attendanceText = document.getElementById("attendanceText");
const radios = document.querySelectorAll(".radio");
const guestCount = document.getElementById("guestCount");
const counts = document.querySelectorAll(".count");
const message = document.getElementById("message");
const wordCount = document.getElementById("wordCount");
const guestName = document.getElementById("guestName");
const wishContainer = document.querySelector(".wish-list-container");

let status = "";
let statusIcon = "";
let selectedCount = "";



/* ================= TOGGLE ================= */
wishBtn.onclick = () => {
    form.classList.toggle("hidden");

};

attendanceHeader.onclick = () => {
    attendanceOptions.classList.toggle("hidden");
};

/* ================= HADIR / TIDAK ================= */
radios.forEach(r => {
    r.onclick = () => {
        radios.forEach(x => x.classList.remove("active"));
        r.classList.add("active");

        status = r.dataset.value;
        statusIcon = status === "Hadir" ? "✓" : "✕";
        attendanceText.textContent = status;

        if (status === "Hadir") {
            guestCount.classList.remove("hidden");
        } else {
            guestCount.classList.add("hidden");
            attendanceOptions.classList.add("hidden");
            selectedCount = "";
        }
    };
});


/* ================= JUMLAH ORANG ================= */
counts.forEach(c => {
    c.onclick = () => {
        counts.forEach(x => x.classList.remove("active"));
        c.classList.add("active");

        selectedCount = c.dataset.count + " Orang";
        attendanceText.textContent = "Hadir • " + selectedCount;

        guestCount.classList.add("hidden");
        attendanceOptions.classList.add("hidden");
    };
});

/* ================= WORD COUNT ================= */
message.oninput = () => {
    wordCount.textContent = message.value.length;
};

/* ================= TIME FORMAT ================= */
function timeAgo(ts) {
    const diff = Date.now() - ts;
    const m = Math.floor(diff / 60000);
    const h = Math.floor(diff / 3600000);
    const d = Math.floor(diff / 86400000);
    const w = Math.floor(d / 7);
    const mo = Math.floor(d / 30);

    if (m < 1) return "Baru saja";
    if (m < 60) return `${m} menit yang lalu`;
    if (h < 24) return `${h} jam yang lalu`;
    if (d < 7) return `${d} hari yang lalu`;
    if (w < 5) return `${w} minggu yang lalu`;
    return `${mo} bulan yang lalu`;
}

/* ================= UPDATE TIME LIVE ================= */
setInterval(() => {
    document.querySelectorAll(".wish-item").forEach(item => {
        const ts = Number(item.dataset.ts); // <-- convert ke number
        const timeEl = item.querySelector(".wish-time");
        if (ts && timeEl) timeEl.textContent = timeAgo(ts);
    });
}, 1000); // <-- update tiap detik supaya langsung terlihat "Baru saja"

const DEVICE_KEY = "rsvp_submitted";

window.hasSubmitted = () => {
    return localStorage.getItem(DEVICE_KEY);
};

window.markSubmitted = () => {
    localStorage.setItem(DEVICE_KEY, "true");
    localStorage.removeItem("rsvp_submitted");
    location.reload();

};


document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".RSVP h2");

    if (title) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        obs.unobserve(entry.target); // muncul sekali
                    }
                });
            },
            { threshold: 0.5 } // muncul saat 50% terlihat
        );

        observer.observe(title);
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#wishBtn");

    if (button) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        obs.unobserve(entry.target); // muncul sekali
                    }
                });
            },
            { threshold: 0.5 } // 50% terlihat baru muncul
        );

        observer.observe(button);
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const wishBtn = document.getElementById("wishBtn");
    const rsvpForm = document.getElementById("rsvpForm");

    wishBtn.addEventListener("click", () => {
        if (!rsvpForm.classList.contains("show")) {
            rsvpForm.style.display = "block"; // tampilkan dulu
            setTimeout(() => {
                rsvpForm.classList.add("show"); // baru trigger animasi
            }, 50); // delay kecil supaya transition jalan
        } else {
            rsvpForm.classList.remove("show"); // animasi hilang
            setTimeout(() => {
                rsvpForm.style.display = "none"; // sembunyikan setelah animasi
            }, 600); // sesuai durasi CSS
        }
    });
});







//////////////////////////////////////////////////////////PENUTUP SECTION

//////////////////////////////////////////////////////////////////////
const closingName = document.querySelector('.closing-name');

window.addEventListener('scroll', () => {
    const rect = closingName.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
        closingName.classList.add('show');
    }
});







document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll(
        '.closing-content h2, .closing-content p, .closing-content h3'
    );

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // hanya sekali
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(el => observer.observe(el));
});





document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(".closing-dekor");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: "0px 0px -100px 0px"
    });

    elements.forEach(el => observer.observe(el));

});






// papan pemasarannnnnnnnnnnnmnnnnnnnnn/////////////////////////////


const bottomAds = document.getElementById("bottomAds");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollTop + windowHeight >= documentHeight - 5) {
        bottomAds.classList.add("show");
    } else {
        bottomAds.classList.remove("show");
    }
});







document.addEventListener("DOMContentLoaded", () => {
    const flower = document.querySelector(".closing-flower-scroll");

    if (!flower) return;

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target); // animasi sekali
                }
            });
        },
        { threshold: 0.3 }
    );

    observer.observe(flower);
});













// MUSIK  // MUSIK // MUSIK // MUSIK // MUSIK 

const vinyl = document.getElementById('vinyl');
const music = document.getElementById('music');
const mainContent = document.getElementById('main-content');
const openBtn = document.getElementById('openInvitation');

// 1️⃣ Sembunyikan vinyl default
vinyl.style.display = "none";

let isPlaying = true; // musik langsung muter di awal

// 2️⃣ Klik vinyl: play/pause musik + animasi
vinyl.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        vinyl.classList.remove('spin');  // vinyl berhenti muter
        isPlaying = false;
    } else {
        music.play().catch(() => console.log("Klik lagi untuk memulai musik"));
        vinyl.classList.add('spin');     // vinyl mulai muter
        isPlaying = true;
    }
});

// 3️⃣ Tombol "Buka Undangan" → tampilkan main content + vinyl
openBtn.addEventListener('click', () => {
    mainContent.style.display = 'block';
    vinyl.style.display = 'block'; // baru tampilkan vinyl
});

// 4️⃣ Scroll: hide/muncul vinyl (hanya di main content)
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    if (!mainContent || mainContent.style.display === "none") return; // overlay? jangan tampilkan

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        vinyl.classList.add("hide");
    } else {
        vinyl.classList.remove("hide");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});







////////////////////////////////////////////////////////

















