function show(id){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// IMAGE PREVIEW
function previewImage(){
  const file = document.getElementById("image").files[0];
  const reader = new FileReader();

  reader.onload = function(){
    document.getElementById("preview").src = reader.result;
  }

  if(file) reader.readAsDataURL(file);
}

// SUBMIT
function submitFarmer(){
  const reader = new FileReader();
  const file = document.getElementById("image").files[0];

  reader.onload = function(){

    const data = {
      name: name.value,
      crop: crop.value,
      price: price.value,
      location: location.value,
      phone: phone.value,
      image: reader.result
    };

    let farmers = JSON.parse(localStorage.getItem("farmers")) || [];
    farmers.push(data);
    localStorage.setItem("farmers", JSON.stringify(farmers));

    alert("Saved!");
  }

  if(file) reader.readAsDataURL(file);
}

// LOAD
function loadFarmers(){
  const list = document.getElementById("list");
  const data = JSON.parse(localStorage.getItem("farmers")) || [];

  const fc = filterCrop.value.toLowerCase();
  const fl = filterLoc.value.toLowerCase();

  list.innerHTML = "";

  data
  .filter(f => f.crop.toLowerCase().includes(fc) && f.location.toLowerCase().includes(fl))
  .forEach(f=>{
    list.innerHTML += `
      <div class="card">
        <img src="${f.image}" width="100%">
        <h3>${f.name}</h3>
        <p>${f.crop}</p>
        <p>₹${f.price}</p>
        <p>${f.location}</p>
        <p>${f.phone}</p>
      </div>
    `;
  });
}