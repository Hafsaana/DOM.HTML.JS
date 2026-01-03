// --- SECTION A: SELECTING ELEMENTS ---
// 1.
document.getElementById("mainTitle").textContent = "Welcome to the DOM Laboratory";

// 2.
const infoElems = document.getElementsByClassName("info");
for (let el of infoElems) { el.style.color = "red"; }

// 3.
const sec1Ps = document.querySelectorAll("#section1 p");
sec1Ps.forEach(p => p.style.backgroundColor = "lightblue");

// 4.
document.querySelector("#section1 p").style.fontWeight = "bold";

// 5.
const listItems = document.querySelectorAll("#myList li");
listItems.forEach(li => li.style.border = "1px solid black");

// 6.
document.querySelector("#myLink").textContent = "Visit Google";

// 7.
document.querySelector("#section4.card").style.backgroundColor = "orange";

// 8.
const secondInfo = document.querySelectorAll(".info")[1];
if (secondInfo) secondInfo.style.fontSize = "20px";

// 9.
const allDivs = document.getElementsByTagName("div");
for (let div of allDivs) { div.classList.add("highlight"); }

// 10.
document.querySelector("#output h2").textContent = "DOM Output Area";


// --- SECTION B: CONTENT & STYLES ---
// 11.
document.getElementById("p1").textContent = "This text was updated using textContent()";

// 12.
document.getElementById("section2").innerHTML = '<a href="#">New Dynamic Link</a>';

// 13.
console.log("Current href:", document.getElementById("myLink").getAttribute("href"));

// 14.
document.getElementById("myLink").setAttribute("href", "https://www.google.com/chrome/");

// 15.
document.getElementById("section1").style.backgroundColor = "green";
document.getElementById("section3").style.color = "red";

// 16 & 17.
const s1 = document.getElementById("section1");
s1.classList.add("highlight");
// s1.classList.remove("highlight"); 

// --- SECTION C: CREATING & INSERTING ---
// 18.
const newP = document.createElement("p");
newP.textContent = "New Paragraph Created!";
document.getElementById("output").appendChild(newP);

// 19.
const newItemD = document.createElement("li");
newItemD.textContent = "Item D";
document.getElementById("myList").appendChild(newItemD);

// 20.
const dynamicBox = document.createElement("div");
dynamicBox.className = "card";
dynamicBox.textContent = "Dynamically Added Box";
document.body.appendChild(dynamicBox);

// 21.
const list = document.getElementById("myList");
const itemB = Array.from(list.children).find(li => li.innerText === "Item B");
const itemX = document.createElement("li");
itemX.innerText = "Item X";
list.insertBefore(itemX, itemB);

// 22.
const firstP = document.querySelector("#section1 p");
const introP = document.createElement("p");
introP.textContent = "New Intro Paragraph";
document.getElementById("section1").insertBefore(introP, firstP);

// 23.
const btn = document.createElement("button");
btn.textContent = "Alert";
btn.onclick = () => alert("Hello!");
document.getElementById("section4").appendChild(btn);

// 24.
document.getElementById("output").innerHTML += "<h2>Extra Output</h2>";

// 25.
const p1Clone = document.getElementById("p1").cloneNode(true);
document.getElementById("section3").appendChild(p1Clone);


// --- SECTION D: REMOVING & REPLACING ---
// 26.
const itemA = Array.from(document.querySelectorAll("#myList li")).find(li => li.innerText === "Item A");
if (itemA) itemA.remove();

// 27.
// document.getElementById("section4").remove();

// 28.
const myList = document.getElementById("myList");
myList.removeChild(myList.lastElementChild);

// 29.
const msg = document.getElementById("btnMsg");
if (msg) msg.remove();

// 30.
const replacedLi = document.createElement("li");
replacedLi.textContent = "Replaced Item";
const targetB = Array.from(myList.children).find(li => li.innerText === "Item B");
if (targetB) targetB.replaceWith(replacedLi);

// 31.
const newH1 = document.createElement("h1");
newH1.textContent = "DOM Mastery in Progress";
document.getElementById("mainTitle").replaceWith(newH1);

// 32.
document.querySelectorAll(".info").forEach(info => {
    const p = document.createElement("p");
    p.textContent = "Replaced Info Paragraph";
    info.replaceWith(p);
});

// 33.
const sec2Link = document.querySelector("#section2 a");
const clickBtn = document.createElement("button");
clickBtn.textContent = "Click Here";
if (sec2Link) sec2Link.replaceWith(clickBtn);

// 34.
const outputArea = document.getElementById("output");
const oldH2 = outputArea.querySelector("h2");
const finalH2 = document.createElement("h2");
finalH2.textContent = "Replaced Output Heading";
if (oldH2) outputArea.replaceChild(finalH2, oldH2);
