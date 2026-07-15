import { Link } from "react-router-dom";
import { MdVideoStable } from "react-icons/md";
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

export function NavigationBar() {
  return (
    <Navbar
      fluid
      className="sticky z-10 top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 dark:bg-slate-900/90 dark:border-slate-800"
    >
      <NavbarBrand as={Link} to="/">
        <span className="self-center whitespace-nowrap text-xl font-bold flex items-center text-gray-900 dark:text-white">
          <MdVideoStable className=" text-5xl" />
          <p className=" font-brand text-3xl">DevFlix</p>
        </span>
      </NavbarBrand>

      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar
              alt="User settings"
              img="https://static.vecteezy.com/system/resources/thumbnails/022/014/184/small_2x/user-icon-member-login-isolated-vector.jpg"
              rounded
            />
          }
        >
          <DropdownHeader className="bg-gray-50 dark:bg-slate-800/50">
            <span className="block text-sm font-semibold text-gray-900 dark:text-white">
              Bonnie Green
            </span>
            <span className="block truncate text-sm font-medium text-gray-500 dark:text-gray-400">
              name@flowbite.com
            </span>
          </DropdownHeader>
          <DropdownItem className="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800">
            Dashboard
          </DropdownItem>
          <DropdownItem className="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800">
            Settings
          </DropdownItem>
          <DropdownItem className="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800">
            Earnings
          </DropdownItem>
          <DropdownDivider className="border-gray-200 dark:border-slate-800" />
          <DropdownItem className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30">
            Sign out
          </DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>

      <NavbarCollapse>
        <NavbarLink href="#" active>
          Home
        </NavbarLink>
        <NavbarLink href="#">About</NavbarLink>
        <NavbarLink href="#">Services</NavbarLink>
        <NavbarLink href="#">Pricing</NavbarLink>
        <NavbarLink href="#">Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}
