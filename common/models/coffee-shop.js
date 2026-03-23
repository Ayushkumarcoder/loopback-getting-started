'use strict';

module.exports = function(Coffeeshop) {
    Coffeeshop.status = function(callback){
        var currentDate = new Date();
        var currentHour = currentDate.getHours();

        console.log(`current hour is ${currentHour}`);

        let response;

        if(currentHour >= 6 && currentHour <= 20){
            response = 'We are open for buisness.';
        }else{
            response = 'we are currently closed, come back later.';
        }

        callback(null, response);
    };

    Coffeeshop.getName = function(id, callback){
        Coffeeshop.findById(id, function(err, instance){
            if (err) return callback(err);
            if (!instance) return callback(null, 'Shop not found');
            var response = "Name of the shop is " +  instance.name;
            callback(null, response);
            console.log(response);
        })
    }

    Coffeeshop.remoteMethod(

        'getName', {
            http: {
                path: '/getname',
                verb: 'get'
            },
            accepts: {
                arg : 'id',
                type: 'number',
                required: true,
                http: {
                    source: 'query'
                }
            },

            returns : {arg: 'name', type : 'string'}


        },
    )

    Coffeeshop.remoteMethod(

        'status', {
            http: {
                path : '/status',
                verb: 'get'

            },

            returns : {
                arg : 'status',
                type : 'string'
            }
        }
    );
};
