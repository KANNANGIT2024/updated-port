// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import "./Home.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light py-3 px-4 shadow-sm">
//       <div className="container-fluid">
//         {/* First Link */}
//         <a className="nav-link nav-text fw-bold me-5" href="#">
//           What we do
//         </a>

//         {/* Toggle button for mobile */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarContent"
//           aria-controls="navbarContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Navbar links */}
//         <div className="collapse navbar-collapse" id="navbarContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item me-3">
//               <a className="nav-link nav-text" href="#">
//                 Industries
//               </a>
//             </li>
//             <li className="nav-item me-3">
//               <a className="nav-link nav-text" href="#">
//                 Ecosystem
//               </a>
//             </li>
//             <li className="nav-item dropdown me-3">
//               <a
//                 className="nav-link nav-text dropdown-toggle"
//                 href="#"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 Who we are
//               </a>
//               <ul className="dropdown-menu">
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Action
//                   </a>
//                 </li>
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Another action
//                   </a>
//                 </li>
//                 <li>
//                   <hr className="dropdown-divider" />
//                 </li>
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Something else here
//                   </a>
//                 </li>
//               </ul>
//             </li>
//             <li className="nav-item dropdown me-3">
//               <a
//                 className="nav-link nav-text dropdown-toggle"
//                 href="#"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 Resources
//               </a>
//               <ul className="dropdown-menu">
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Action
//                   </a>
//                 </li>
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Another action
//                   </a>
//                 </li>
//                 <li>
//                   <hr className="dropdown-divider" />
//                 </li>
//                 <li>
//                   <a className="dropdown-item" href="#">
//                     Something else here
//                   </a>
//                 </li>
//               </ul>
//             </li>
//             <li className="nav-item me-3">
//               <a className="nav-link nav-text" href="#">
//                 Careers
//               </a>
//             </li>
//           </ul>

//           {/* Search form */}
//           <form className="d-flex">
//             <input
//               className="form-control me-2"
//               type="search"
//               placeholder="Search"
//               aria-label="Search"
//             />
//             <button className="btn btn-search" type="submit">
//               Search
//             </button>
//           </form>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// import {
//   Disclosure,
//   DisclosureButton,
//   DisclosurePanel,
//   Menu,
//   MenuButton,
//   MenuItem,
//   MenuItems,
// } from "@headlessui/react";
// import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
// import Main from './Main'
// import About from './About'
// import Services from './Services'
// import Port from './Port'
// import Touch from './Touch'

// const navigation = [
//   { name: "Home", href: "#", current: false },
//   { name: "About me", href: "#", current: false },
//   { name: "Services", href: "#", current: false },
//   { name: "My Work", href: "#", current: false },
//     { name: "Contact me", href: "#", current: false },
// ];

// function classNames(...classes) {
//   return classes.filter(Boolean).join(" ");
// }

// export default function Home() {
//   return (
// <div className="min-h-screen bg-white">

//       {/* NAVBAR */}
//       <Disclosure as="nav" className="sticky top-0 z-50 bg-white shadow">
//         <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
//           <div className="relative flex h-16 items-center justify-between">
//             {/* Mobile menu */}
//             <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
//               <DisclosureButton className="group rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-black">
//                 <Bars3Icon className="block h-6 w-6 group-data-open:hidden" />
//                 <XMarkIcon className="hidden h-6 w-6 group-data-open:block" />
//               </DisclosureButton>
//             </div>

//             {/* Logo + Menu */}
//             <div className="flex flex-1 items-center justify-center sm:justify-start">
//               <div className="flex shrink-0 items-center">
//                 {/* <img
//                   src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
//                   className="h-8 w-auto"
//                 /> */}
//         <div className="p-10 font-semibold">
//   <h6>kannan</h6>
// </div>

//               </div>

//               {/* Desktop Menu */}
//               <div className="hidden sm:ml-6 sm:block">
//                 <div className="flex space-x-4">
//                   {navigation.map((item) => (
//                     <a
//                       key={item.name}
//                       href={item.href}
//                       className={classNames(
//                         item.current
//                           ? "bg-indigo-600 text-white"
//                           : "text-gray-700 hover:bg-gray-100 hover:text-black",
//                         "rounded-md px-3 py-2 text-sm font-medium transition",
//                       )}
//                     >
//                       {item.name}
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Right icons */}
//             <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:ml-6 sm:pr-0">
//               <div className="hidden sm:flex items-center mr-4">
//                 <input
//                   type="text"
//                   placeholder="Search…"
//                   className="w-48 rounded-md border border-gray-300 px-3 py-1.5 text-sm
//                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>
//               {/* Notification */}
//               <button className="rounded-full p-1 text-gray-600 hover:text-black">
//                 <BellIcon className="h-6 w-6" />
//               </button>

