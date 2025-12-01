import logo from "../assets/icons/healthLogoIcon.svg";
import cartIcon from "../assets/icons/cart.svg";

export default function Navbar() {
  return (
    <nav className="w-full bg-white h-[84px] flex items-center relative shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
      <div className="w-full flex items-center h-full">

  
        <div className="flex items-center gap-2 pl-[48px]">
          <img
            src={logo}
            alt="Logo"
            className="w-[100px] h-[78px] object-contain"
          />
        </div>

    
        <div className="flex-1 max-w-[490px]"></div>

      
        <div className="flex items-center gap-[48px] pr-[48px]">
          <ul className="flex gap-[40px] items-center">
            {["Home", "Shop", "About Us", "FAQ", "Blog", "Contact Us"].map(
              (item) => (
                <li
                  key={item}
                  className="text-[19.19px] leading-[24px] tracking-[0.6px] text-black cursor-pointer font-normal"
                >
                  {item}
                </li>
              )
            )}
          </ul>

        
          <img
            src={cartIcon}
            alt="Cart"
            className="w-[20.39px] h-[21.59px] object-contain"
          />
        </div>
      </div>
    </nav>
  );
}
