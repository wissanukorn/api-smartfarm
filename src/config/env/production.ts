export default {
    mongoConfig: {
        database: "ticket",
        server: '172.18.0.103',
        Uri: "",
        options: {
            user: '',
            pass: '',
            token: 'U2FsdGVkX1+DgNt7MCU7M8mg+Ld01frSS6gklkLccZWz9Dn9AvfwpV0XSYvT95UAgOcL0YcubvMgmrYjQyof9g==',
        }
    },

    mailConfig: {
        API: "http://172.18.0.126:3084",
        form: "noReply@epg.co.th",
        applyJobSubject: "Information Apply Jobs",
    },
    authConfig: {
        API: "http://172.18.0.126:3082"
    },
    attachFiles: {
        path: "attachFiles",
        expireDays: 180
    },
    downloadFiles: {
        API: "http://172.18.0.126:3082"
    },
    appId:"api-ticket",
    appName:"Production API Ticket"

}