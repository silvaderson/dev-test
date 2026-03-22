import { SidebarItemsType } from "@/types/sidebar";
import { NAVIGATION_PATH } from "@/constants";
import { UserProfile } from "@/types/api/enums/UserProfile";
import { FaRegAddressBook } from "react-icons/fa";

// PAGES
const CLIENTS_PAGE: SidebarItemsType = { href: NAVIGATION_PATH.CLIENTS.LISTING.ABSOLUTE, title: "Clientes", icon: FaRegAddressBook }
const USERS_PAGE: SidebarItemsType = { href: NAVIGATION_PATH.USERS.LISTING.ABSOLUTE, title: "Usuários", icon: FaRegAddressBook }
const DASHBOARD_PAGE: SidebarItemsType = { href: NAVIGATION_PATH.DASHBOARD.ABSOLUTE, title: "Dashboard", icon: FaRegAddressBook }

export const SIDEBAR = {
    [UserProfile.Administrator]: [
        {
            title: "Dashboard",
            pages: [DASHBOARD_PAGE]
        },
        {
            title: "Gestão",
            pages: [CLIENTS_PAGE]
        },
        {
            title: "Usuários",
            pages: [USERS_PAGE]
        }

    ],
    [UserProfile.Operator]: [
        {
            title: "Gestão",
            pages: [CLIENTS_PAGE]
        }
    ]
}