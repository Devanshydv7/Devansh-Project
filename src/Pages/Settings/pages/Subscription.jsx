import Sidebar from "../Sidebar";

function Subscription() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      
     
      <h1 className="text-2xl font-semibold mb-8">Setting</h1>

      <div className="flex gap-8 items-start">
        
    
        <aside className="w-64 shrink-0">
          <Sidebar />
        </aside>

       
        <div className="w-px bg-gray-200 self-stretch" />

       
        <div className="flex-1 max-w-5xl">
          
          <h2 className="text-xl font-semibold mb-6">
            Subscription
          </h2>

         
          <div className="mb-8">
            <label className="block text-sm font-medium mb-2">
              Plan
            </label>

            <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 h-[44px]">
              <span className="text-sm">Free</span>
              <button className="text-sm font-medium text-blue-600">
                Upgrade Plan
              </button>
            </div>
          </div>

         
          <div>
            <h3 className="font-semibold mb-3">
              Billing Information
            </h3>

            
            <div className="grid grid-cols-5 text-sm bg-[#F7FAFD] px-4 py-3 rounded-md">
              <span>Start Date</span>
              <span>End Date</span>
              <span>Plan Type</span>
              <span>Download Invoice</span>
              <span>Amount</span>
            </div>

            
            <div className="grid grid-cols-5 text-sm px-4 py-4">
              <span>Nov 13, 2025</span>
              <span>Nov 20, 2025</span>
              <span>Gold</span>
              <button className="text-blue-600 font-medium text-left">
                Download
              </button>
              <span>Rs 2100</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Subscription;
