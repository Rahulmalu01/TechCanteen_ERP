let cartCount = 0;

// Add to cart
document.querySelectorAll(".addCart").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;

    const toast = new bootstrap.Toast(document.getElementById('liveToast'));
    toast.show();
  });
});

// Search filter
document.getElementById("searchInput").addEventListener("keyup", function(){
  let value = this.value.toLowerCase();
  document.querySelectorAll(".food-item").forEach(item=>{
    item.style.display = item.dataset.name.includes(value) ? "block" : "none";
  });
});

// Category filter
document.querySelectorAll(".filter-btn").forEach(btn=>{
  btn.addEventListener("click", function(){
    let category = this.dataset.category;
    document.querySelectorAll(".food-item").forEach(item=>{
      if(category==="all" || item.dataset.category===category){
        item.style.display="block";
      } else {
        item.style.display="none";
      }
    });
  });
});