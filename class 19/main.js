var Auth;
(function (Auth) {
    Auth[Auth["Google"] = 0] = "Google";
    Auth[Auth["Facebook"] = 1] = "Facebook";
    Auth[Auth["Password"] = 2] = "Password";
})(Auth || (Auth = {}));
function login(authType) {
    if (authType === Auth.Facebook) {
        console.log("Login with Facebook");
    }
    else if (authType === Auth.Google) {
        console.log("Login with Google");
    }
    else if (authType === Auth.Password) {
        console.log("Login with Password");
    }
}
login(Auth.Google);
login(Auth.Facebook);
login(Auth.Password);
