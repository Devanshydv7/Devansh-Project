import Sidebar from "../Sidebar";

function Notifications() {
  return (

    
   <section className="max-w-7xl mx-auto px-6 py-8">
     
      <h1 className="text-2xl font-semibold mb-6">Setting</h1>

      <div className="flex gap-8">
       
        <aside className="w-64 shrink-0">
          <Sidebar />
        </aside>

      
      <div className="max-w-3xl flex justify-between items-center">
        <span className="text-sm font-medium">
          New Password
        </span>

        
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
        </label>
      </div>
    </div>
    </section>
  );
}

export default Notifications;
