let allProducts = [];

//  პროდუქტები
function fetchProducts() {
    axios.get("https://restaurant.stepprojects.ge/api/Products/GetAll")
        .then(function (response) {
            allProducts = response.data;
            renderProducts(allProducts); // თავიდან ყველა აჩვენე
        })
        .catch(err => console.error("პროდუქტის შეცდომა:", err));
}

// კატეგორიები და შექმენი ღილაკები
// function fetchCategories() {
//     axios.get("https://restaurant.stepprojects.ge/api/Categories/GetAll")
//         .then(function (response) {
//             const categories = response.data;
//             const container = document.getElementById("category-buttons");

//             // ყველა
//             const allBtn = document.createElement("button");
//             allBtn.textContent = "All";
//             allBtn.className = "btn btn-secondary";
//             allBtn.onclick = () => renderProducts(allProducts);
//             container.appendChild(allBtn);


//             // დანარჩენი კატეგორიები
//             categories.forEach(category => {
//                 const btn = document.createElement("button");
//                 btn.textContent = category.name;
//                 btn.className = "btn btn-outline-danger flex-fill m-1 p-3 ";
//                 btn.onclick = () => {
//                     const filtered = allProducts.filter(p => p.categoryId === category.id);
//                     renderProducts(filtered);
//                 };
//                 container.appendChild(btn);
//             });
//         })
//         .catch(err => console.error("კატეგორიის შეცდომა:", err));
// }

// პროდუქტები
function renderProducts(products) {
    const container = document.getElementById("dishes-row");
    container.innerHTML = ""; // გაწმენდა



    products.forEach(item => {
        var col = document.createElement("div");
        col.className = "col-md-4 col-12 mb-3";

        var card = document.createElement("div");
        card.className = "card h-100";

        var cardBody = document.createElement("div");
        cardBody.className = "card-body text-center p-0";

        //  სურათი
        var img = document.createElement("img");
        img.src = item.image || "https://dummyimage.com/300x200/cccccc/000000&text=No+Image";
        img.className = "img-fluid mb-2";
        img.alt = item.name;

        var cardFooter = document.createElement("div");
        cardFooter.className = "card-footer";

        var h3 = document.createElement("h3");
        h3.textContent = item.name;
        h3.className = "card-title";

        var p = document.createElement("p");
        p.innerHTML = "<strong> Price: </strong>$" + item.price;

        var h2 = document.createElement("h2");
        h2.innerHTML = "<strong> nuts: </strong>" + (item.nuts ? "Yes" : "No");

        var h4 = document.createElement("h4");
        h4.innerHTML = "<strong> spiciness: </strong>" + item.spiciness;

        var h5 = document.createElement("h5");
        h5.innerHTML = "<strong> vegetarian: </strong>" + (item.vegeterian ? "Yes" : "No");

        cardBody.appendChild(img);
        cardFooter.appendChild(h3);
        cardFooter.appendChild(p);
        cardFooter.appendChild(h2);
        cardFooter.appendChild(h4);
        cardFooter.appendChild(h5);

        // დამატება
        var addToCartBtn = document.createElement("button");
        addToCartBtn.className = "btn btn-success w-100 mt-2";
        addToCartBtn.textContent = "Add to Cart";
        addToCartBtn.onclick = function () {
            addToBasket(item.id);
        };
        cardFooter.appendChild(addToCartBtn);

        card.appendChild(cardBody);
        card.appendChild(cardFooter);
        col.appendChild(card);
        document.getElementById("dishes-row").appendChild(col);
    });
}

// ფილტრის ფუნქციონალი

// document.getElementById("applyBtn").addEventListener("click", function () {
//     // const spiceVal = parseInt(document.getElementById("spiceRange").value);
//     // const noNuts = document.getElementById("noNuts").checked;
//     // const vegetarian = document.getElementById("vegetarianOnly").checked;

//     const filtered = allProducts.filter(p => {
//         return (
//             p.spiciness >= spiceVal &&
//             (!noNuts || !p.nuts) &&
//             (!vegetarian || p.vegeterian)
//         );
//     });

//     renderProducts(filtered);
// });

