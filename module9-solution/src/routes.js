(function () {
'use strict';

angular.module('MenuApp')
.config(RoutesConfig);

RoutesConfig.$inject = ['$stateProvider','$urlRouterProvider'];
function RoutesConfig($stateProvider,$urlRouterProvider) {
    //Redirect if nother url macthes 
    $urlRouterProvider.otherwise('/');

    //Set UI states
    $stateProvider

    //Home
    .state('home',{
        url: '/',
        templateUrl: 'src/templates/home.template.html'
    })
    
    //Categories state
    .state('categories',{
        url: '/categories',
        templateUrl: 'src/templates/categories-view.template.html',
        controller: 'CategoriesController as categoriesList',
        resolve: {
            allCategories: ['MenuDataService', function (MenuDataService) {
                return MenuDataService.getAllCategories();
            }]
        } 
    })

    //Items state
    .state('items',{
        url: '/items/{categoryShortName}',
        templateUrl: 'src/templates/items-view.template.html',
        controller: 'ItemsController as itemsList',
        resolve: {
            itemsForCategory: ['MenuDataService','$stateParams', function (MenuDataService,$stateParams) {
                return MenuDataService.getItemsForCategory($stateParams.categoryShortName);
            }]
        }
    });

} //END RoutesConfig
})();