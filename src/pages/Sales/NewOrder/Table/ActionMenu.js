import { useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Menu, MenuItem, IconButton } from '@mui/material';

const ActionMenu = ({ rowData, showFormHandler }) => {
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
    <MenuItem key="edit" onClick={() => handleAction('Edit')}>
      <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
    </MenuItem>,
    <MenuItem key="delete" onClick={() => handleAction('Delete')}>
      <FaIcons.FaTrashAlt style={{ marginRight: 8 }} /> Delete
    </MenuItem>,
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

export default ActionMenu;