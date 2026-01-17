enum Auth {
    Google,
    Facebook,
    Password
}
function login (authType : Auth){
    if (authType === Auth.Facebook){  
        console.log("Login with Facebook");
    } 
    else if (authType === Auth.Google){
        console.log("Login with Google");
    }
    else if (authType === Auth.Password){
        console.log("Login with Password");
    }
}
login(Auth.Google)
login(Auth.Facebook)
login(Auth.Password)
