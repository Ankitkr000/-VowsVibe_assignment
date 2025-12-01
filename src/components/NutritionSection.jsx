import skincareIcon from "../assets/icons/skincare.svg";
import menIcon from "../assets/icons/men.svg";
import womenIcon from "../assets/icons/women.svg";
import dentalIcon from "../assets/icons/dental.svg";
import brainIcon from "../assets/icons/brain.svg";
import weightIcon from "../assets/icons/weight.svg";
import nerveIcon from "../assets/icons/nerve.svg";

export default function NutritionSection() {
  const categories = [
    {
      title: "Skin Care",
      desc: "Explore premium skincare products that nourish, protect, and enhance your natural glow",
      icon: skincareIcon,
    },
    {
      title: "Men’s Health",
      desc: "Discover men’s health products designed to boost energy, strength, and overall well-being.",
      icon: menIcon,
    },
    {
      title: "Women’s Health",
      desc: "Explore women's health products that support hormonal balance, vitality, and overall wellness",
      icon: womenIcon,
    },
    {
      title: "Dental",
      desc: "Shop dental care products that keep your smile bright, healthy, and confident",
      icon: dentalIcon,
    },
    {
      title: "Mental Clarity",
      desc: "Discover cognitive support products that help improve focus and memory",
      icon: brainIcon,
    },
    {
      title: "Weight Loss",
      desc: "Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you",
      icon: weightIcon,
    },
    {
      title: "Nerve Pain",
      desc: "Find relief with nerve pain products formulated to soothe discomfort and support healthy nerve function",
      icon: nerveIcon,
    },
  ];

  return (
    <section className="w-full flex flex-col items-center mt-[100px]">
      
  
        <h2 className="text-[43.19px] font-inter font-bold text-black text-center leading-[54px] tracking-[0.6px]">
        Nutrition Solutions <br /> for Your Complete Well-Being
        </h2>


    
      <div className="w-full max-w-[1600px] overflow-hidden mt-[140px] scrollbar-hide">
        
        <div className="scroll-container gap-[30px]">

          {[...categories, ...categories].map((item, index) => (
            <div
              key={index}
              className="w-[300px] h-[330px] bg-[#EAF7F6] rounded-[24px] p-[24px] shadow-sm shrink-0 mr-[30px]"
            >
            
              <img src={item.icon} className="w-[60px] h-[60px] mb-[20px]" />

             
              <h3 className="text-[22px] font-semibold text-black">{item.title}</h3>

             
              <p className="mt-[12px] text-[15px] text-gray-600 leading-[22px]">
                {item.desc}
              </p>

           
              <button
                className="
                mt-[22px] w-full h-[55px] rounded-[30px]
                bg-gradient-to-r from-[#4796FF] to-[#3A5DFF]
                text-white font-inter text-[16px] font-semibold
              "
              >
                Buy now
              </button>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
