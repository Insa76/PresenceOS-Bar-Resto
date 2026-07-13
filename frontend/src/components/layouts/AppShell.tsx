import { useState } from "react";

import {
  Link,
  Outlet,
} from "react-router-dom";

import {
  GlassWater,
  LayoutDashboard,
  Megaphone,
  BarChart3,
  Bot,
  Menu,
  X,
} from "lucide-react";

export default function AppShell() {

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const menu = [
    {
      to: "/customer",
      label: "Experiencia",
      icon: GlassWater,
    },
    {
      to: "/operations",
      label: "Operaciones",
      icon: LayoutDashboard,
    },
    {
      to: "/campaigns",
      label: "Campañas",
      icon: Megaphone,
    },
    {
      to: "/growth",
      label: "Growth",
      icon: BarChart3,
    },
    {
      to: "/copilot",
      label: "Presence Copilot",
      icon: Bot,
    },
  ];

  return (

    <div className="min-h-screen bg-[#11151B]">

      <header
        className="
          sticky
          top-0
          z-50
          bg-[#181C22]/95
          backdrop-blur-md
          border-b
          border-[#2A2F38]
        "
      >

        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            md:px-6
            py-4
            flex
            items-center
          "
        >

          {/* LOGO */}

          <Link
            to="/"
            className="flex flex-col"
          >

            <span
              className="
                text-white
                text-xl
                md:text-2xl
                font-bold
                leading-none
              "
            >
              PresenceOS
            </span>

            <span
              className="
                hidden
                lg:block
                text-xs
                text-[#C9A86A]
                uppercase
                tracking-[0.2em]
                mt-1
              "
            >
              Hospitality Intelligence Platform
            </span>

          </Link>

          {/* MENU DESKTOP */}

          <nav
            className="
              hidden
              lg:flex
              items-center
              gap-8
              ml-12
            "
          >

            {menu
              .filter(
                item =>
                  item.to !== "/copilot"
              )
              .map((item) => {

                const Icon =
                  item.icon;

                return (

                  <Link
                    key={item.to}
                    to={item.to}
                    className="
                      flex
                      items-center
                      gap-2
                      text-gray-300
                      hover:text-white
                      transition
                    "
                  >

                    <Icon size={18} />

                    <span>
                      {item.label}
                    </span>

                  </Link>

                );

              })}

          </nav>

          {/* COPILOT DESKTOP */}

          <div
            className="
              hidden
              lg:block
              ml-auto
            "
          >

            <Link
              to="/copilot"
              className="
                flex
                items-center
                gap-2
                px-5
                py-2.5
                rounded-xl
                bg-[#C9A86A]
                text-black
                font-semibold
                hover:opacity-90
                transition
              "
            >

              <Bot size={18} />

              Presence Copilot

            </Link>

          </div>

          {/* BOTÓN MOBILE */}

          <button
            onClick={() =>
              setMobileOpen(
                !mobileOpen
              )
            }
            className="
              lg:hidden
              ml-auto
              text-white
            "
          >

            {

              mobileOpen

                ? <X size={28} />

                : <Menu size={28} />

            }

          </button>

        </div>

        {/* MENÚ MOBILE */}

        {mobileOpen && (

          <div
            className="
              lg:hidden
              border-t
              border-[#2A2F38]
              bg-[#181C22]
            "
          >

            <div
              className="
                flex
                flex-col
                py-3
              "
            >

              {menu.map((item) => {

                const Icon =
                  item.icon;

                return (

                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() =>
                      setMobileOpen(false)
                    }
                    className="
                      flex
                      items-center
                      gap-3
                      px-5
                      py-4
                      text-gray-300
                      hover:bg-[#232A34]
                      hover:text-white
                      transition
                    "
                  >

                    <Icon size={20} />

                    {item.label}

                  </Link>

                );

              })}

            </div>

          </div>

        )}

      </header>

      <main
        className="
          w-full
          max-w-7xl
          mx-auto
          px-4
          md:px-6
          lg:px-8
          py-6
        "
      >

        <Outlet />

      </main>

    </div>

  );

}