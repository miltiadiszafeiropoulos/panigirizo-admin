import React, { useEffect, useState, useContext } from "react";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp, MdPayments } from "react-icons/md";
import { Context } from "../context/Context";
import { GrUpgrade } from "react-icons/gr";
import { CgProfile } from "react-icons/cg";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MdLogin } from "react-icons/md";
import { useTheme } from "styled-components";
import { Link } from 'react-router-dom';
import { RiAccountCircleFill } from "react-icons/ri";
import { AuthHttpService } from "../httpServices/AuthHttpService";

export function DropdownHeader() {
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 800);
    const { global } = useTheme(); // Import useTheme from styled-components
    const { setIsLoggedIn, accountInfo } = useContext(Context);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 800);
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initialize on component mount

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);



    const handleLogout = async () => {
        try {
            await AuthHttpService.logOutUser(); // Call your logout function from the auth service
    
            setIsLoggedIn(false);            // Update the login status
            localStorage.removeItem("access_token"); // Remove the token from localStorage
            localStorage.removeItem("isLoggedIn");   // Optional: remove isLoggedIn state too
        } catch (error) {
            console.error('Error during logout:', error);
        }
    };
    
    return (
        <DropdownMenu.Root open={open} onOpenChange={() => setOpen(!open)} className="dropdown">
            <DropdownMenu.Trigger asChild>
                <div className="insidedivkinito" style={{ color: global.white }} aria-label="Toggle dropdown menu">
                  <RiAccountCircleFill className="insideimgkinito" style={{ borderColor: global.color, fontSize: "24px" }}/>
                    {!isMobile && <span className="insideonomakinito" />}
                    {open ? <MdOutlineKeyboardArrowDown aria-label="Open menu" /> : <MdOutlineKeyboardArrowUp aria-label="Close menu" />}
                </div>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
                <DropdownMenu.Content style={{ background: global.blue }} className="DropdownMenuContent" sideOffset={5}>
                    {/* Dropdown menu items */}
                    <Link to="/profile" style={{ display: "flex", textDecoration: 'none', color: 'inherit' }}>
                        <DropdownMenu.Item style={{ color: global.white }} className="DropdownMenuItem" aria-label="Go to profile">
                            <div style={{ marginRight: "1em" }}><CgProfile /></div>
                            <span>ΠΡΟΦΙΛ</span>
                        </DropdownMenu.Item>
                    </Link>

                    <DropdownMenu.Separator className="DropdownMenuSeparator" style={{ backgroundColor: global.white }} />
                    <DropdownMenu.Item /*onClick={handleLogout}*/ style={{ color: global.white }} className="DropdownMenuItem" aria-label="Logout">
                        <div style={{ marginRight: "1em" }}><MdLogin /></div> <span>ΑΠΟΣΥΝΔΕΣΗ</span>
                    </DropdownMenu.Item>

                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    );
}
