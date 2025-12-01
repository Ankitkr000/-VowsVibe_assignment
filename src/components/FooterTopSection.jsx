import logo from "../assets/footer/healthlogo.png";           

export default function FooterTopSection() {
  return (
  <div className="w-full bg-[#FAFAFA] py-[40px]"> 

  <div className="max-w-[1300px] mx-auto flex gap-[20px]">

   
    <div className="flex-shrink-0 w-[400px]">
      <img 
        src={logo} 
        alt="Health Desk Logo"
        className="w-[120px] mb-[20px] ml-[50px]"
      />

      <p className="text-[#5C5C5C] text-[17px] leading-[150%] mb-[2px]">
        Address: 7823 Red Oak Trail, Austin,<br/>
        TX, 78745, United States
      </p>

      <p className="text-[#5C5C5C] text-[17px] leading-[150%] mb-[2px]">
        Phone: (512) 555-2376
      </p>

      <p className="text-[#5C5C5C] text-[17px] leading-[150%]">
        Email: Ereforce@outlook.com
      </p>
    </div>


<div className="w-[1px] bg-black ml-[-80px]"></div>




    <div className="flex-1 ml-[30px]">
      <h3 className="text-[19.19px] text-[#1A69BE] font-semibold leading-[24px] mb-[20px]">
        Our Products
      </h3>

      <div className="grid grid-cols-5 gap-[10px]">
        
     
        <div className="space-y-[8px]">
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Vita Renew</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Testobites</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Audizen</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Nerve Flow</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Uro flow</p>
        </div>

       
        <div className="space-y-[8px]">
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Vita Renew</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Testobites</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Audizen</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Nerve Flow</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Memof</p>
        </div>

    
        <div className="space-y-[8px]">
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Vita Renew</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Testobites</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Audizen</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Nerve Flow</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Derma care</p>
        </div>

     
        <div className="space-y-[8px]">
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Vita Renew</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Testobites</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Audizen</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Nerve Flow</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">TestoZen</p>
        </div>

        
        <div className="space-y-[8px]">
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Vita Renew</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Testobites</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Audizen</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">Nerve Flow</p>
          <p className="text-[16.79px] text-[#5C5C5C] leading-[24px]">True Fem</p>
        </div>

      </div>
    </div>

  </div>
</div>

  );
}
