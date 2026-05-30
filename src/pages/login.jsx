import {useNavigate} from 'react-router-dom'
import MobileCounter from '../components/MobileCounter'
import FormInput from '../components/formdata'
import '../styles/login.css'
import { motion } from "framer-motion"

const Login = () => {
    const navigate = useNavigate();
    const handleLogin = () => {
        navigate('/profile')
    }
return(
    <MobileCounter>
        <motion.div className='login-page'
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
        
                <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>
        <FormInput
          label='Email Address'
          type='email'
          placeholder='Enter email address'
        />

        <FormInput
          label='Password'
          type='password'
          placeholder='Enter password'
        />

        <button className='login-btn' onClick={handleLogin}>
          Login
        </button>
     </motion.div>
    </MobileCounter>
)
}

export default Login;