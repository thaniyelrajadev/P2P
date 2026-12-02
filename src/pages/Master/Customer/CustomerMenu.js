import { useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Menu, MenuItem, IconButton } from '@mui/material';
import { MdRefresh, MdCheckCircle, MdLogin } from 'react-icons/md';

const userType = localStorage.getItem("userType")
const CustomerMenu = ({ rowData, showFormHandler }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleAction = (type) => {
    showFormHandler(rowData, type)();
    handleClose();
  };

  return (
    <>
      <IconButton onClick={handleClick}>
        <MoreVertIcon style={{ cursor: 'pointer', color: 'blue' }} onClick={showFormHandler}/>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MenuItem onClick={() => handleAction('Edit')}>
          <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
        </MenuItem>
        <MenuItem onClick={() => handleAction('ResentOTP')}>
          <MdRefresh style={{ marginRight: 8 }} /> Resent OTP
        </MenuItem>
        <MenuItem onClick={() => handleAction('OTPVerification')}>
          <MdCheckCircle style={{ marginRight: 8 }} /> Verifiy Email
        </MenuItem>
        <MenuItem onClick={() => handleAction('login')}>
          <MdLogin style={{ marginRight: 8 }} /> Login
        </MenuItem>
        {userType=="ClientUser"?(<></>):(<>
        {/* <MenuItem onClick={() => handleAction('Office')}>
          <FaIcons.FaLayerGroup style={{ marginRight: 8 }} /> Office Use
        </MenuItem> */}</>)}
      </Menu>
    </>
  );
};

export default CustomerMenu
