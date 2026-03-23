module.exports = function(app) {
  var ds = app.dataSources.mydb;

  ds.autoupdate('Account', function(err) {
    if (err) throw err;
    console.log('Table created or updated!');
  });
};