//               {/* Profile */}
//               <Menu as="div" className="relative ml-3">
//                 {/* <MenuButton className="flex rounded-full">
//                   <img
//                     src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
//                     className="h-8 w-8 rounded-full outline outline-gray-200"
//                   />
//                 </MenuButton> */}

//                 <MenuItems className="absolute right-0 mt-2 w-48 rounded-md bg-white py-1 shadow-lg">
//                   <MenuItem>
//                     <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Profile
//                     </a>
//                   </MenuItem>
//                   <MenuItem>
//                     <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Settings
//                     </a>
//                   </MenuItem>
//                   <MenuItem>
//                     <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Sign out
//                     </a>
//                   </MenuItem>
//                 </MenuItems>
//               </Menu>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <DisclosurePanel className="sm:hidden bg-white border-t">
//           <div className="space-y-1 px-2 pt-2 pb-3">
//             {navigation.map((item) => (
//               <DisclosureButton
//                 key={item.name}
//                 as="a"
//                 href={item.href}
//                 className={classNames(
//                   item.current
//                     ? "bg-indigo-600 text-white"
//                     : "text-gray-700 hover:bg-gray-100 hover:text-black",
//                   "block rounded-md px-3 py-2 text-base font-medium",
//                 )}
//               >
//                 {item.name}
//               </DisclosureButton>
//             ))}
//           </div>
//         </DisclosurePanel>
//       </Disclosure>

//       {/* CONTENT */}
//       <div className="p-10 font-semibold">
//         {/* <h6 className="text-sm">kannan</h6> */}
//       </div>
//       <div>
//         <Main/>
//         <About/>
//         <Services/>
//         <Port/>
//         <Touch/>

//       </div>
//     </div>

//   );

// }
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";

import Main from "./Main";
import About from "./About";
import Services from "./Services";
import Port from "./Port";
import Touch from "./Touch";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About me", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "My Work", href: "#work" },
  { name: "Contact me", href: "#contact" },
];

export default function Navbar() {
  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR */}
      <Disclosure as="nav" className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4">
          <div className="relative flex h-16 items-center justify-between">

            {/* Mobile Button */}
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              <DisclosureButton className="group rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-black">
                <Bars3Icon className="block h-6 w-6 group-data-open:hidden" />
                <XMarkIcon className="hidden h-6 w-6 group-data-open:block" />
              </DisclosureButton>
            </div>

            {/* Logo + Menu */}
            <div className="flex flex-1 items-center justify-center sm:justify-start">

              {/* LOGO */}
              <h1 className="text-3xl font-bold font-playfair text-black tracking-wide">
                Kannan<span className="text-purple-600">.</span>
              </h1>

              {/* Desktop Menu */}
              <div className="hidden sm:ml-12 sm:block">
                <div className="flex space-x-10">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="relative px-1 py-2 text-[16px] font-medium font-playfair text-black tracking-wide transition
                      after:absolute after:left-1/2 after:-bottom-1 
                      after:h-[3px] after:w-0 after:-translate-x-1/2 
                      after:bg-gradient-to-r after:from-purple-500 after:to-pink-500
                      after:transition-all after:duration-300 hover:after:w-full"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Icons */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:ml-6 sm:pr-0">

              {/* Search */}
              <div className="hidden sm:flex items-center mr-4">
                <input
                  type="text"
                  placeholder="Search…"
                  className="w-48 rounded-md border border-gray-300 px-3 py-1.5 text-sm 
                  focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Bell */}
              <button className="rounded-full p-1 text-gray-600 hover:text-black">
                <BellIcon className="h-6 w-6" />
              </button>

              {/* Profile */}
              <Menu as="div" className="relative ml-3">
                <MenuItems className="absolute right-0 mt-2 w-44 rounded-md bg-white py-1 shadow-lg border">
                  <MenuItem>
                    <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Profile
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Settings
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Sign out
                    </a>
                  </MenuItem>
                </MenuItems>
              </Menu>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <DisclosurePanel className="sm:hidden bg-white border-t">
          <div className="space-y-2 px-4 pt-4 pb-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-[16px] font-medium font-playfair text-black tracking-wide
                relative after:absolute after:left-1/2 after:-bottom-1 
                after:h-[3px] after:w-0 after:-translate-x-1/2 
                after:bg-gradient-to-r after:from-purple-500 after:to-pink-500
                after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
          </div>
        </DisclosurePanel>

      </Disclosure>

      {/* Page Sections */}
      <Main />
      <About />
      <Services />
      <Port />
      <Touch />
    </div>
  );
}


