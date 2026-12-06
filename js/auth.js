// ==========================================
// CODE CLASSROOM - AUTH SYSTEM
// REGISTER FUNCTION
// ==========================================


const registerForm = 
document.getElementById("registerForm");



if(registerForm){


registerForm.addEventListener(
"submit",
function(event){


event.preventDefault();



const name =
document.getElementById("registerName")
.value
.trim();



const email =
document.getElementById("registerEmail")
.value
.trim();



const password =
document.getElementById("registerPassword")
.value
.trim();



const confirmPassword =
document.getElementById("confirmPassword")
.value
.trim();



const message =
document.getElementById("registerMessage");





// EMPTY CHECK

if(
name === "" ||
email === "" ||
password === "" ||
confirmPassword === ""
){


message.textContent =
"⚠️ Please fill all details.";


message.style.color =
"red";


return;

}





// PASSWORD CHECK


if(password !== confirmPassword){


message.textContent =
"❌ Passwords do not match.";


message.style.color =
"red";


return;


}







// GET EXISTING USERS


let users =
JSON.parse(
localStorage.getItem("codeClassroomUsers")
)
|| [];





// CHECK EMAIL


const existingUser =
users.find(
user =>
user.email === email
);




if(existingUser){


message.textContent =
"⚠️ Email already registered. Please login.";


message.style.color =
"red";


return;


}







// CREATE USER


const newUser = {


name:name,

email:email,

password:password,

date:
new Date()
.toLocaleDateString()


};







// SAVE USER


users.push(newUser);



localStorage.setItem(

"codeClassroomUsers",

JSON.stringify(users)

);







message.textContent =
"🎉 Registration successful! Redirecting...";


message.style.color =
"green";







setTimeout(()=>{


window.location.href =
"login.html";


},2000);




}


);


}
// ==========================================
// LOGIN FUNCTION
// ==========================================


const loginForm =
document.getElementById("loginForm");



if(loginForm){


loginForm.addEventListener(
"submit",
function(event){


event.preventDefault();





const email =
document
.getElementById("loginEmail")
.value
.trim();




const password =
document
.getElementById("loginPassword")
.value
.trim();





const message =
document.getElementById("loginMessage");







// GET USERS


const users =

JSON.parse(

localStorage.getItem(
"codeClassroomUsers"
)

)

|| [];







// FIND USER


const user =

users.find(

account =>

account.email === email &&

account.password === password

);








// LOGIN SUCCESS


if(user){



localStorage.setItem(

"codeClassroomCurrentUser",

JSON.stringify({

    name:user.name,

    email:user.email,

    joined:user.date

})

);





message.textContent =

"🎉 Login successful! Opening dashboard...";



message.style.color =

"green";







setTimeout(()=>{


window.location.href =

"dashboard.html";



},1500);




}






// LOGIN FAILED


else{


message.textContent =

"❌ Invalid email or password. Please register first.";



message.style.color =

"red";



}



}


);


}

// ==========================================
// DASHBOARD LOGIN PROTECTION
// ==========================================


const currentUser =
JSON.parse(
localStorage.getItem(
"codeClassroomCurrentUser"
)
);



if(
window.location.pathname.includes("dashboard.html")
){

if(!currentUser){


window.location.href =
"login.html";


}


}