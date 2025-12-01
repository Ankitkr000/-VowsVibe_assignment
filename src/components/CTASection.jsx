export default function CTASection() {
  return (
    <section
  className="
    w-full 
    h-[121px]
    bg-[#1A69BE]
    flex 
    items-center 
    justify-between
    px-[60px]
  "
>

  <div className="flex flex-col text-white w-[561.59px]">
    <h3 
      className="
        text-[31.79px]
        leading-[40px]
        font-semibold
        tracking-[0.6px]
         ml-[50px]
      "
    >
      Let's Grow Together
    </h3>

    <p 
      className="
        text-[19.59px]
        leading-[26px]
        tracking-[0.6px]
        mt-[4px]
        whitespace-nowrap
        ml-[50px]
      "
    >
      We'll keep it simple. Only the news and updates you need.
    </p>
  </div>


  <div className="flex items-center gap-0">


    <input
      type="email"
      placeholder="Please Enter Your Email"
      className="
        w-[438.75px]
        h-[54px]
        bg-transparent
        border 
        border-white
        text-white
        placeholder-white/90
        pl-[20px]
        text-[16.59px]
        leading-[19px]
        tracking-[0.6px]
        outline-none
      "
    />


    <button
      className="
        w-[146.25px]
        h-[54px]
        bg-white
        text-black
        text-[21.59px]
        leading-[30px]
        font-semibold
        tracking-[0px]
      "
    >
      Submit
    </button>

  </div>
</section>

  );
}
