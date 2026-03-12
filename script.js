var menuBtn =
document.getElementById("menuBtn")
var navLinks =
document.getElementById("navLinks")
menuBtn.addEventListener("click",function(){
    if(navLinks.style.display==="flex")
    {navLinks.style.display="none"}
    else
    {navLinks.style.display="flex"}
})