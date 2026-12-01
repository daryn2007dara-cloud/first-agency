const form = document.querySelector("#contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! This is a demo form.");

    form.reset();
});

const stats = document.querySelectorAll(".home-stat h2");

const statsObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const element = entry.target;
            const target = parseInt(element.textContent);
            const suffix = element.textContent.replace(/[0-9]/g, "");

            let current = 0;

            const counter = setInterval(() => {

                current++;

                element.textContent = current + suffix;

                if (current >= target) {
                    clearInterval(counter);
                }

            }, 1500 / target);

            statsObserver.unobserve(element);
        }

    });

}, { threshold: 0.5 });

stats.forEach(stat => statsObserver.observe(stat));

const sections = document.querySelectorAll("main section");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            sectionObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.1 });

sections.forEach(section => {
    section.classList.add("hidden");
    sectionObserver.observe(section);
});

