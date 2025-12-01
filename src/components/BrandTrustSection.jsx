import bgImage from "../assets/brand/bg.png";
import icon1 from "../assets/brand/allnatural.svg";
import icon2 from "../assets/brand/cruelty.svg";
import icon3 from "../assets/brand/moneyback.svg";
import icon4 from "../assets/brand/giving.svg";
import icon5 from "../assets/brand/nongmo.svg";

export default function BrandTrustSection() {
  const items = [
    { icon: icon1, label: "All Natural" },
    { icon: icon2, label: "Cruelty-Free" },
     { icon: icon3, label: "Money-back<br/>Guarantee" },
    { icon: icon4, label: "Giving back" },
    { icon: icon5, label: "Non-GMO" }
  ];

  return (
    <section
      className="
        flex flex-col items-center
        bg-cover bg-center
      "
      style={{
        backgroundImage: `url(${bgImage})`,
        width: "1294px",
        height: "414px",
        margin: "100px auto 0 auto", 
        paddingTop: "60px"            
      }}
    >
   
      <h2
        className="
          text-[35.99px]
          leading-[43.2px]
          tracking-[0.6px]
          font-bold
          text-center
          text-black
        "
      >
        A Brand That You Can Trust
      </h2>

   
      <p
        className="
          mt-[14px]
          text-[21.59px]
          leading-[32.4px]
          tracking-[0.6px]
          text-black/90
          text-center
        "
      >
        Our results-driven supplements are made with premium & safe ingredients
      </p>


      <div
        className="
          flex items-center justify-center
          gap-[60px]
          mt-[50px]
        "
      >
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center text-center"
          >
            <img
              src={item.icon}
              alt={item.label}
              className="w-[83.97px] h-[62.28px]"
            />

            <p
              className="
                mt-[10px]
                text-[21.59px]
                leading-[26px]
                text-[#1A69BE]
                font-medium
              "
              dangerouslySetInnerHTML={{ __html: item.label }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
