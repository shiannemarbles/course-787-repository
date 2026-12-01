(function () {
    'use strict';

    angular.module('MenuApp')
    .controller('ItemsController', ItemsController);

    ItemsController.$inject = ['itemsForCategory'];
    function ItemsController(itemsForCategory) {
        var itemsCtrl = this;
        itemsCtrl.items = itemsForCategory.menu_items;
    }
})();