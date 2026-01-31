import { FaGift, FaHeadset, FaPlane, FaWallet } from "react-icons/fa";
import "./Servicesection.css"

const Servicesection=()=>{
    const services=[
        {
            icon: <FaPlane/>,
            title:"Free Worldwide Shipping", 
            desc:"On order over ₹1000"
        }, 
        {
            icon:<FaWallet/>, 
            title:"Money Back Guarantee", 
            desc:"Cash Delivery", 
        }, 
        {
            icon:<FaGift/>, 
            title:"Special Gift Card", 
            desc:"Offer special bonuses with gift"
        }, 
        {
            icon:<FaHeadset/>,
            title:"Best Online Support", 
            desc:"Call us 24/7 at +91-9876543210"
        }
    ]
    return(
        <section className="service-section"> 
        <div className="service-box">
            {services.map((item,index)=>(
                <div className="service-item" key={index}>
                    <div className="service-icon">{item.icon}</div>
                    <div className="service-content">
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                    </div>
                    </div>

            ))}

        </div>
        </section>
    )
}
export default Servicesection; 