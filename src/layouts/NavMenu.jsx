import { useState, useEffect, useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import {
  Logo,
  HeaderTag,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
  SidebarStyled
} from '../components/styles/global/NavMenu.styled';
import { MdDashboard } from "react-icons/md";
import { FaXmark } from "react-icons/fa6";
import { useTheme } from 'styled-components';
import { Context } from '../context/Context';
import { GiPartyPopper } from "react-icons/gi";
import { IoMdAddCircleOutline } from "react-icons/io";

import styled from 'styled-components';


// red lock for pages
const IconWrapper = styled.div`
  position: relative;
  display: inline-block;
  vertical-align: middle;
  
  .lock {
    position: absolute;
    top: 0;
    right: 0;
    color: red;
    font-size: 0.6em;
    background:red;
    fill: black;
    padding: 2px;
    border-radius:9999px;
  }
`;


export function NavMenu() {
  const theme = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [broken, setBroken] = useState(true);

  const { toggleFunction, toggle, accountInfo } = useContext(Context);
  const location = useLocation();
  const { pathname } = useLocation();


  //FREE_CLIENT_SUBSCRIPTION || STANDARD_CLIENT_SUBSCRIPTION || ADVANCE_CLIENT_SUBSCRIPTION
  // const subscription = accountInfo?.subscription?.name;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setCollapsed(false);
        setBroken(false);
      } else {
        setBroken(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ display: "contents", height: "100%", minHeight: "100vh" }}>
      <SidebarStyled
        onBackdropClick={toggleFunction}
        toggled={toggle}
        collapsed={collapsed}
        breakPoint="md"
        backgroundColor="white"
      >
        <HeaderTag>
          {broken ? (
            collapsed ? (
              <DoubleArrowRightIcon
                onClick={() => setCollapsed(!collapsed)}
                style={{ cursor: "pointer" }}
              />
            ) : (
              <>
                <div style={{ display: "flex", width: "100%", justifyContent: "center" }}>
                  <Logo
                    style={{width:"130px"}}
                    src={"/panigirizo-logo.png"}
                    alt="PANIGIRIZO LOGO"
                  />
                </div>
                <DoubleArrowLeftIcon
                  onClick={() => setCollapsed(!collapsed)}
                  style={{ width: "100%" }}
                />
              </>
            )
          ) : (
            <>
              <div style={{ display: "flex", width: "100%", justifyContent: "center" }}>
                <Logo
                  src={"/panigirizo-logo.png"}
                  alt="PANIGIRIZO LOGO"
                />
              </div>
              <FaXmark
                onClick={toggleFunction}
                style={{ cursor: "pointer", width: "100%", color:"white" }}
              />
            </>
          )}
        </HeaderTag>

        <Menu
          style={{ paddingTop: "0px" }}
          menuItemStyles={{
            button: {
              '&.active': {
                backgroundColor: '#000000',
                color: '#fff',
                transition: 'all 0.3s',
                '& .icon': {
                  background: '#000000',
                  color: 'white',
                  borderRadius: '9999px',
                  padding: '5px',
                },
              },
            },
            label: {
              whiteSpace: 'normal',
              overflowWrap: 'break-word',
              wordBreak: 'break-word',
              lineHeight: '1.2',
              hyphens: 'auto',
            },
          }}
        >
          <MenuItem component={<NavLink to="/" />} icon={<MdDashboard className="icon" />}>
            ΑΡΧΙΚΗ
          </MenuItem>

          <MenuItem component={<NavLink to="/festivals" />}
            icon={
              <IconWrapper style={{lineHeight:"0px"}}>
                <GiPartyPopper className="icon" />
              </IconWrapper>
            }
          >
            ΠΑΝΗΓΥΡΙΑ

          </MenuItem>
                    <MenuItem component={<NavLink to="/add-festival" />}
            icon={
              <IconWrapper style={{lineHeight:"0px"}}>
                <IoMdAddCircleOutline className="icon" />
              </IconWrapper>
            }
          >
            ΠΡΟΣΘΗΚΗ
          </MenuItem>

        </Menu>
      </SidebarStyled>
    </div>
  );
}