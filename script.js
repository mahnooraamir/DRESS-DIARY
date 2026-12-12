function showEvent(name) {
        document.getElementById("look-event").textContent= name; 
    } 
let topImages=["../images/t11.png","../images/t333.png","../images/t22.png"];
let topNames=["Brown Puff Top","Pink Bow Top","Green Floral Top"];
let t=0;
let bottomImages=["../images/b1.png","../images/b333.png","../images/b2.png"];
let bottomNames=["Long Skirt","Star Jeans","Ruffle Skirt"];
let b=0;
let shoesImages=["../images/s1.png","../images/s3.png","../images/s44.png"];
let shoesNames=["Bow Heels","Sneakers","Bow Flats"];
let s=0;
function changeTop(step){
    t=t+step;
    if(t<0)
    {t=2;}
    if(t>2)
    {t=0;}
    document.getElementById("top-image").src=topImages[t];
    document.getElementById("top-name").textContent=topNames[t];
    document.getElementById("look-top").textContent=topNames[t];
}
function changeBottom(step){
    b=b+step;
    if(b<0)
    {b=2;}
    if(b>2)
    {b=0;}
    document.getElementById("bottom-image").src=bottomImages[b];
    document.getElementById("bottom-name").textContent=bottomNames [b];
    document.getElementById("look-bottom").textContent= bottomNames[b];
}
function changeShoes(step){
    s=s+step;
    if(s<0)
    {s=2;}
    if(s>2)
    {s=0;}
    document.getElementById("shoes-image").src=shoesImages[s];
    document.getElementById("shoes-name").textContent=shoesNames [s];
    document.getElementById("look-shoes").textContent= shoesNames[s];
}
function saveLook(){
    let Top=document.getElementById("look-top").textContent;
    let Bottom= document.getElementById("look-bottom").textContent;
    let Shoes=document.getElementById("look-shoes").textContent;
    let Event=document.getElementById("look-event").textContent;

    localStorage.setItem("Top",Top);
    localStorage.setItem("Bottom",Bottom);
    localStorage.setItem("Shoes",Shoes);
    localStorage.setItem("Event",Event);
    alert("Look is saved in the LookBook!");
}
function showLook() {
    let box=document.getElementById("saved-look");
    if(box==null)
    {
        return;
    }
    if(localStorage.getItem("Top")==null )
    {
        box.innerHTML= "<div class='no-outfit'>No looks saved yet. Select your favorite pieces and then click <b>Save to LookBook</b>.</div> ";
    }else {
        box.innerHTML=
        `<div class="saved-card" >
        <p><b>Top:</b> ${localStorage.getItem("Top")}</p>
        <p><b>Bottom:</b> ${localStorage.getItem("Bottom")}</p>
        <p><b>Shoes:</b> ${localStorage.getItem("Shoes")}</p>
        <p><b>Event:</b> ${localStorage.getItem("Event")}</p>
        <div class="card-buttons">
            <button type="button" onclick="changeOutfit()">Change Outfit</button>
            <button type="button" onclick="removeOutfit()">Remove Outfit</button>
        </div>
        </div>
        `;
    }
}
    function changeOutfit(){
        window.location.href="Planner.html";
    }
    function removeOutfit() {
    localStorage.removeItem("Top");
    localStorage.removeItem("Bottom");
    localStorage.removeItem("Shoes");
    localStorage.removeItem("Event");
    showLook();
}

showLook();

