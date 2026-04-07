
document.querySelectorAll("nav ul li").forEach((item, index) => {
    item.addEventListener("click", () => {
        if (index === 0) {
            window.scrollTo({
                top: 500,
                behavior: "smooth"
            });
        }
        if (index === 1) {
            window.scrollTo({
                top: 1000,
                behavior: "smooth"
            });
        }
        if (index === 2) {
            alert("Contact us at: tourism@gmail.com");
        }
    });
});

document.querySelectorAll(".box img").forEach(img => {
    img.addEventListener("click", () => {
        img.style.transform = "scale(1.3)";
        setTimeout(() => {
            img.style.transform = "scale(1)";
        }, 500);
    });
});


window.addEventListener("scroll", () => {
    let boxes = document.querySelectorAll(".box");

    boxes.forEach(box => {
        let position = box.getBoundingClientRect().top;
        let screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
        }
    });
});

let toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});
let searchBar = document.getElementById("searchBar");

searchBar.addEventListener("keyup", () => {
    let value = searchBar.value.toLowerCase();
    let boxes = document.querySelectorAll(".box");

    boxes.forEach(box => {
        let text = box.innerText.toLowerCase();

        if (text.includes(value)) {
            box.style.display = "inline-block";
        } else {
            box.style.display = "none";
        }
    });
});

let texts = ["Search Ooty...", "Search Food...", "Search Temples..."];
let i = 0;

setInterval(() => {
    searchBar.placeholder = texts[i];
    i = (i + 1) % texts.length;
}, 2000);




// CONTACT BUTTON CLICK
let contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", () => {
    alert("📞 Contact Us:\nEmail: tourism@gmail.com\nPhone: +91 9876543210");
});