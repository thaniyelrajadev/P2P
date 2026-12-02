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
        <MenuItem key="edit" onClick={() => handleAction('Edit')}
        disabled={rowData?.statusId == 50}>
            <FaIcons.FaEdit style={{ marginRight: 8 }} /> Edit
        </MenuItem>,
         <MenuItem key="view" onClick={() => handleAction('view')}>
            <FaIcons.FaEye style={{ marginRight: 8 }} /> View
        </MenuItem>,
        <MenuItem key="print" onClick={() => handleAction('print')}>
            <FaIcons.FaPrint style={{ marginRight: 8 }} /> Print
        </MenuItem>,
        <MenuItem key="cancel" onClick={() => handleAction('cancel')} disabled={rowData?.statusId == 50}>
            <FaIcons.FaTimes style={{ marginRight: 8,color:"red" }} /> Cancel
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