let cnt = document.querySelector('.product_container');

fetch('https://dummyjson.com/products')
    .then((res) => res.json())
    .then((data) => {
        console.log(data)
        displayData(data.products);
    })
    .catch((error) => {
        console.log(error);
    });

function displayData(products) {
    let input = "";

    products.forEach((val) => {
        let title = val.title;
        let id = val.id
        let rating = val.rating;
        let price = val.price;
        let image = val.images[0];
        let discount = Math.round(val.discountPercentage);

        input += `
    <a href="./product_views.html" onclick="getid(${id})" class="block">
  <div class="p-4">
    <div class="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 p-4">

      <!-- Image -->
      <img 
        src="${image}"
        alt="Product"
        class="w-full h-56 object-contain rounded-md"
      />

      <!-- Title -->
      <p>${title}</p>

      <!-- Variant -->
      <p class="text-sm text-gray-500 mt-1">
        Yellow, Pack of 1
      </p>

      <!-- Rating -->
      <div class="flex items-center mt-2">
        <span class="bg-green-600 text-white text-xs px-2 py-0.5 rounded">
          ${rating} ★
        </span>
        <span class="text-sm text-gray-500 ml-2">
          (3,746)
        </span>
      </div>

      <!-- Price -->
      <div class="flex items-center mt-3 space-x-2">
        <span class="text-lg font-semibold text-black">$${price}</span>
        <span class="text-sm text-gray-400 line-through">$999</span>
        <span class="text-sm text-green-600 font-medium">${discount}% off</span>
      </div>

    </div>
  </div>
</a>
    `;
    });

    cnt.innerHTML = input;
}

function getid(id){
  console.log(id)
    localStorage.setItem("product_id" , id)
}