(function () {
 "use strict";

    angular.module('public')
    .controller('MyInfoController', MyInfoController);

    MyInfoController.$inject = ['UserInfoService'];
    function MyInfoController(UserInfoService) {
        var myInfo = this;

        myInfo.user = UserInfoService.getUserInfo();

        if(myInfo.user !== null) {
            myInfo.categoryShortName = myInfo.user.favoriteMenuItem.short_name.match(/^[A-Z]+/)[0];
        }

    } //MyInfoController end
})();