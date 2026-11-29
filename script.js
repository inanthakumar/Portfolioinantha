document.addEventListener("DOMContentLoaded", () => {

    const particleContainer =
        document.querySelector(".gold-particles");

    if (!particleContainer) return;

    const particleCount = 55;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("gold-particle");

        const duration =
            Math.random() * 12 + 12;

        const delay =
            Math.random() * -20;

        const opacity =
            Math.random() * 0.5 + 0.25;

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.top =
            `${Math.random() * 100}%`;

        particle.style.setProperty(
            "--duration",
            `${duration}s`
        );

        particle.style.setProperty(
            "--delay",
            `${delay}s`
        );

        particle.style.setProperty(
            "--opacity",
            opacity
        );

        particle.style.setProperty(
            "--move-x1",
            `${Math.random() * 160 - 80}px`
        );

        particle.style.setProperty(
            "--move-y1",
            `${Math.random() * 160 - 80}px`
        );

        particle.style.setProperty(
            "--move-x2",
            `${Math.random() * 240 - 120}px`
        );

        particle.style.setProperty(
            "--move-y2",
            `${Math.random() * 240 - 120}px`
        );

        particle.style.setProperty(
            "--move-x3",
            `${Math.random() * 180 - 90}px`
        );

        particle.style.setProperty(
            "--move-y3",
            `${Math.random() * 180 - 90}px`
        );

        particle.style.setProperty(
            "--move-x4",
            `${Math.random() * 300 - 150}px`
        );

        particle.style.setProperty(
            "--move-y4",
            `${Math.random() * 300 - 150}px`
        );

        particleContainer.appendChild(particle);
    }
});

const projects = {

    1: {
        category: "AI • COMPUTER VISION",
        title: "Smart Campus Road Safety Monitoring System",
        description:
            "An AI-powered monitoring system designed to improve road safety inside college campuses. The system detects motorcycles, checks helmet usage and identifies multiple riders using computer vision.",
        tech: ["Python", "YOLO", "OpenCV", "MySQL"],
        live: "#",
        github: "#"
    },

    2: {
        category: "AI • HEALTHCARE",
        title: "AI Digital Health Twin & Disease Prediction",
        description:
            "A concept-based healthcare application that uses patient information and machine learning techniques to analyse health-related data and provide predictive insights for possible health risks.",
        tech: ["Python", "Machine Learning", "Data Analysis", "AI"],
        live: "#",
        github: "#"
    },

    3: {
        category: "WEB DEVELOPMENT",
        title: "Personal Developer Portfolio",
        description:
            "A responsive multi-page portfolio website designed to showcase skills, projects, education and professional journey through a modern developer-focused interface.",
        tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        live: "#",
        github: "#"
    },

    4: {
        category: "DATA ANALYTICS",
        title: "Sales & Business Analytics Dashboard",
        description:
            "A data analytics project that transforms raw sales information into meaningful business insights, focusing on revenue, sales trends, customer behaviour and product performance.",
        tech: ["Python", "SQL", "Power BI", "Pandas"],
        live: "#",
        github: "#"
    },

    5: {
        category: "WEB • DATABASE",
        title: "Smart Government Schemes Portal",
        description:
            "A web application concept designed to help users discover government schemes based on their profile, eligibility and requirements.",
        tech: ["Python", "HTML", "CSS", "MySQL"],
        live: "#",
        github: "#"
    }

};


function openProject(number) {

    const project = projects[number];

    document.getElementById("modalCategory").textContent =
        project.category;

    document.getElementById("modalTitle").textContent =
        project.title;

    document.getElementById("modalDescription").textContent =
        project.description;

    const techContainer =
        document.getElementById("modalTech");

    techContainer.innerHTML = "";

    project.tech.forEach(tech => {

        const tag = document.createElement("span");

        tag.textContent = tech;

        techContainer.appendChild(tag);

    });

    document.getElementById("liveProject").href =
        project.live;

    document.getElementById("githubProject").href =
        project.github;

    document.getElementById("projectModal")
        .classList.add("show");

}


function closeProject() {

    document.getElementById("projectModal")
        .classList.remove("show");

}


/* Close when clicking outside */

document.addEventListener("click", function(event) {

    const modal =
        document.getElementById("projectModal");

    if (
        event.target === modal
    ) {
        closeProject();
    }

});


/* Close with Escape */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeProject();
    }

});