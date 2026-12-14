describe('menucategories', function () {

  var menuService;
  var $httpBackend;
  var ApiPath;

  beforeEach(function () {
    module('common');

    inject(function ($injector) {
      menuService = $injector.get('MenuService');
      $httpBackend = $injector.get('$httpBackend');
      ApiPath = $injector.get('ApiPath');
    });
  });

  //test if the menu item exsits 
  it('should return menu item', function() {

    //existing test item
    var favItem = {
        short_name: "SP2", 
        name: "Teriyaki Chicken", 
        description: "marinated grilled chicken breast with vegetables and lo mein on the side",
        price_large: 18.95
    };

    $httpBackend.whenGET(ApiPath + '/menu_items/SP/menu_items/1.json'
    ).respond(200,favItem);

    menuService.getMenuItem('SP',1).then(function(response) {
      expect(response).toEqual(favItem);
    });

    $httpBackend.flush();
  });

  //test invalid menu item
  it('should return null for invalid menu item', function() {
    $httpBackend.whenGET(ApiPath + '/menu_items/SP/menu_items/999.json'      
    ).respond(200,'null', {
      'Content-Type': 'application/json'
    }); 
    
    menuService.getMenuItem('SP',999).then(function(response) {
      expect(response).toBeNull();
  });
  
  $httpBackend.flush();

});
});