// import {
//   Disclosure,
//   DisclosureButton,
//   DisclosurePanel,
//   Menu,
//   MenuItem,
//   MenuItems,
// } from "@headlessui/react";
// import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";

// import Main from "./Main";
// import About from "./About";
// import Services from "./Services";
// import Port from "./Port";
// import Touch from "./Touch";

// const navigation = [
//   { name: "Home", href: "#home" },
//   { name: "About me", href: "#about" },
//   { name: "Services", href: "#services" },
//   { name: "My Work", href: "#work" },
//   { name: "Contact me", href: "#contact" },
// ];

// export default function Navbar() {
//   return (
//     <div className="min-h-screen bg-white">

//       {/* NAVBAR */}
//       <Disclosure as="nav" className="sticky top-0 z-50 bg-white shadow-sm">
//         <div className="mx-auto max-w-7xl px-4">
//           <div className="relative flex h-16 items-center justify-between">

//             {/* Mobile Button */}
//             <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
//               <DisclosureButton className="group rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-black">
//                 <Bars3Icon className="block h-6 w-6 group-data-open:hidden" />
//                 <XMarkIcon className="hidden h-6 w-6 group-data-open:block" />
//               </DisclosureButton>
//             </div>

//             {/* Logo + Menu */}
//             <div className="flex flex-1 items-center justify-center sm:justify-start">

//               {/* LOGO */}
//               <h1 className="text-3xl font-bold font-playfair text-black tracking-wide">
//                 Kannan<span className="text-purple-600">.</span>
//               </h1>

//               {/* Desktop Menu */}
//               <div className="hidden sm:ml-12 sm:block">
//                 <div className="flex space-x-10">
//                   {navigation.map((item) => (
//                     <a
//                       key={item.name}
//                       href={item.href}
//                       className="relative px-1 py-2 text-[16px] font-medium font-playfair text-black tracking-wide transition
//                       after:absolute after:left-1/2 after:-bottom-1 
//                       after:h-[3px] after:w-0 after:-translate-x-1/2 
//                       after:bg-gradient-to-r after:from-purple-500 after:to-pink-500
//                       after:transition-all after:duration-300 hover:after:w-full"
//                     >
//                       {item.name}
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Right Icons */}
//             <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:ml-6 sm:pr-0">

//               {/* Search */}
//               <div className="hidden sm:flex items-center mr-4">
//                 <input
//                   type="text"
//                   placeholder="Search…"
//                   className="w-48 rounded-md border border-gray-300 px-3 py-1.5 text-sm 
//                   focus:outline-none focus:ring-2 focus:ring-purple-500"
//                 />
//               </div>

//               {/* Bell */}
//               <button className="rounded-full p-1 text-gray-600 hover:text-black">
//                 <BellIcon className="h-6 w-6" />
//               </button>

//               {/* Profile */}
//               <Menu as="div" className="relative ml-3">
//                 <MenuItems className="absolute right-0 mt-2 w-44 rounded-md bg-white py-1 shadow-lg border">
//                   <MenuItem>
//                     <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Profile
//                     </a>
//                   </MenuItem>
//                   <MenuItem>
//                     <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Settings
//                     </a>
//                   </MenuItem>
//                   <MenuItem>
//                     <a className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Sign out
//                     </a>
//                   </MenuItem>
//                 </MenuItems>
//               </Menu>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <DisclosurePanel className="sm:hidden bg-white border-t">
//           <div className="space-y-2 px-4 pt-4 pb-4">
//             {navigation.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 className="block px-3 py-2 text-[16px] font-medium font-playfair text-black tracking-wide
//                 relative after:absolute after:left-1/2 after:-bottom-1 
//                 after:h-[3px] after:w-0 after:-translate-x-1/2 
//                 after:bg-gradient-to-r after:from-purple-500 after:to-pink-500
//                 after:transition-all after:duration-300 hover:after:w-full"
//               >
//                 {item.name}
//               </a>
//             ))}
//           </div>
//         </DisclosurePanel>

//       </Disclosure>

//       {/* Page Sections */}
//       <Main />
//       <About />
//       <Services />
//       <Port />
//       <Touch />
//     </div>
//   );
// }
