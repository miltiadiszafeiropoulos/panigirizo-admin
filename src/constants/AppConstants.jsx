const AppConstants = {
    // change whatever needs...
    ENVIROMENT : "ENV_DEVELOPMENT",

    ENV_PRODUCTION: "ENV_PRODUCTION",
    ENV_STAGING: "ENV_STAGING",
    ENV_DEVELOPMENT: "ENV_DEVELOPMENT",
  
    GetUrl() {
        switch (this.ENVIROMENT) {
        case this.ENV_PRODUCTION:
            return "https://server.panigirizo.com";
        case this.ENV_STAGING:
            return "https://server-beta.panigirizo.com";
        default:
            return "http://localhost:4000";
        }
    },

    GetFileServerUrl() {
        switch (this.ENVIROMENT) {
            case this.ENV_PRODUCTION:
                return "https://files.panigirizo.com";
            case this.ENV_STAGING:
                return "https://files-beta.panigirizo.com";
            default:
                return "http://192.168.1.2:5000";
        }
    },
    

    GoogleMapsApiKey: "AIzaSyBbTNXVtQkPkknlAQJ_IeZsmVYrX1E9jb0",  // GOOGLE MAP API KEY
  

    ReturnUrl() {
        return window.location.origin;         // ←  η οποία «ξέρει» αυτόματα το origin (πρωτόκολλο + domain + προαιρετικό port) της σελίδας που τρέχει το script.
    },

    // USER
    GetRegisterUrl() {
        return this.GetUrl() + "/api/v1/User/Register"; // Use "this" for method calls
    },

    GetLoginUrl() {
        return this.GetUrl() + "/api/v1/User/LogIn"; // Use "this" for method calls
    },

    GetLogOut(){
        return this.GetUrl() + "/api/v1/User/LogOut"; // Use "this" for method calls
    },

    GetForgotPassword(){
        return this.GetUrl() + "/api/v1/User/ForgotPassword"; // Use "this" for method calls
    },

    GetResetPassword(){
        return this.GetUrl() + "/api/v1/User/ChangePasswordWithToken"; // Use "this" for method calls
    },

    GetGoogleLogin(){
        return this.GetUrl() + "/api/v1/User/GoogleLogin?appId=CLIENTAPP&returnUrl="+this.ReturnUrl(); // Use "this" for method calls
    },

    GetConfirmEmail(){
        return this.GetUrl() + "/api/v1/User/ConfirmEmail"; // Use "this" for method calls
    },

    GetResendEmail(){
        return this.GetUrl() + "/api/v1/User/ResendConfirmEmail"; // Use "this" for method calls
    },

    // ACCOUNT
    GetAccountInfo(){
        return this.GetUrl() + "/AccountInfo"; // Use "this" for method calls
    },

    // FESTIVALS
    GetFestivals() {
        return this.GetUrl() + "/festivals"; // Use "this" for method calls
    },
    
    GetFestivalById() {
        return this.GetUrl() + "/getById"; // Use "this" for method calls
    },

    GetCreateFestival() {
        return this.GetUrl() + "/CreateFestival"; // Use "this" for method calls
    },

    // FILE
    GetAllFiles(){
        return this.GetFileServerUrl() + '/getFiles'; // Use "this" for method calls
    },

    GetAllFilesByType(){
        return this.GetFileServerUrl() + '/getByType'; // Use "this" for method calls
    },

    GetUploadFile(){
        return this.GetFileServerUrl() + '/files'; // Use "this" for method calls
    },

    GetDeleteFile(){
        return this.GetFileServerUrl() + '/deleteFile'; // Use "this" for method calls
    },

}

export { AppConstants };
