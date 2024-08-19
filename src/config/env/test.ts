export default {
    mongoConfig: {
        database: "uatticketdb",
        server: "mongodb",//'167.172.92.164',
        Uri: "",
        options: {
            user: '',
            pass: '',
            token: 'U2FsdGVkX19pQE5xB5XXrxTzdBZPe6IrIxAxAA1j44d/YEmp+FCsmLlwnqo4dh4NmQUTlJcPjGMJfVhqEJfyvA==',
        }
    },

    mailConfig: {
        API: "http://172.18.0.155:3084",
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
        token:"U2FsdGVkX18pzzvTfBSkooxdv9TP/MRmsnlouMk4o0fXSPNXEoyBV4s2FYbV5HKE7R6Wnb3W3CUWDLeEZZaD4g==",
       
    }]
    
  




}