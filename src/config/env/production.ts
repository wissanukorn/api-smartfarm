export default {
    mongoConfig: {
        database: "ticketdb",
        server: "mongodb",//'167.172.92.164',//'188.166.242.102', //
        Uri: "",
        options: {
            user: '',
            pass: '',
            token: 'U2FsdGVkX1+Me81fde5UcEpX6PHbyzEX6AQJW7NGk8Ki0YfZ2d6aUxs+GN60RWQMtZhoSfbKnmHpdEHOHdQ2uw==',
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
    appName:"PROD API Ticket",

    
  




}