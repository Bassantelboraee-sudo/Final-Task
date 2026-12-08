document.getElementById("welcomeBtn").addEventListener("click",function() {
document.getElementById("welcomeMsg").textContent = "أهلا بيكى فى صفحتى البحثية نورتينى😍💖"
 alert("أهلا بيكى فى صفحتى البحثيه نورتينى");
});
document.getElementById("colorBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark-bg");
});
document.getElementById("toggleBtn").addEventListener("click", function() {
    let info = document.getElementById("moreInfo");
 info.style.display = (info.style.display === "none") ? "block" : "none";
});
