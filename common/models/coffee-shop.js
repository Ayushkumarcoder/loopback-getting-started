'use strict';

module.exports = function(Coffeeshop) {
    Coffeeshop.status = function(callback){
        var currentDate = new Date();
        var currentHour = currentDate.getHours();
        let open_hour = 6;
        let closed_hour = 20;

        console.log(`current hour is ${currentHour}`);

        let response;

        if(currentHour >= 6 && currentHour <= 20){
            response = 'We are open for buisness.';
        }else{
            response = 'we are currently closed, come back later.';
        }

        callback(null, response);
    };

    Coffeeshop.remoteMehod(
        'status', {
            http: {
                path : '/status',
                verb: 'get'

            },

            return : {
                arg : 'status',
                type : 'string'
            }
        }
    );
};
