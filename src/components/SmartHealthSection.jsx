import naturalImg from "../assets/smarthealth/natural.png";
import researchImg from "../assets/smarthealth/research.png";
import ecoImg from "../assets/smarthealth/eco.png";


export default function SmartHealthSection() {
  return (
    <section className="w-full flex flex-col items-center mt-[120px] mb-[120px]">

    
      <h2
        className="
          text-[43.19px]
          leading-[54px]
          tracking-[0.6px]
          font-bold
          text-center
        "
      >
        Health Care Desk <br /> The Future Of Smart Health
      </h2>

     
      <p
        className="
          mt-[25px]
          text-[21.59px]
          leading-[31.2px]
          tracking-[0.6px]
          text-left
          max-w-[1100px]
          text-black
          font-light
    
        "
      >
        At Health Care Desk, we are committed to producing supplements that harness the
        power of all-natural superfoods. Our products help support the body's natural
        processes, improving our customers' quality of life.
      </p>

     
      <div className="mt-[90px] flex items-start justify-center gap-[60px] max-w-[1300px]">

      
        <img
          src={naturalImg}
          alt="Natural Components"
          className="w-[465px] h-[414px] object-cover rounded-[0px]"
        />

       
        <div className="w-[520px]">
          <h3 className="text-[33.59px] leading-[45.6px] font-bold">
            100% Natural Components
          </h3>

          <h4 className="text-[21.59px] leading-[31.2px] tracking-[0.6px] mt-[2px] font-medium">
            Nature-Powered Wellness You Can Trust
          </h4>

         <p className="mt-[40px] text-[21.59px] leading-[31.2px] tracking-[0.6px] text-black font-light w-150">

            We harness the goodness of nature to create supplements enriched with
            premium, research-backed superfood extracts. Each formula is carefully crafted
            to promote overall vitality and deliver proven health benefits. At Health Desk
            Care, we uphold the highest standards of quality, safety, and regulatory
            compliance, ensuring every product you choose is both effective and trustworthy.
          </p>

          
            <button
            className="
                mt-[30px]
                w-[239.93px]
                h-[52.78px]
                border border-[#1A69BE]
                text-[#1A69BE]
                text-[21.59px]
                leading-[50.4px]
                tracking-[0px]
                font-normal
                transition-all 
                hover:bg-[#3A8EF6]
                hover:text-white
            "
            >
            Learn More
            </button>
        </div>
      </div>











      <div className="mt-[120px] flex items-start justify-center gap-[60px] max-w-[1300px]">

       
        <div className="w-[520px] mt-[40px]">
          <h3 className="text-[33.59px] leading-[45.6px] font-bold">
            Research-Backed Formulations
          </h3>

         <h4 className="text-[21.59px] leading-[31.2px] tracking-[0.6px] mt-[2px] font-medium">
            Formulated with Clinically Tested Ingredients
          </h4>

         <p className="mt-[40px] text-[21.59px] leading-[31.2px] tracking-[0.6px] text-black font-light w-150">
            We combine the expertise of our physicians with the latest health data and
            medical research, ensuring every supplement is thoughtfully formulated for
            maximum benefit.
          </p>

        
            <button
            className="
                mt-[30px]
                w-[239.93px]
                h-[52.78px]
                border border-[#1A69BE]
                text-[#1A69BE]
                text-[21.59px]
                leading-[50.4px]
                tracking-[0px]
                font-normal
                transition-all 
                hover:bg-[#3A8EF6]
                hover:text-white
            "
            >
            Learn More
            </button>
        </div>

       
        <img
          src={researchImg}
          alt="Clinically Tested"
          className="ml-[120px] w-[465px] h-[414px] object-cover rounded-[0px]"
        />
      </div>

     











      <div className="mt-[120px] flex items-start justify-center gap-[60px] max-w-[1300px]">

      
        <img
          src={ecoImg}
          alt="Eco-conscious"
          className="mr-[120px] w-[465px] h-[414px] object-cover rounded-[0px]"
        />

        
        <div className="w-[520px] ml-[-40px]">
          <h3 className="text-[33.59px] leading-[45.6px] font-bold">
            Eco-Conscious Manufacturing
          </h3>

         <h4 className="text-[21.59px] leading-[31.2px] tracking-[0.6px] mt-[2px] font-medium">
            Sustainable from Source to Shelf
          </h4>

         <p className="mt-[40px] text-[21.59px] leading-[31.2px] tracking-[0.6px] text-black font-light w-150">
            Our supplements are crafted in certified facilities that meet and exceed
            industry standards — ensuring exceptional quality while minimizing environmental
            impact. Through eco-friendly processes and a commitment to reducing our carbon
            footprint, we create wellness solutions that are as good for the planet as they
            are for you.
          </p>

         
            <button
            className="
                mt-[30px]
                w-[239.93px]
                h-[52.78px]
                border border-[#1A69BE]
                text-[#1A69BE]
                text-[21.59px]
                leading-[50.4px]
                tracking-[0px]
                font-normal
                transition-all 
                hover:bg-[#3A8EF6]
                hover:text-white
            "
            >
            Learn More
            </button>

        </div>
      </div>

    </section>
  );
}
