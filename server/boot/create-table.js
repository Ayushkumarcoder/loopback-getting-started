module.exports = function(app) {
  var ds = app.dataSources.mydb;

  ds.autoupdate(['Account', 'CoffeeShop'], function(err) {
    if (err) throw err;
    console.log('Tables created or updated!');
  });
};