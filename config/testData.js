const testData = {
    login: {
        validUser: {
            email: "hamza.sqa@icustoms.ai",
            password: "Pass123@"
        },
        invalidUser: {
            email: "hassan.hayat@icustoms.ai",
            password: "123"
        }
    },
    urls: {
        baseUrl: 'https://app-qa.customsapp.dev',
        dashboard: 'https://app-qa.customsapp.dev/dashboard',
        cdsdashboard: 'https://app-qa.customsapp.dev/import?tab=CCRCDS',
        cdsImportDeclaration: 'https://app-qa.customsapp.dev/cds/import'

    },
    pageTitle: 'ICustoms'
};

module.exports = testData;
