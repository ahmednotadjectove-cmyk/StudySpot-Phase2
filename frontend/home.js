const theme = new URLSearchParams(location.search).get("theme");
document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";

async function setupReviews() {
  const reviews = await api("reviews");
  if (!reviews.length) {
    document.querySelector(".home-reviews").hidden = true;
    return;
  }
  const cards = document.querySelectorAll(".review");
  const reviewPages = document.querySelectorAll(".review-pages button");
  let reviewPage = 0;

  function showReviews(page) {
    reviewPage = (page + reviews.length) % reviews.length;
    cards.forEach((card, index) => {
      const review = reviews[(reviewPage + index) % reviews.length];
      const photo = card.querySelector("img");
      const initials = card.querySelector(".review-initials");
      if (review.photo) {
        photo.src = `assets/reviewer-${review.photo}.jpg`;
      } else {
        photo.removeAttribute("src");
      }
      card.querySelector(".review-portrait").hidden = !review.photo;
      initials.textContent = review.initials || "";
      initials.hidden = !review.initials;
      const heading = card.querySelector("h3");
      const quote = card.querySelector("blockquote");
      heading.textContent = review.name;
      const rating = card.querySelector(".review-rating");
      rating.setAttribute("aria-label", review.rating + " out of 5 stars");
      rating.querySelectorAll("svg").forEach((star, index) => {
        star.classList.toggle("empty", index >= review.rating);
        star.classList.toggle("half", index + 0.5 === review.rating);
      });
      quote.textContent = review.quote;
      quote.lang = review.language || "en";
      quote.dir = "auto";
    });
    reviewPages.forEach((button, index) => {
      if (index === reviewPage) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  }

  document.getElementById("previous-review").addEventListener("click", () => showReviews(reviewPage - 1));
  document.getElementById("next-review").addEventListener("click", () => showReviews(reviewPage + 1));
  reviewPages.forEach((button, index) => button.addEventListener("click", () => showReviews(index)));
  showReviews(reviewPage);
}
setupReviews().catch(showError);
