// ==========================================
// CODE CLASSROOM - DASHBOARD JS
// ==========================================


// GET LOGGED USER

const currentUser =

JSON.parse(

localStorage.getItem(
"codeClassroomCurrentUser"
)

);




// CHECK USER LOGIN

if(!currentUser){

    window.location.href =
    "login.html";

}




// ================================
// WELCOME NAME
// ================================


const userName =
document.getElementById(
"userName"
);


if(userName){

    userName.textContent =
    currentUser.name + " 👋";

}




// ================================
// PROFILE DETAILS
// ================================


const profileName =
document.getElementById(
"profileName"
);


if(profileName){

    profileName.textContent =
    currentUser.name;

}




const profileEmail =
document.getElementById(
"profileEmail"
);


if(profileEmail){

    profileEmail.textContent =
    currentUser.email;

}




const joinDate =
document.getElementById(
"joinDate"
);


if(joinDate){

    joinDate.textContent =
    currentUser.joined;

}





// ================================
// LOGOUT
// ================================


const logoutButton =
document.getElementById(
"logoutButton"
);



if(logoutButton){


logoutButton.addEventListener(
"click",
()=>{


localStorage.removeItem(
"codeClassroomCurrentUser"
);



alert(
"👋 Logged out successfully!"
);



window.location.href =
"login.html";


}

);


}