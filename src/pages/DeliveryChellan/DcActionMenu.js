import { useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import * as BsIcons from 'react-icons/bs'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Menu, MenuItem, IconButton } from '@mui/material';
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { ImCross } from "react-icons/im"
import { MdCancel } from 'react-icons/md';
import {FaDailymotion} from 'react-icons/fa'


const DcActionMenu = ({ rowData, showFormHandler, activityId }) => {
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

  const isApproved = rowData.orderStatus === 'Approved';
  const allMenuItems = [
  
    <MenuItem key="edit" onClick={() => handleAction('edit')} style={{ cursor:"pointer", color:"blue"}}>
      <FaIcons.FaEdit style={{ cursor:"pointer",marginRight: 8 }} /> Edit
    </MenuItem>,
    <MenuItem key="monthlyPlan" onClick={() => handleAction('monthlyPlan')} style={{ cursor:"pointer", color:"blue"}}>
    <BsIcons.BsCalendar2Month style={{ cursor:"pointer",marginRight: 8 }} /> M.Plan
  </MenuItem>,
  <MenuItem key="jobOrder" onClick={() => handleAction('jobOrder')} style={{ cursor:"pointer", color:"blue"}}>
  <AiOutlinePullRequest style={{ cursor:"pointer",marginRight: 8 }} /> J.O
</MenuItem>,
<MenuItem key="dispatch" onClick={() => handleAction('dispatch')} style={{ cursor:"pointer", color:"blue"}}>
  <FaDailymotion style={{ cursor:"pointer",marginRight: 8 }} /> Dispatch
</MenuItem>,
<MenuItem key="processView" onClick={() => handleAction('processView')} style={{ cursor:"pointer", color:"blue"}}>
  <FaIcons.FaProductHunt style={{ cursor:"pointer",marginRight: 8 }} /> Process
</MenuItem>,
<MenuItem key="routeCard" onClick={() => handleAction('routeCard')} style={{ cursor:"pointer", color:"blue"}}>
  <FaIcons.FaRoute style={{ cursor:"pointer",marginRight: 8 }} /> Route
</MenuItem>,

  ];
  const menuItems = activityId == "132"
    ? allMenuItems.filter(item => item.key === 'monthlyPlan') : activityId == "142"
    ? allMenuItems.filter(item => item.key === 'dispatch') : activityId == "116"
    ? allMenuItems.filter(item => item.key === 'jobOrder') 
    : allMenuItems;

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

export default DcActionMenu;
