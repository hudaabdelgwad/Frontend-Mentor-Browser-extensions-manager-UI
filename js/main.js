let allBtn=document.querySelector(".all");
let activBtn=document.querySelector(".active");
let inActivBtn=document.querySelector(".inactive");
let gridContainer =document.querySelector(".grid-container");
let buttons = document.querySelectorAll(".filter button");
let mode = document.querySelector(".mode");



let myData; // global

async function loadData() {
  try {
    const res = await fetch("data.json");
    myData = await res.json(); // store globally
  } catch (err) {
    console.error("Error loading data:", err);
  }
}

loadData();
function createCard(item,index) {
    let newCard = document.createElement("div");
    newCard.className = `card`;
    // --- Card details section ---
    let cardDetails = document.createElement("div");
    cardDetails.className = "details";

    let elLogo = document.createElement("img");
    elLogo.src = item.logo;

    let nameDec = document.createElement("div");
    let name = document.createElement("h2");
    name.textContent = item.name;
    let description = document.createElement("p");
    description.textContent = item.description;

    nameDec.append(name, description);
    cardDetails.append(elLogo, nameDec);

    // --- Buttons section ---
    let removeBtn = document.createElement("button");
    removeBtn.className = "remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => newCard.remove());

    let activeStatus = document.createElement("span");
    activeStatus.setAttribute("is-active",item.isActive);
    activeStatus.setAttribute("tabindex","0")


    let btns = document.createElement("div");
    btns.className = "btns";
   
    
    btns.append(removeBtn, activeStatus);

    // --- Final assembly ---
    newCard.append(cardDetails, btns);

    return newCard;
}


function renderCards(data) {
    gridContainer.innerHTML = ""; // clear previous cards
    data.forEach((item ,index) => {
        gridContainer.appendChild(createCard(item,index));
    });
}
window.onload = () => {
  if (myData) {
    renderCards(myData);
  } else {
    // wait until myData is ready
    loadData().then(() => renderCards(myData));
  }
};
function setActiveButton(clickedBtn) {
    buttons.forEach(btn => btn.setAttribute("clicked","f")); // reset all
    clickedBtn.setAttribute("clicked","t"); // highlight only the one clicked
}
// ✅ Example usage
allBtn.addEventListener("click", () => {
   setActiveButton(allBtn);
    renderCards(myData); // shows all items
    
});

// You can also filter:
activBtn.addEventListener("click", () => {
   setActiveButton(activBtn);
    renderCards(myData.filter(item => item.isActive));

    
});

inActivBtn.addEventListener("click", () => {
   setActiveButton(inActivBtn);
    renderCards(myData.filter(item => !item.isActive));
});


gridContainer.addEventListener("click", (e) => {
    if (e.target.matches("[is-active]")) {
        let el = e.target;
        let current = el.getAttribute("is-active") === "true";
        let newStatus = !current;
        el.setAttribute("is-active", newStatus);
    }
});

let logo = document.querySelector(".logo");
mode.addEventListener("click",(e)=>{
      document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    e.target.src="assets/images/icon-sun.svg";
    logo.src="assets/images/logo_white.svg";
  }else
  {
    logo.src="assets/images/logo.svg"
    e.target.src="assets/images/icon-moon.svg";
  }
})

