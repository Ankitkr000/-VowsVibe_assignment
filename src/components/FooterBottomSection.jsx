import footerCards from "../assets/footer/cards.png";

export default function FooterBottomSection() {
  return (
    <div className="w-full bg-[#E7E6E6] border-t border-[#E0E0E0]">

    
      <div className="max-w-[1300px] mx-auto py-[20px] text-center">
        <p className="text-[#5C5C5C] text-[16px] leading-[24px] mb-[4px]">
          These statements have not been evaluated by the Food and Drug Administration.
        </p>
        <p className="text-[#5C5C5C] text-[16px] leading-[24px]">
          These products are not intended to diagnose, treat, cure or prevent any disease. Individual results may vary.
        </p>
      </div>

   
      <div className="max-w-[1300px] mx-auto flex justify-center pb-[20px]"> 
        <img
          src={footerCards}
          alt="Payment Cards"
          className="w-[255px] h-[36px] object-contain"
        />
      </div>

     
      <div className="border-t border-[#E0E0E0] py-[15px]">
        <div className="max-w-[1300px] mx-auto flex justify-between items-center">
          
        
          <p className="text-[#5C5C5C] text-[16px] leading-[24px]">
            © 2025, Health Desk Clinic. All Rights Reserved.
          </p>

     
          <div className="flex items-center gap-[10px] text-[#5C5C5C] text-[16px] leading-[24px]">
            <a href="#" className="hover:text-[#1A69BE]">Terms And Conditions</a>
            <span>|</span>
            <a href="#" className="hover:text-[#1A69BE]">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-[#1A69BE]">Contact Us</a>
          </div>

        </div>
      </div>

    </div>
  );
}
