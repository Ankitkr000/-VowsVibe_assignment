import bgCharity from "../assets/charity/bg.png";
import logo1 from "../assets/charity/logo1.png";
import logo2 from "../assets/charity/logo2.png";
import logo3 from "../assets/charity/logo3.png";
import logo4 from "../assets/charity/logo4.png";
import logo5 from "../assets/charity/logo5.png";

export default function CharitableSection() {
  return (
    <section
      className="
        w-full 
        flex flex-col items-center 
        bg-center bg-cover
        py-[80px]
      "
      style={{
        backgroundImage: `url(${bgCharity})`,
        width: "1440px",
        height: "516px",
        margin: "0 auto",
      }}
    >

      <h2
        className="
          text-[43.19px]
          leading-[54px]
          tracking-[0.6px]
          font-bold
          text-white 
          text-center
        "
      >
        Our Charitable Initiatives
        <br />
        Health Care Desk Gives Back
      </h2>

      <p
        className="
          mt-[20px]
          text-[21.59px]
          leading-[32px]
          tracking-[0.6px]
          text-white
          text-left
          max-w-[1300px]
          whitespace-nowrap 
        "
      >
        At Health Care Desk, a portion of our profits are committed to supporting charities and global health research initiatives.
      </p>

     
      <div
        className="
          flex justify-center items-center
          gap-[60px]
          mt-[60px]
        "
      >
     
        {[logo1, logo2, logo3, logo4, logo5].map((logo, idx) => (
          <img
            key={idx}
            src={logo}
            alt="charity"
            className="w-[215.92px] h-[87.57px] object-contain"
          />
        ))}
      </div>
    </section>
  );
}
