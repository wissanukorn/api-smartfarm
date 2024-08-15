import type { NextApiRequest, NextApiResponse } from 'next'
const runMiddleware=(req:NextApiRequest, res:NextApiResponse, fn:(req:NextApiRequest, res:NextApiResponse, next: (err?: any) => any,)=>any)=> {
    return new Promise((resolve, reject) => {
      fn(req, res, (result) => {
        if (result instanceof Error) {
          return reject(result)
        }
  
        return resolve(result)
      })
    })
  }
  export default runMiddleware