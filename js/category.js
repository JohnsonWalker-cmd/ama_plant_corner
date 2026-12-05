function getCategorySlug() {
  return new URLSearchParams(window.location.search).get("type");
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function createItemCard(item) {
  const card = createElement("article", "product-item");

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt;
  image.width = 720;
  image.height = 480;
  image.loading = "lazy";

  const message = `Hello Ama, I'm interested in the ${item.name}.`;
  const link = createElement("a", "btn", "Ask about this");
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(createElement("span", "visually-hidden", ` (${item.name}, opens in a new tab)`));

  card.append(
    image,
    createElement("h2", "", item.name),
    createElement("p", "item-price", `GH\u20B5 ${item.price}`),
    createElement("p", "item-desc", item.description),
    link,
  );
  return card;
}

function renderCategory(category) {
  document.title = `${category.title} | Ama's Plant Corner`;
  document.querySelector("#category-title").textContent = category.title;
  document.querySelector("#category-intro").textContent = category.intro;
  document.querySelector(".products").append(...category.items.map(createItemCard));
}

function renderNotFound() {
  document.title = "Category not found | Ama's Plant Corner";
  document.querySelector("#category-title").textContent = "Category not found";
  const intro = document.querySelector("#category-intro");
  intro.textContent = "We couldn't find that category. ";
  const back = createElement("a", "", "See everything we sell");
  back.href = "index.html#what-we-sell";
  intro.append(back);
}

const slug = getCategorySlug();
if (slug && Object.hasOwn(CATEGORIES, slug)) {
  renderCategory(CATEGORIES[slug]);
} else {
  renderNotFound();
}
