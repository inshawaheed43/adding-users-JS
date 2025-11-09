let form = document.querySelector("form");
let username = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");

const userManager = {
  users: [],
  init: function () {
    // e.preventDefault()
    form.addEventListener("submit", this.submitForm.bind(this));
  },
  submitForm: function (e) {
    e.preventDefault();
    this.addUser();
  },
  rederUi:function(){
document.querySelector(".users").innerHTML = ""
    this.users.forEach(function(user){
        const card = document.createElement("div")
        card.className= "bg-white/15 rounded-2xl shadow-xl p-8 flex flex-col items-center border hover:scale-105 transition"

        const img = document.createElement("img")
        img.className = "w-28 h-28 rounded-full object-cover mb-5 border-4 shadow"
        img.src= user.photo,
        card.appendChild(img)

        const name = document.createElement("h2")
        name.className = "text-2xl font-bold mb-1 text-blue-700"
        name.textContent= user.name
        card.appendChild(name)

        const role = document.createElement("p")
        role.className= "text-purple-500 mb-2 font-medium"
        role.textContent= user.role
        card.appendChild(role)

        const dec = document.createElement("p")
        dec.className = "text-gray-700 text-center"
        dec.textContent= user.bio
        card.appendChild(dec)

        document.querySelector(".users").appendChild(card)


    })
  },
  addUser: function () {
      this.users.push({
      username: username.value,
      role:role.value,
      bio:bio.value,
      photo:photo.value,
    });
    form.reset();
    this.rederUi( console.log("added users"));
  },
  removeUser: function () {},
};
userManager.init();
