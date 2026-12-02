import { useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Menu, MenuItem, IconButton } from '@mui/material';

const PriceMenu = ({ rowData, showFormHandler }) => {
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

  const menuItems = [
    /*  <MenuItem key="edit" onClick={() => handleAction('Edit')}>
       <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
     </MenuItem>,
     <MenuItem key="Create" onClick={() => handleAction('Req')}>
       <FaIcons.FaCopy style={{ marginRight: 8 }} /> Copy Req.
     </MenuItem>,
     <MenuItem key="History" onClick={() => handleAction('History')}>
       <FaIcons.FaHistory style={{ marginRight: 8 }} /> History
     </MenuItem>, */
    <MenuItem key="edit" onClick={() => handleAction('Edit')}
      disabled={(rowData?.priceStatus === "Approved" || rowData?.priceStatus === "Rejected")}
    >
      <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
    </MenuItem>,
    <MenuItem key="Create" onClick={() => handleAction('Req')}>
      <FaIcons.FaCopy style={{ marginRight: 8 }} /> Copy Req.
    </MenuItem>,
    <MenuItem key="view" onClick={() => handleAction('view')}>
      <FaIcons.FaEye style={{ marginRight: 8 }} /> View
    </MenuItem>,
    <MenuItem key="history" onClick={() => handleAction('History')}>
      <FaIcons.FaHistory style={{ marginRight: 8 }} /> History
    </MenuItem>,
    <MenuItem key="prod" onClick={() => handleAction('prod')}>
      <FaIcons.FaProductHunt style={{ marginRight: 8 }} /> New Product
    </MenuItem>,
    // <MenuItem key="Pdf" onClick={() => handleAction('Pdf')}>
    //   <FaIcons.FaPrint style={{ marginRight: 8 }} /> PDF
    // </MenuItem>,
    // <MenuItem key="Excel" onClick={() => handleAction('Excel')}>
    //   <FaIcons.FaFileExcel style={{ marginRight: 8 }} /> Excel
    // </MenuItem>,
  ].filter(Boolean);

  return (
    <>
      <IconButton onClick={handleClick}>
        <MoreVertIcon style={{ cursor: 'pointer', color: 'blue' }} />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        {menuItems}
      </Menu>
    </>
  );
};

export default PriceMenu;