import production from "./env/production"
import development from "./env/development"
import local from "./env/local"

const config  = development
//false//process.env.NODE_ENV==="production"
              //`? production : development

export default config