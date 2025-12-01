import testoImg from "../assets/testimonials/testo.png";
import vitaImg from "../assets/testimonials/vita.png";
import nerveImg from "../assets/testimonials/nerve.png";
import starsImg from "../assets/testimonials/stars.png";
import backgroundImg from "../assets/testimonials/background.png";

export default function TestimonialsSection() {
  const cards = [
    {
      title: "TestoBites",
      img: testoImg,
      customer: "Ryan R.",
      text: `TestoBites has been a game changer when it comes to my stamina and energy levels. 
      I can truly feel a difference in my sex drive and virility as well. Highly recommended.`
    },
    {
      title: "Vita Renew",
      img: vitaImg,
      customer: "Jamie Fields",
      text: `My pain therapist recommended this product to me and I was surprised by how well it worked. 
      I can see a marked improvement in my Skin Care.`
    },
    {
      title: "Nerve Freedom",
      img: nerveImg,
      customer: "Anonymous",
      text: `I have been an RN for 20 years and love helping people find solutions to their health issues. 
      NF Product is the best natural product for neuropathy pain hands down.`
    }
  ];

  return (
    <section className="w-full flex flex-col items-center mt-[100px]">

      <h2
        className="
          text-[43.19px]
          leading-[54px]
          tracking-[0.6px]
          font-bold
          text-center
          mb-[40px]
        "
      >
        Verified Customer Testimonials
      </h2>

    
      <div className="mt-[60px] flex gap-[40px] justify-center">
        {cards.map((c, index) => (
          <div
            key={index}
            className="
              relative
              w-[443px]
              h-[389px]
              rounded-[12px]
              pt-[60px]
              px-[30px]
              pb-[30px]
              overflow-visible
            "
            style={{
              backgroundImage: `url(${backgroundImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >

           
            <img
              src={c.img}
              alt={c.title}
              className="absolute left-[5px] top-[-55px] w-[107.97px] h-[135.56px] object-contain z-20"
            />

         
            <div className="ml-[140px]">
           
              <h3
                className="
                  mt-[-30px]
                  text-[21.59px]
                  leading-[31.2px]
                  tracking-[0.6px]
                  font-bold
                  mb-[8px]

                  mr-[50px]
                  ml-[-40px]
                "
              >
                {c.title}
              </h3>

           
              <img
                src={starsImg}
                alt="rating"
                className="w-[106.77px] h-[19.19px] mb-[16px] ml-[-40px]"
              />

        
              <p
                className="
                  text-[21.59px]
                  leading-[31.2px]
                  tracking-[0.6px]
                  font-light
                  text-black
                  text-left
                  z-10 relative
                  mb-[16px]
                  ml-[-40px]
                  min-h-[186px]
                "
              >
                {c.text}
              </p>

             
              <p
                className="
                  text-[21.59px]
                  leading-[31.2px]
                  font-normal
                  text-black
                  ml-[-100px]
            
                "
              >
                - {c.customer}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
    