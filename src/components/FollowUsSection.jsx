import healthDeskLogo from "../assets/icons/newHealthLogo.svg";
import fbIcon from "../assets/follow/fb.svg";
import twIcon from "../assets/follow/twitter.svg";
import tgIcon from "../assets/follow/telegram.svg";
import lnIcon from "../assets/follow/linkedin.svg";

export default function FollowUsSection() {
  return (
    <section className="w-full flex flex-col items-center mt-[80px] mb-[120px]">

  
      <img
        src={healthDeskLogo}
        alt="Health Desk"
        className="w-[240px] object-contain"
      />


            <button
            className="
                mt-[10px]
                w-[203.94px]
                h-[43.19px]
                bg-white
                border
                border-[#1A69BE]
                text-[#1A69BE]
                text-[21.59px]
                leading-[40.8px]
                font-normal
            "
            >
            Follow Us
            </button>

    
      <div className="flex items-center gap-[16px] mt-[30px]">

        <img src={fbIcon} className="w-[40px] h-[40px]" alt="Facebook" />
        <img src={twIcon} className="w-[40px] h-[40px]" alt="Twitter" />
        <img src={tgIcon} className="w-[40px] h-[40px]" alt="Telegram" />
        <img src={lnIcon} className="w-[40px] h-[40px]" alt="LinkedIn" />

      </div>
    </section>
  );
}
