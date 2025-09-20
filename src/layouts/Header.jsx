import { useContext } from "react";
import { HeaderTag, MenuRightIcon, DivSticky } from "../components/styles/global/Header.styled";
import { DropdownHeader } from "../components/DropdownHeader";
import { Context } from "../context/Context";
import "../components/styles/global/Dropdown.css";

export function Header(){
    const { toggleFunction } = useContext(Context);

    return(
        <HeaderTag>
          <DivSticky>
            <MenuRightIcon onClick={toggleFunction}/>
            <DropdownHeader/>
          </DivSticky>
        </HeaderTag>
    );
}