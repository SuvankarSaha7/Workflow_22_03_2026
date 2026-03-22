import React from 'react'
import { CgProfile } from "react-icons/cg";


const Login = () => {
  return (
    <div className="mr-4 flex items-center gap-3 ">
      <CgProfile size={40} />
      <div>

      <div className="font-semibold text-sm text-gray-700">
        Suvankar Saha
      </div>
      <span className='text-gray-600 text-sm'>admin</span>
      </div>
        
    </div>
  )
}

export default Login
