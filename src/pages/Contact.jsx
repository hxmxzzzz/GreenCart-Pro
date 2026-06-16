import {motion} from "framer-motion";

import {
FaEnvelope,
FaPhone,
FaMapMarkerAlt,
FaInstagram,
FaFacebook,
FaTwitter
} from "react-icons/fa";



function Contact(){


return (

<div className="contact-page">



<motion.div

className="contact-header"

initial={{opacity:0,y:40}}

animate={{opacity:1,y:0}}

>


<h1>
Contact GreenCart
</h1>


<p>

Have questions? Our team is ready to help you.

</p>


</motion.div>





<div className="contact-container">





{/* Contact Info */}



<div className="contact-info">



<motion.div

className="contact-card"

whileHover={{scale:1.05}}

>

<FaEnvelope/>

<h3>
Email
</h3>


<p>

hamzafzal2000@gmail.com

</p>


</motion.div>






<motion.div

className="contact-card"

whileHover={{scale:1.05}}

>

<FaPhone/>

<h3>
Phone
</h3>


<p>

03144899887

</p>


</motion.div>






<motion.div

className="contact-card"

whileHover={{scale:1.05}}

>


<FaMapMarkerAlt/>

<h3>
Location
</h3>


<p>

Pakistan

</p>


</motion.div>





<div className="contact-social">


<h3>
Follow Us
</h3>


<div>


<FaInstagram/>

<FaFacebook/>

<FaTwitter/>


</div>


</div>



</div>







{/* Form */}





<motion.div

className="contact-form"

whileHover={{scale:1.02}}

>


<h2>

Send Message

</h2>



<input

placeholder="Your Name"

/>



<input

placeholder="Email"

/>



<input

placeholder="Subject"

/>



<textarea

placeholder="Write your message"

/>



<button>

Send Message

</button>



</motion.div>





</div>







{/* Map */}



<div className="map-box">


<h2>
Find Us
</h2>


<div className="fake-map">


GreenCart Marketplace


</div>



</div>





</div>


)


}


export default Contact;