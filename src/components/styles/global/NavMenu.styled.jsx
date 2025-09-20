import styled from 'styled-components';
import { MdOutlineKeyboardDoubleArrowLeft, MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { Sidebar } from 'react-pro-sidebar';

export const Logo = styled.img`
    width: 100%;
    padding-left: 30px;
`
export const HeaderTag = styled.header`
    height: 4rem;
    box-shadow: 0 0.9375rem 1.875rem 0 rgba(0,0,0,.02);
    position: relative;
    display: flex;
    align-items: center;
    z-index:9999;
    justify-content: center;
    background: ${props => props.theme.global.blue};
    color:${props => props.theme.global.black};
    padding: 10px 0px;
    border-bottom: 1px solid ${props => props.theme.global.white};
    width:100%;
    @media (max-width: 769px){
        // justify-content: flex-end;
    }
`;
    export const DoubleArrowLeftIcon = styled(MdOutlineKeyboardDoubleArrowLeft)`
        margin-top: 5px;
        font-size: 23px;
        cursor: pointer;
        color:${props => props.theme.global.white};
    `;
    export const DoubleArrowRightIcon = styled(MdOutlineKeyboardDoubleArrowRight)`
        margin-top: 10px;
        font-size: 23px;
        cursor: pointer;
        color:${props => props.theme.global.white};
    `;

export const SidebarStyled = styled(Sidebar)`
    background: ${props => props.theme.global.blue};
    color:${props => props.theme.global.white};
    border-color: ${props => props.theme.global.white} !important;

    & .ps-sidebar-container{
        background: ${props => props.theme.global.blue};
        color:${props => props.theme.global.white};
        height: 100vh;
    }
    & .ps-sidebar-root.css-1wvake5.ps-broken{
        left: -251px;
    }
    & .icon{
        font-size:25px;
    }
    & .active-submenu .iconsubmenu{
        background: ${props => props.theme.global.blue};
        color: ${props => props.theme.global.white};
        border-radius: 9999px;
        padding: 5px;
    }
    & .ps-submenu-content{
        background: ${props => props.theme.global.blue};
        color:${props => props.theme.global.white};
    }
    & .ps-menu-button:hover {
        background-color: ${props => props.theme.global.black} !important;
        color:${props => props.theme.global.white} !important;

    }
`
