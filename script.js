const properties = [
 {
   id: 1,
   name: "Skyline Apartment",
   location: "Anna Nagar, Chennai",
   price: 4500000,
   priceLabel: "₹45 Lakh",
   type: "apartment",
   status: "sale",
   beds: 2,
   area: "1100 sqft",
   image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
   description: "A well-ventilated 2BHK apartment on the 7th floor with a city view. Gated community with 24/7 security, gym, and parking."
 },
 {
   id: 2,
   name: "Green Valley Villa",
   location: "Whitefield, Bengaluru",
   price: 12500000,
   priceLabel: "₹1.25 Crore",
   type: "villa",
   status: "sale",
   beds: 4,
   area: "2800 sqft",
   image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80",
   description: "A spacious 4BHK independent villa with a private garden, modular kitchen, and two-car garage. Located in a premium gated township."
 },
 {
   id: 3,
   name: "Urban Studio Flat",
   location: "Koramangala, Bengaluru",
   price: 18000,
   priceLabel: "₹18,000/mo",
   type: "apartment",
   status: "rent",
   beds: 1,
   area: "480 sqft",
   image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
   description: "A compact and modern studio flat ideal for working professionals. Fully furnished with high-speed WiFi and close to tech parks."
 },
 {
   id: 4,
   name: "Sunrise Residency",
   location: "Adyar, Chennai",
   price: 6800000,
   priceLabel: "₹68 Lakh",
   type: "apartment",
   status: "sale",
   beds: 3,
   area: "1450 sqft",
   image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
   description: "A 3BHK apartment in one of Chennai's most sought-after neighbourhoods. Close to schools, hospitals, and shopping malls."
 },
 {
   id: 5,
   name: "Heritage Bungalow",
   location: "Jubilee Hills, Hyderabad",
   price: 22000000,
   priceLabel: "₹2.2 Crore",
   type: "villa",
   status: "sale",
   beds: 5,
   area: "4200 sqft",
   image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
   description: "An elegant 5BHK bungalow with a private pool, home theatre, and landscaped garden. A true luxury living experience."
 },
 {
   id: 6,
   name: "Cozy 2BHK Flat",
   location: "T. Nagar, Chennai",
   price: 22000,
   priceLabel: "₹22,000/mo",
   type: "apartment",
   status: "rent",
   beds: 2,
   area: "950 sqft",
   image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
   description: "A well-maintained 2BHK apartment available for rent. Ideal for small families. Close to metro station and markets."
 },
 {
   id: 7,
   name: "Commercial Plot – 1200 sqft",
   location: "OMR Road, Chennai",
   price: 8000000,
   priceLabel: "₹80 Lakh",
   type: "plot",
   status: "sale",
   beds: 0,
   area: "1200 sqft",
   image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
   description: "A prime commercial plot located on OMR Road — Chennai's IT corridor. NA-approved with clear title deeds. Excellent investment opportunity."
 },
 {
   id: 8,
   name: "Hillside Villa",
   location: "Ooty, Tamil Nadu",
   price: 35000,
   priceLabel: "₹35,000/mo",
   type: "villa",
   status: "rent",
   beds: 3,
   area: "2000 sqft",
   image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
   description: "A charming 3BHK villa surrounded by lush greenery in the Nilgiris. Perfect for a holiday home or remote work getaway."
 },
 {
   id: 9,
   name: "Residential Plot – 600 sqft",
   location: "Mogappair, Chennai",
   price: 3200000,
   priceLabel: "₹32 Lakh",
   type: "plot",
   status: "sale",
   beds: 0,
   area: "600 sqft",
   image: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=600&q=80",
   description: "A CMDA-approved residential plot in a developing area. Good connectivity and suitable for building your dream home."
 }
];


function renderCards(list) {
 const grid = document.getElementById("listingsGrid");
 const noResults = document.getElementById("noResults");


 grid.innerHTML = "";


 if (list.length === 0) {
   noResults.style.display = "block";
   return;
 }


 noResults.style.display = "none";


 list.forEach(function(property) {
   const card = document.createElement("div");
   card.classList.add("property-card");


   const badgeClass = property.status === "sale" ? "badge-sale" : "badge-rent";
   const badgeLabel = property.status === "sale" ? "For Sale" : "For Rent";


   const bedsText = property.beds > 0 ? property.beds + " BHK" : "Open Plot";


   card.innerHTML = `
     <img src="${property.image}" alt="${property.name}" />
     <div class="card-body">
       <div class="card-top">
         <span class="card-name">${property.name}</span>
         <span class="badge ${badgeClass}">${badgeLabel}</span>
       </div>
       <p class="card-location">📍 ${property.location}</p>
       <p class="card-price">${property.priceLabel}</p>
       <div class="card-details">
         <span>🏠 ${property.type}</span>
         <span>🛏 ${bedsText}</span>
         <span>📐 ${property.area}</span>
       </div>
     </div>
   `;


   card.addEventListener("click", function() {
     openModal(property);
   });


   grid.appendChild(card);
 });
}


