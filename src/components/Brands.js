import "./Brands.css"
const Brands=()=>{
    const brands=[5,6,7,8,9,10]; 
    return(
        <section className="brands-section">
            <div className="brands-box">
                {brands.map((num)=>(
                    <div className="brand-item" key={num}>
                        <img src={`/images/${num}.jpg`} alt={`Brand ${num}`}/>
                        </div>
                ))}
            </div>
        </section>
    )
}
export default Brands; 