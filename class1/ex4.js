// 1. Select the product container.

const product=document.querySelector(".product");
console.log(product);

// 2. Read its `data-category` attribute using `getAttribute()`.

const dataCategory=product.getAttribute("data-category");
console.log(dataCategory);

// 3. Select the image and read its `src` attribute.

const img=document.getElementById("productImage");
const readsrc=img.getAttribute("src");
console.log(readsrc);

// 4. Read the image's `alt` attribute.

const imgAlt=img.getAttribute("alt");
console.log(imgAlt);

// 5. Select the price paragraph and read its `data-price` attribute.

const price = document.getElementById("price");
const productPrice = price.getAttribute("data-price");
console.log(productPrice);

// 6. Change the image's `alt` attribute to `"Premium Gaming Laptop"` using `setAttribute()`.

img.setAttribute("alt", "Premium Gaming Laptop");

// 7. Change the `data-price` attribute to `"85000"` using `setAttribute()`.

price.setAttribute("data-price", "85000");

// 8. Change the product container's `data-category` attribute to `"computers"`.

product.setAttribute("data-category", "computers");

// 9. Read the updated attributes using `getAttribute()` and print them in the console.

console.log("Updated Alt:", image.getAttribute("alt"));
console.log("Updated Price:", price.getAttribute("data-price"));
console.log("Updated Category:", product.getAttribute("data-category"));
