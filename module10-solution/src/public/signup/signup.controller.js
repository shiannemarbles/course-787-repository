(function () {
 "use strict";

    angular.module('public')
    .controller('SignUpController', SignUpController);

    SignUpController.$inject = ['MenuService', 'UserInfoService'];
    function SignUpController(MenuService, UserInfoService) {
        var signup = this;

        signup.user = {};
        signup.invalidItem = false;
        signup.completed = false;
        signup.requestError = false;
        signup.submitting = false;

        signup.submit = function () {
            //signup.completed = true;

            signup.completed = false;
            signup.invalidItem = false;
            signup.requestError = false;

            //gets the specific user and favorite menu item from the form
            var user = angular.copy(signup.user);
            var favoriteItem = (user.favoriteItem || "").trim().toUpperCase();

            var result = favoriteItem.match(/^([A-Z]+)([1-9]\d*)$/); //regex matching user input

            //validate input
            if(result === null) {
                signup.invalidItem = true;
                return;
            }

            //parse the user input into category and menuIndex
            var category = result[1];
            var menuIndex = parseInt(result[2], 10) - 1;

            signup.submitting = true; //status of form submission
            
            MenuService.getMenuItem(category,menuIndex).then(function (data) {
                if(data === null || data.short_name !== favoriteItem) {
                    signup.invalidItem = true;
                } 
                else {
                    signup.invalidItem = false;
                    user.favoriteItem = favoriteItem;
                    UserInfoService.saveUserInfo(user, data);
                    signup.completed = true;
                }
            }, function (error) {
                signup.requestError = true;
                console.log(error);
            })
            .finally(function () {
                signup.submitting = false;
            }); 
        }; 
    } //signUpController end
})();