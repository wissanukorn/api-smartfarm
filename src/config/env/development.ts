export default {
    mongoConfig: {
        database: "ticketdb",
        server: '172.18.0.117',
        Uri: "",
        options: {
            user: '',
            pass: '',
            token: 'U2FsdGVkX19MtODAsC1KkierxW+Pb6x358bx/UmXffTlruPYLglAO+a0gI+xexm6iSsZXyR+mbDhT5u5FLymag==',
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
    appName:"DEV API Ticket",
    users:[{
        user:"ticketadmin",
        token:"U2FsdGVkX18pzzvTfBSkooxdv9TP/MRmsnlouMk4o0fXSPNXEoyBV4s2FYbV5HKE7R6Wnb3W3CUWDLeEZZaD4g==",
       
    }]

    
  




}