/* =========================
   DYNAMIC PORTFOLIO RENDERER
   Renders skills, projects and certificates
   using the data in js/data.js.
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const skillsContainer = document.querySelector(".skills-container");
  const projectsContainer = document.querySelector(".projects-container");
  const certificateContainer = document.querySelector(".certificate-slider");
  const previousButton = document.querySelector(".slider-prev");
  const nextButton = document.querySelector(".slider-next");

  /**
   * Creates a fallback image when a certificate image
   * has not yet been added to the assets folder.
   */
  function handleMissingImage(imageElement, title) {
    imageElement.addEventListener("error", () => {
      const fallbackText = encodeURIComponent(title || "Certificate");

      imageElement.src =
        `https://placehold.co/900x560/0b1020/22d3ee?text=${fallbackText}`;

      imageElement.alt = `${title} certificate placeholder`;
    });
  }

  /**
   * Renders all skills from the skills array.
   */
  function renderSkills() {
    if (!skillsContainer || typeof skills === "undefined") {
      return;
    }

    skillsContainer.innerHTML = "";

    skills.forEach((skill, index) => {
      const skillCard = document.createElement("article");

      skillCard.className = "skill-card";
      skillCard.setAttribute("data-aos", "zoom-in");
      skillCard.setAttribute("data-aos-delay", String((index % 4) * 80));

      const icon = document.createElement("i");
      icon.className = `${skill.icon} skill-icon`;
      icon.setAttribute("aria-hidden", "true");

      const title = document.createElement("h3");
      title.textContent = skill.name;

      const description = document.createElement("p");
      description.textContent = skill.description || "";

      skillCard.append(icon, title, description);
      skillsContainer.appendChild(skillCard);
    });
  }

  /**
   * Renders six clean project cards.
   * Each card contains only the title, technology list and description.
   */
  function renderProjects() {
    if (!projectsContainer || typeof projects === "undefined") {
      return;
    }

    projectsContainer.innerHTML = "";

    projects.forEach((project, index) => {
      const projectCard = document.createElement("article");
      projectCard.className = "project-card project-card-simple";
      projectCard.setAttribute("data-aos", "fade-up");
      projectCard.setAttribute("data-aos-delay", String((index % 3) * 120));

      const projectNumber = document.createElement("span");
      projectNumber.className = "project-number";
      projectNumber.textContent = String(index + 1).padStart(2, "0");
      projectNumber.setAttribute("aria-hidden", "true");

      const content = document.createElement("div");
      content.className = "project-content";

      const title = document.createElement("h3");
      title.textContent = project.title;

      const technologyLabel = document.createElement("p");
      technologyLabel.className = "project-tech-label";
      technologyLabel.textContent = "Technologies Used";

      const technologyList = document.createElement("ul");
      technologyList.className = "project-tech";
      technologyList.setAttribute("aria-label", `Technologies used in ${project.title}`);

      (project.technologies || []).forEach((technology) => {
        const technologyItem = document.createElement("li");
        technologyItem.textContent = technology;
        technologyList.appendChild(technologyItem);
      });

      const description = document.createElement("p");
      description.className = "project-description";
      description.textContent = project.description;

      content.append(title, technologyLabel, technologyList, description);
      projectCard.append(projectNumber, content);
      projectsContainer.appendChild(projectCard);
    });
  }

  /**
   * Renders all certificates from the certificates array.
   */
  function renderCertificates() {
    if (!certificateContainer || typeof certificates === "undefined") {
      return;
    }

    certificateContainer.innerHTML = "";

    certificates.forEach((certificate) => {
      const certificateCard = document.createElement("article");
      certificateCard.className = "certificate-card";

      const image = document.createElement("img");
      image.src = certificate.image;
      image.alt = certificate.alt || `${certificate.title} certificate`;
      image.loading = "lazy";

      handleMissingImage(image, certificate.title);

      const title = document.createElement("h3");
      title.textContent = certificate.title;

      const issuer = document.createElement("p");
      issuer.textContent = certificate.issuer || "Certificate";

      certificateCard.append(image, title, issuer);
      certificateContainer.appendChild(certificateCard);
    });
  }

  /**
   * Moves the certificate slider one card at a time.
   */
  function initializeCertificateSlider() {
    if (!certificateContainer || !previousButton || !nextButton) {
      return;
    }

    const getScrollAmount = () => {
      const firstCard = certificateContainer.querySelector(".certificate-card");

      if (!firstCard) {
        return 300;
      }

      return firstCard.getBoundingClientRect().width + 22;
    };

    previousButton.addEventListener("click", () => {
      certificateContainer.scrollBy({
        left: -getScrollAmount(),
        behavior: "smooth"
      });
    });

    nextButton.addEventListener("click", () => {
      certificateContainer.scrollBy({
        left: getScrollAmount(),
        behavior: "smooth"
      });
    });
  }

  renderSkills();
  renderProjects();
  renderCertificates();
  initializeCertificateSlider();

  if (window.AOS) {
    window.AOS.refreshHard();
  }
});