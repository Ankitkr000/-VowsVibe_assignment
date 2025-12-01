import doctor from "../assets/doctor.png";

export default function Hero() {
  return (
    <section className="w-full flex justify-center mt-[20px] ml-[10px]">
  
      <div className="w-[1311px] bg-[#F5F5F7] h-[603px] flex justify-between items-center pl-[100px] pr-0 relative overflow-hidden">

     
        <div className="w-[638.2px] z-10">
          <h1 className="font-inter font-bold text-[50.38px] leading-[58px] text-black mb-[28px]">
            Health Desk Clinic: <br />
            All Natural Supplements
          </h1>

          <p className="w-[566.41px] text-[17.51px] leading-[26px] text-black mb-[52px]">
            Health Care Desk is the premier choice for those seeking wellness through wholesome,
            superfood-enriched formulas that actually work. Our all-natural, organic health
            supplements are designed to give your body what it needs to thrive and optimize your
            health each day!
          </p>

            <button
            className="
                mt-[38px] w-[239.93px] h-[80.12px] rounded-[47.99px]
                bg-[#1A69BE] text-white font-inter text-[21.59px] tracking-[0.6px] leading-[62.4px] font-semibold
                flex items-center justify-center 
                border-2 border-[#1A69BE]
                transition-all ease-in-out
                hover:bg-white hover:text-[#1A69BE]
            "
            >
            Shop Now
            </button>


        </div>

  
        <div className="absolute right-[-50px] bottom-[30px] h-[583px] flex items-end">
          <img
            src={doctor}
            alt="Doctor"
            className="h-full w-auto object-contain"
          />
        </div>

      </div>
    </section>
  );
}
