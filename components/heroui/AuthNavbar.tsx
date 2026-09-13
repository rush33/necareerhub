import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/navbar";

import { ThemeSwitch } from "./theme-switch";
import Logo from "./logo";

export default function AuthNavbar() {
  return (
    <Navbar maxWidth="xl" position="sticky">
      <li className="list-none">
        <NavbarBrand className="gap-3 max-w-fit">
          <Logo href="#" />
        </NavbarBrand>
      </li>
      <NavbarContent justify="end">
        <NavbarItem>
          <ThemeSwitch />
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
