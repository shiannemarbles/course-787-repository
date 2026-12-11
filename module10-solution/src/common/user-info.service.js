(function () {
"use strict";

angular.module('common')
.service('UserInfoService', UserInfoService);

function UserInfoService() {
    var service = this;
    var userInfo = null;

    service.saveUserInfo = function (user, favoriteMenuItem) {
        userInfo = angular.copy(user);
        userInfo.favoriteMenuItem = angular.copy(favoriteMenuItem);
    };

    service.getUserInfo = function () {
        return userInfo;
    };
}

})();