import {useNavigate} from 'react-router-dom';
import MobileCounter from '../components/MobileCounter';
import "../styles/landing.css";
import {motion } from "framer-motion";

const Landing = () => {
    const navigate = useNavigate();
    const onPrimary = () => {
        navigate('/signup')
    }
    const onSecondary = () => {
        navigate('/login')
    }
    return(
        <MobileCounter>
        
        <motion.div className="landing-page"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>

    <div className="bottom-content">
        <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
          </p>
          <button className='primary-btn' onClick = {onPrimary}>
            Create Account
          </button>
            <button className='secondary-btn' onClick = {onSecondary}>
            Already Registered? Login
          </button>
        



        </div>
        </motion.div>
        </MobileCounter>
    )

}
export default Landing;