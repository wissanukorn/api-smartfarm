export default {
    mongoConfig: {
        database: "uatticketdb",
        server: "192.168.1.66",//'167.172.92.164',//"mongodb",//
        Uri: "",
        options: {
            user: '',
            pass: '',
            token: 'U2FsdGVkX1/4ez+ssjwziWlnSpCfTXGt0brQW8F6+uF5JKETyVK7KyUTkalegZmXSF64oup2LNBzZN5K59i6tOvLjPceQohO6lSO35Q8YYNzfTSBkZ/5Y495s9FuaQ+y',
        }
    },

    mailConfig: {
        API: "http://mailapi.epg.co.th",
        form: "noReply@epg.co.th",
        
    },

    attachFiles: {
        path: "attachFiles",
        expireDays: 180
    },
    appId:"api-ticket",
    appName:"UAT API Ticket",
    users:[{
        user:"ticketadmin",
        token:"U2FsdGVkX18Rm0/qKTDBZKzQFv2S2f36eMme91hmkw0/IOhkr+S600YiDX5f6UtdfMlTnnToJto+fJjehUVsiQ==",
       
    }]
    
  




}