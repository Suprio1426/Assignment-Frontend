import React from 'react';

export const Hero = () => {
  return (
    <div className="relative top-[-70px] #F8F8F8 left-[155px] w-[1165px] text-gray-800 font-sans flex items-center justify-center mt-16">
      
     
        {/* Main content container */}
        <div className="container mx-auto px-4 py-16 md:py-20 z-10 relative flex flex-col items-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            
            {/* Left side: Text and buttons */}
            <div className="md:w-1/2 text-center md:text-left ">
              <h1 className=" md:text-5xl lg:text-5xl font-semibold leading-tight text-gray-800 mb-6">
                Make your business powerful with Shade
              </h1>
             <p className="font-roboto font-normal text-[19px] leading-[32px] tracking-[-0.02em]  mr-35 mb-5 text-gray-600 text-center">
               With lots of unique blocks, you can easily build a<br/>
                page without coding. Build your next consultancy<br/>
                <span className='mr-40'>website within few minutes.</span>
</p>

              
              {/* Button */}
              {/* Button container */}
<div className="flex flex-col lg:flex-col sm:flex-row items-center md:justify-start mr-30 gap-8">
  
  {/* Button first */}
  <button
    className="px-6 py-3 rounded-lg text-white font-normal transition-transform transform hover:scale-105 bg-blue-700 mr-60"
  >
    Get A Free Quote
  </button>

  {/* Text below button */}
  <div className="font-roboto text-[12px] text-black leading-[100%] tracking-[0.5px] uppercase mr-30 pr-15
">
    WATCH HOW WE CAN HELP
  </div>

</div>
            </div>

           
            
            {/* Right side: Image and shapes */}
            <div className="md:w-1/2 relative flex justify-center md:justify-end">
              {/* Placeholder for the image of the woman */}
              <div className="relative z-10">
                <img
                className="w-full max-w-3xl border-none"
                  src="./Screenshot_2025-09-20_155601-removebg-preview.png"
                />
              </div>
            </div>
            
          </div>
        </div>
      



    </div>



  );
}
