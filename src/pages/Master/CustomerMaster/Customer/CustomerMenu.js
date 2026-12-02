import { useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Menu, MenuItem, IconButton } from '@mui/material';
import { MdRefresh, MdCheckCircle, MdLogin, MdPerson, MdContactPhone, MdDeliveryDining, MdAddLocationAlt } from 'react-icons/md';

const CustomerMenu = ({ rowData, showFormHandler, showError }) => {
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

  const hideError = () => {
    showError();
    handleClose()
  }

  const menuItems = rowData?.customerType === "Customer" ? [
    <MenuItem onClick={() => handleAction('Edit')}>
      <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
    </MenuItem>,
    <MenuItem onClick={() => handleAction('kyc')}>
      <MdPerson style={{ marginRight: 8 }} /> KYC
    </MenuItem>,
    <MenuItem onClick={() => handleAction('addDeliveryAddress')}>
      <MdAddLocationAlt style={{ marginRight: 8 }} /> Add Delivery Addr.
    </MenuItem>
  ].filter(Boolean) : [
    <MenuItem onClick={() => handleAction('Edit')}>
      <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
    </MenuItem>,
    <MenuItem onClick={() => handleAction('ResentOTP')} disabled={["Email Verified","On Boarded"].includes(rowData.custStatus)}>
      <MdRefresh style={{ marginRight: 8 }} /> Resent OTP
    </MenuItem>,
    <MenuItem onClick={() => handleAction('OTPVerification')} disabled={["Email Verified","On Boarded"].includes(rowData.custStatus)}>
      <MdCheckCircle style={{ marginRight: 8 }} /> Verifiy Email
    </MenuItem>,
    <MenuItem onClick={() => handleAction('kyc')} disabled={["Created"].includes(rowData.custStatus)}>
      <MdPerson style={{ marginRight: 8 }} /> Add KYC
    </MenuItem>,
    <MenuItem onClick={() => handleAction('otherContacts')}>
      <MdContactPhone style={{ marginRight: 8 }} /> Other Contacts
    </MenuItem>,
    <MenuItem onClick={() => handleAction('addDeliveryAddress')}>
      <MdAddLocationAlt style={{ marginRight: 8 }} /> Add Delivery Addr.
    </MenuItem>,
    // <MenuItem onClick={() => handleAction('discount')}>
    //   <MdAddLocationAlt style={{ marginRight: 8 }} /> Add Discount
    // </MenuItem>,
    <MenuItem onClick={rowData?.kycStatus !== "Completed" ? hideError : () => handleAction('login')}>
      <MdLogin style={{ marginRight: 8 }} />Enable Login
    </MenuItem>
  ].filter(Boolean);

  return (
    <>
      <IconButton onClick={handleClick}>
        <MoreVertIcon style={{ cursor: 'pointer', color: 'blue' }} onClick={showFormHandler} />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        {menuItems}
      </Menu>
    </>
  );
};

export default CustomerMenu
