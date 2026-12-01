(function () {
    'use strict';

    angular.module('MenuApp')
    .controller('CategoriesController', CategoriesController);

    CategoriesController.$inject = ['allCategories'];
    function CategoriesController(allCategories) {
        var categoriesCtrl = this;
        categoriesCtrl.categories = allCategories;
    }
})();