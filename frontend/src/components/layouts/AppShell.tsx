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
} from "lucide-react";

export default function AppShell() {

  return (

    <div className="min-h-screen bg-[#11151B]">

      <header
        className="
          sticky
          top-0
          z-50
          border-b
          border-[#2A2F38]
          bg-[#181C22]/90
          backdrop-blur-md
        "
      >

        <div
          className="
            max-w-7xl
            mx-auto
            px-6
            py-4
            flex
            items-center
            gap-10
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
                text-2xl
                font-bold
                leading-none
              "
            >
              PresenceOS
            </span>

            <span
              className="
                text-xs
                text-[#C9A86A]
                tracking-[0.2em]
                uppercase
                mt-1
              "
            >
              Hospitality Intelligence Platform
            </span>

          </Link>

          {/* MENU */}

          <nav
            className="
              flex
              items-center
              gap-8
            "
          >

            <Link
              to="/customer"
              className="
                flex
                items-center
                gap-2
                text-gray-300
                hover:text-white
                transition
              "
            >
              <GlassWater size={18} />
              <span>
                Experiencia
              </span>
            </Link>

            <Link
              to="/operations"
              className="
                flex
                items-center
                gap-2
                text-gray-300
                hover:text-white
                transition
              "
            >
              <LayoutDashboard size={18} />
              <span>
                Operaciones
              </span>
            </Link>

            <Link
              to="/campaigns"
              className="
                flex
                items-center
                gap-2
                text-gray-300
                hover:text-white
                transition
              "
            >
              <Megaphone size={18} />
              <span>
                Campañas
              </span>
            </Link>

            <Link
              to="/growth"
              className="
                flex
                items-center
                gap-2
                text-gray-300
                hover:text-white
                transition
              "
            >
              <BarChart3 size={18} />
              <span>
                Growth
              </span>
            </Link>

          </nav>

          {/* COPILOT */}

          <div className="ml-auto">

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

              <span>
                Presence Copilot
              </span>

            </Link>

          </div>

        </div>

      </header>

      <Outlet />

    </div>

  );

}