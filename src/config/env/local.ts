export default {
    mongoConfig: {
        database: "uatticketdb",
        server: '167.172.92.164',//"mongodb",// '167.172.92.164',
        Uri: "",
        options: {
            user: '',
            pass: '',
            token:"U2FsdGVkX1+Me81fde5UcEpX6PHbyzEX6AQJW7NGk8Ki0YfZ2d6aUxs+GN60RWQMtZhoSfbKnmHpdEHOHdQ2uw==",   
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