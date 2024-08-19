export default  {
    
    mongoConfig:{
        database:"ticket",
        server: '172.18.0.103',
        Uri:"",
        options : {
         user: '',
         pass: '',
         token:'U2FsdGVkX1+9cgadRW/h/wFWYCvA+K6uMc+FbOUGWWek80k9ZN7MKwelE8iz0vTn3DQ8uRt3Pv0/tan9VMkTOw==',
          }
       },
       sequelizeConfig:{
        opts: { 
            define: {
           //prevent sequelize from pluralizing table names
           freezeTableName: true
            },
            pool: {
           max: 50,
           min: 0,
           acquire: 30000,
           idle: 10000
            },
            logging: false
        }
    }   ,
    mailConfig:{
        API: "http://172.18.0.155:3084"
        
    } ,
    appId:"api-ticket",
    appName:"LOCAL API Ticket"
}