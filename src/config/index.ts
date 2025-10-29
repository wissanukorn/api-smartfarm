import production from "./env/production"
import development from "./env/development"
import test from "./env/test"
import local from "./env/local"

const config  = test//production//test
//false//process.env.NODE_ENV==="production"
              //`? production : development

export default config