document.getElementById("resetBtn").addEventListener("click", function () {
    // document.getElementById("spiceRange").value = 0;
    document.getElementById("spice-value").textContent = "0";
    // document.getElementById("noNuts").checked = false;
    // document.getElementById("vegetarianOnly").checked = false;
    renderProducts(allProducts);
});

document.getElementById("spiceRange").addEventListener("input", function () {
    document.getElementById("spice-value").textContent = this.value;
});


function addToBasket(productId) {
    axios.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
        productId: productId,
        quantity: 1
    })
        .then(response => {
            alert("Product added to cart!");
        })
        .catch(error => {
            console.error("Error adding to cart:", error);
            alert("შეცდომა კალათაში დამატებისას");
        });
}

// --------------------------

fetchProducts();
// fetchCategories();

// -------------------------- კატეგორიების ჩატვირთვა ----------------------
axios.get("https://restaurant.stepprojects.ge/api/Categories/GetAll").then(function (response) {
    var select = document.getElementById("category");

    response.data.forEach(category => {
        var option = document.createElement("option");
        option.value = category.id;
        option.innerText = category.name;

        select.appendChild(option);
    })
}).catch(function (err) {
    console.error(err);
});

function filterProducts(event) {
    event.preventDefault();

    var categoryId = document.getElementById("category").value;
    var spiciness = document.getElementById("spiceRange").value;

    var apiUrl = "";

    if (categoryId != "" && spiciness == "0") {
        apiUrl = "https://restaurant.stepprojects.ge/api/Products/GetFiltered?categoryId=" + categoryId;
    } else if (categoryId == "" && spiciness != "0") {
        apiUrl = "https://restaurant.stepprojects.ge/api/Products/GetFiltered?spiciness=" + spiciness;
    } else if (categoryId != "" && spiciness != "0") {
        apiUrl = `https://restaurant.stepprojects.ge/api/Products/GetFiltered?spiciness=${spiciness}&categoryId=${categoryId}`;
    }

    var dished = document.getElementById("dishes-row");
    dished.innerHTML = "";

    axios.get(apiUrl).then(function (response) {
        response.data.forEach(function (dish) {
            var col = document.createElement("div");
            col.className = "col-md-4 col-12 mb-3";

            var card = document.createElement("div");
            card.className = "card h-100";

            var cardBody = document.createElement("div");
            cardBody.className = "card-body text-center p-0";

            //  სურათი
            var img = document.createElement("img");
            img.src = dish.image || "https://dummyimage.com/300x200/cccccc/000000&text=No+Image";
            img.className = "img-fluid mb-2";
            img.alt = dish.name;

            var cardFooter = document.createElement("div");
            cardFooter.className = "card-footer";

            var h3 = document.createElement("h3");
            h3.textContent = dish.name;
            h3.className = "card-title";

            var p = document.createElement("p");
            p.innerHTML = "<strong> Price: </strong>$" + dish.price;

            var h2 = document.createElement("h2");
            h2.innerHTML = "<strong> nuts: </strong>" + (dish.nuts ? "Yes" : "No");

            var h4 = document.createElement("h4");
            h4.innerHTML = "<strong> spiciness: </strong>" + dish.spiciness;

            var h5 = document.createElement("h5");
            h5.innerHTML = "<strong> vegetarian: </strong>" + (dish.vegeterian ? "Yes" : "No");

            cardBody.appendChild(img);
            cardFooter.appendChild(h3);
            cardFooter.appendChild(p);
            cardFooter.appendChild(h2);
            cardFooter.appendChild(h4);
            cardFooter.appendChild(h5);

            // დამატება
            var addToCartBtn = document.createElement("button");
            addToCartBtn.className = "btn btn-success w-100 mt-2";
            addToCartBtn.textContent = "Add to Cart";
            addToCartBtn.onclick = function () {
                addToBasket(dish.id);
            };
            cardFooter.appendChild(addToCartBtn);

            card.appendChild(cardBody);
            card.appendChild(cardFooter);
            col.appendChild(card);
            document.getElementById("dishes-row").appendChild(col);
        });
    }).catch(function (err) {
        console.error(err);
    });
}