function searchProperties() {
 const query = document.getElementById("searchInput").value.toLowerCase().trim();


 const results = properties.filter(function(p) {
   return (
     p.name.toLowerCase().includes(query) ||
     p.location.toLowerCase().includes(query)
   );
 });


 renderCards(results);
}


document.getElementById("searchInput").addEventListener("keypress", function(e) {
 if (e.key === "Enter") {
   searchProperties();
 }
});


function filterProperties() {
 const typeFilter   = document.getElementById("filterType").value;
 const statusFilter = document.getElementById("filterStatus").value;
 const priceFilter  = document.getElementById("filterPrice").value;


 const results = properties.filter(function(p) {


   const typeMatch = typeFilter === "all" || p.type === typeFilter;


   const statusMatch = statusFilter === "all" || p.status === statusFilter;


   let priceMatch = true;
   if (priceFilter === "low")  priceMatch = p.price < 5000000;
   if (priceFilter === "mid")  priceMatch = p.price >= 5000000 && p.price <= 10000000;
   if (priceFilter === "high") priceMatch = p.price > 10000000;


   return typeMatch && statusMatch && priceMatch;
 });


 renderCards(results);
}


function resetFilters() {
 document.getElementById("filterType").value   = "all";
 document.getElementById("filterStatus").value = "all";
 document.getElementById("filterPrice").value  = "all";
 document.getElementById("searchInput").value  = "";
 renderCards(properties);
}


function openModal(property) {
 document.getElementById("modalImg").src = property.image;
 document.getElementById("modalName").textContent = property.name;
 document.getElementById("modalLocation").querySelector("span").textContent = property.location;
 document.getElementById("modalPrice").querySelector("span").textContent = property.priceLabel;
 document.getElementById("modalType").querySelector("span").textContent = property.type.charAt(0).toUpperCase() + property.type.slice(1);
 document.getElementById("modalDesc").textContent = property.description;


 const bedsText = property.beds > 0 ? property.beds + " BHK" : "Open Plot";
 document.getElementById("modalBeds").querySelector("span").textContent = bedsText + "  |  " + property.area;


 const statusEl = document.getElementById("modalStatus");
 statusEl.textContent = property.status === "sale" ? "✅ Available for Sale" : "✅ Available for Rent";
 statusEl.style.background = property.status === "sale" ? "#e8f4e8" : "#fff3e0";
 statusEl.style.color = property.status === "sale" ? "#2e7d32" : "#e65100";


 const contactBtn = document.querySelector(".contact-btn");


 const subject = encodeURIComponent("Inquiry about " + property.name);
 const body = encodeURIComponent(
  "Hello,\n\nI am interested in the property: " +
  property.name +
  " located at " +
  property.location +
  ".\n\nPlease share more details.\n\nThank you."
 );


 contactBtn.onclick = function() {
  window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=agent@propnest.com&su=${subject}&body=${body}`,
    "_blank"
  );
 };


 document.getElementById("modalOverlay").classList.add("active");
}


function closeModal() {
 document.getElementById("modalOverlay").classList.remove("active");
}


document.addEventListener("keydown", function(e) {
 if (e.key === "Escape") {
   closeModal();
 }
});


function submitForm(event) {
 event.preventDefault();


 const name    = document.getElementById("contactName").value;
 const email   = document.getElementById("contactEmail").value;
 const message = document.getElementById("contactMsg").value;


 if (name && email && message) {
   console.log("Form submitted:", { name, email, message });


   document.getElementById("formSuccess").style.display = "block";


   document.getElementById("contactName").value  = "";
   document.getElementById("contactEmail").value = "";
   document.getElementById("contactMsg").value   = "";


   setTimeout(function() {
     document.getElementById("formSuccess").style.display = "none";
   }, 3000);
 }
}


renderCards(properties);


