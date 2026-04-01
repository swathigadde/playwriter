const {test} = require('@playwright/test')
const {faker} = require('@faker-js/faker')
test ("randomTestData", async({ }) =>{ 
   const firstname = faker.person.firstName();
   console.log(firstname) ;
   const lastname = faker.person.lastName();
   console.log(lastname);
  
   });
