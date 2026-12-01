//menudata service  
(function () {
'use strict';

    angular.module('data')
    .service('MenuDataService', MenuDataService);

    MenuDataService.$inject = ['$http'];
    function MenuDataService($http) {
        var menuService = this;

        //getallCategories
        menuService.getAllCategories = function () {
            //server call
            return $http({
                method: "GET",
                url: ("https://coursera-jhu-default-rtdb.firebaseio.com/categories.json")
            }).then(function(result){
                return result.data;
            });
        };

        //getItemsForCategory
        menuService.getItemsForCategory = function (categoryShortName) {
            //server call
            return $http({
                method: "GET",
                url: ( "https://coursera-jhu-default-rtdb.firebaseio.com/menu_items/" + categoryShortName + ".json")
            }).then(function(result){
                return result.data;
            });
        };
    };

})();