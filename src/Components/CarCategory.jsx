import { NavLink } from "react-router-dom";

const navItems =[
    {title : "New car",  path: "/new-cars", img :  "/Frame 1686561148.png" },   //React creates one card for each object
    {title : "Used Car", path: "/sell-car", img : "/Frame 1686561149.png"},
    {title : "Sell car", path: "/used-cars", img : "/Frame 1686561151.png"}
];

function CarCategory() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-9 mt-10">
      {navItems.map((item, i) => (
        <NavLink
          key={i}
          to={item.path}
          className="block bg-white shadow rounded-xl p-6 text-center hover:shadow-lg transition"
        >
          <img src={item.img} className="mx-auto mb-4" alt={item.title} />
          <h3 className="font-semibold">{item.title}</h3>
        </NavLink>
      ))}
    </div>
  );
}

export default CarCategory




//{data.map((item,i)=>(  loop through data
//src={item.img} → image from data
//item.title → title from data

//data.map((item, i) => (

//   <div key={i}>
// i = index number (0, 1, 2…)

// Each card gets a unique numb