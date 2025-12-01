export default function HelpSection() {
  return (
    <section
      className="
        w-full 
        bg-[#F2F3F5] 
        pt-[150px]
        pb-[80px]
        flex 
        justify-center
      "
    >
      <div className="w-[1300px] flex justify-between">

      
        <div className="w-[350px]">

       
          <h3
            className="
              text-[28.79px]
              leading-[36px]
              tracking-[0.6px]
              font-medium
              text-black
            "
          >
            Have a Question?
          </h3>

       
          <p
            className="
              mt-[20px]
              text-[21.59px]
              leading-[31.2px]
              tracking-[0.6px]
              font-light
              text-black
            "
          >
            Check out our FAQs where<br />
            we answer the most<br />
            commonly asked questions
          </p>

        
          <button
            className="
              mt-[30px]
              w-[203.94px]
              h-[43.19px]
              border 
              border-[#1A69BE]
              bg-transparent
              text-[#1A69BE]
              text-[19.19px]
              leading-[40.8px]
              font-normal
              tracking-[0px]
            "
          >
            Read FAQs
          </button>

        </div>


        <div className="w-[350px]">

          <h3
            className="
              text-[28.79px]
              leading-[36px]
              tracking-[0.6px]
              font-medium
              text-black
            "
          >
            Connect With Us
          </h3>

          <p
            className="
              mt-[20px]
              text-[21.59px]
              leading-[31.2px]
              tracking-[0.6px]
              font-light
              text-black
            "
          >
            Enjoy free shipping for all<br />
            orders.
          </p>

          <p
            className="
              mt-[25px]
              text-[23.99px]
              leading-[38.4px]
              tracking-[0.6px]
              font-bold
              text-black
            "
          >
            1-800-822-7777
          </p>

        </div>


       
        <div className="w-[350px]">

          <h3
            className="
              text-[28.79px]
              leading-[36px]
              tracking-[0.6px]
              font-medium
              text-black
            "
          >
            We're Social
          </h3>

          <p
            className="
              mt-[20px]
              text-[21.59px]
              leading-[31.2px]
              tracking-[0.6px]
              font-light
              text-black
            "
          >
            Like us, love us, follow us!
          </p>

        </div>

      </div>
    </section>
  );
}
