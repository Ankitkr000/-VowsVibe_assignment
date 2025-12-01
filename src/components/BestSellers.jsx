import dent from "../assets/products/dent.png";
import fem from "../assets/products/fem.png";
import vita from "../assets/products/vita.png";
import prostata from "../assets/products/prostata.png";
import nerve from "../assets/products/nerve.png";
import starIcon from "../assets/icons/star.svg";

export default function BestSellers() {
  const products = [
    { name: "Dent Pure", img: dent },
    { name: "True Fem", img: fem },
    { name: "Vita Renew", img: vita },
    { name: "ProstaZen", img: prostata },
    { name: "Nerve Freedom", img: nerve }
  ];

  return (
    <section className="w-full mt-[100px] flex flex-col">
      
     
      <h2 className="text-[43.19px] font-bold font-inter leading-[54px] tracking-[0.6px] text-left pl-[70px]">
        Our Best Sellers
      </h2>

    
      <p className="mt-[20px] text-[22.18px] leading-[28.8px] text-left max-w-[1100px] text-black font-inter whitespace-nowrap pl-[70px]">
        Formulated with science-backed all-natural ingredients, our unique supplements support 
        holistic health, healing & wellness.
      </p>

     
      <div className="flex items-center mt-[40px] pl-[70px]">
        
        <span className="text-[21.59px] font-bold tracking-[0.6px]">
          Results-Driven
        </span>

        <div className="w-[1px] h-[40px] bg-black/70 ml-[30px] mr-[6px]"></div>

        <span className="text-[21.59px] font-bold tracking-[0.6px]">
          All-Natural
        </span>

        <div className="w-[1px] h-[40px] bg-black/70 ml-[30px] mr-[6px]"></div>

        <span className="text-[21.59px] font-bold tracking-[0.6px]">
          Non-GMO
        </span>

        <div className="w-[1px] h-[40px] bg-black/70 ml-[30px] mr-[6px]"></div>

        <span className="text-[21.59px] font-bold tracking-[0.6px]">
          Cruelty-Free
        </span>

      </div>

      
      <div className="mt-[60px] grid grid-cols-5 gap-[28.16px] justify-center mx-auto">
        {products.map((item) => (
          <div key={item.name} className="flex flex-col items-center">

           
            <div className="bg-[#F4F6FA] rounded-[20px] w-[234.67px] h-[310.71px] flex justify-center items-center">
                    <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-[240px] h-[300px] object-contain"
                />
            </div>

       
            <h3 className="mt-[20px] text-[22.79px] font-bold leading-[31.2px]">
              {item.name}
            </h3>

       
            <div className="flex gap-[3.92px] mt-[8px]">
              {[1,2,3,4,5].map((_, index) => (
                <img 
                  key={index}
                  src={starIcon}
                  alt="star"
                  className="w-[23.54px] h-[23.54px]"
                />
              ))}
            </div>

        
                <button
                className="
                    mt-[20px]
                    w-[161px] 
                    h-[53px]
                    border 
                    border-[#1A69BE]
                    text-[#1A69BE]
                    text-[21.59px]
                    leading-[50.4px]
                    transition-all 
              
                    hover:bg-[#3A8EF6]
                    hover:text-white
                "
                >
                Shop Now
                </button>


          </div>
        ))}
      </div>
    </section>
  );
}
