import { NavLink } from "react-router-dom";
import { navigation } from "../navigation";
import { cn } from "../../../utils/cn";
type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};
const Sidebar = ({isOpen,onClose}:SidebarProps) => {
  return (
    <aside  className={cn(
    "fixed inset-y-0 left-0 z-50 w-[280px] border-r bg-white transition-transform duration-300",
    "lg:static lg:translate-x-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
  )}
    // translate-x-0 - no movement  -translate-x-full it move the sidebar left by 100% of its own width, it is still in the DOM but it completely outside the screen
    // hidden - why not use hidden - if you hidden browser changes dispaly:none the sidebar disapper instantly ther is nothing animated
    // transition-translate  this class tell the browser if the transform property change like translte, animate it
    // duration-300  completed the animation in 300 milisecond 
    >

    <div className="border-b p-6">
      <h2 className ="text-xl font-bold">React Admin</h2>

    </div>
      <div
      onClick={onClose}
      className="fixed inset-0 bg-black/40 lg:hidden"
      >
      </div>

      <nav className="space-y-2 p-4">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            // className={({ isActive }) =>
            //   `block rounded-md px-4 py-2 ${
            //     isActive
            //       ? "bg-blue-500 text-white"
            //       : "hover:bg-gray-100"
            //   }`
            // }

            // use cn with className
            className={({isActive})=>cn("block rounded-md px-4 py-2 transition-colors",
              isActive ? "bg-blue-500 text-white":"hover:bg-gray-100",
              // disabled && "opacity-50 cursor-not-allowed",
              // loading && "animate-pulse"
            )}
          >
            {item.label}
          </NavLink>

          // why using Navlink here
          // bcz Link only navigate 
          // but navlink does two things navigate and tell you if its the current route that why it provide { isACtive,isPending}
       
          // "NavLink automatically provides route state to the className callback. React Router compares the current URL with the link's to prop and passes an object containing properties like isActive. We use that to apply different styles to the active navigation item."
       
       ))}
      </nav>
    </aside>
  );
};

export default Sidebar;