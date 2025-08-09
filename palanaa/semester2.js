console.log('second semester js file loaded');
console.log(document.getElementById("main_heading"));
console.log(document.getElementsByClassName("heading-class"));
console.log(document.getElementsByTagName("h1"));
let heading = document.getElementById("main_heading");
console.log(heading);
heading.addEventListener("click",function (e) {
    console.log('heading clicked')
    heading.style.backgroundColor = "green";
    
    }
);
document.getElementById('login_form').addEventListener("submit",function(e){
    console.log(e);
    e.preventDefault();
    console.log('form submitted')

});
   
