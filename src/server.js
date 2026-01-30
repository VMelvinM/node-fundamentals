const http=require('node:http');
const users=require('./mocks/users');

http.createServer(function(request, response){
    if(request.url==='/users'){
        response.end(JSON.stringify(users));

    }

   }).listen(3000);


// http.createServer(function(request, response){
//    if(request.url==='/user'){
//     response.end('User!');
//    }else {
//     response.end('Hello!')
//    }

// }).listen(3000);

