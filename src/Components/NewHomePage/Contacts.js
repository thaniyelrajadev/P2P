import { ChevronLeft, ChevronRight, User } from "lucide-react";
import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  FaChartLine,
  FaCogs,
  FaIndustry,
  FaKey,
  FaMoneyBill,
  FaPallet,
  FaProjectDiagram,
  FaShippingFast,
  FaShoppingCart,
  FaSignOutAlt,
  FaTasks,
  FaUser,
  FaUsers,
  FaWarehouse,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import { moduleActions } from "../../store/module-slice";
import CustomModal from "../SlidingMenu/CustomModal";
import SlidingChangePassword from "../SlidingMenu/SlidingChangePassword";
import Spinner from "../loader/Spinner";
import styles from "./Contact.module.css";
import AuthContext from "../../store/auth-context";
import { alertActions } from "../../store/alert-slice";
import api, { liveStatus } from "../../Api";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { ArrowLeft } from "@mui/icons-material";
import { unitActions } from "../../store/unit-slice";
const keywordIcons = {
  customer: FaUser,
  relationship: FaUsers,
  crm: FaUsers,
  produce: FaPallet,
  production: FaIndustry,
  plan: FaProjectDiagram,
  supply: FaWarehouse,
  inventory: FaWarehouse,
  order: FaShoppingCart,
  finance: FaMoneyBill,
  financial: FaMoneyBill,
  sales: FaChartLine,
  task: FaTasks,
  workflow: FaCogs,
  logistics: FaShippingFast,
};

function Contacts() {
  const [openContact, setOpenContact] = useState(null);
  const userName = localStorage.userName;
  const [waiting, setWaiting] = useState(false);
  const history = useHistory();

  const { post, get, response } = useFetch({ data: [] });
  const [menuItems, setMenuItems] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const role = localStorage.getItem("roleId");
  const userId = localStorage.getItem("userId");
  const dispatch = useDispatch();
  const authCtx = useContext(AuthContext);
  const processTitle = useSelector((state) => state.sideBar.processTittle);
  const functionTitle = useSelector((state) => state.sideBar.functionTittle);
  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      }),
    );
  };

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] =
    useSelector((state) => [
      state.modalProps.showModal,
      state.modalProps.selectedForm,
      state.modalProps.selectedData,
      state.modalProps.modalWidth,
      state.modalProps.modalLeft,
    ]);

  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const closeChangePasswordModal = () => setShowChangePasswordModal(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const openChangePasswordModal = () => {
    setShowChangePasswordModal(true);
    setShowDropdown(false);
  };

  const resetPassword = async (user) => {
    const { oldPassword, newPassword } = user;
    const userId = localStorage.getItem("userId");
    const valuesWithuserId = {
      password: oldPassword,
      newPassword: newPassword,
      userId: userId,
    };
    const returnObj = await post(
      api + "/reset-password/change_password",
      valuesWithuserId,
    );
    console.log("ret", returnObj);
    if (response.ok) {
      hideModalHandler();
      AlertHandler("Password Reset successfully.", "success");
    } else {
      AlertHandler("Password Does Not Match", "danger");
    }
  };

  const hideModalHandler = () => {
    setShowChangePasswordModal(false);
  };

  const handleLogout = async () => {
    const logout = await get(api + "/logout");
    console.log("log", logout);
    if (response.ok) {
      authCtx.logout();
      dispatch(unitActions.clearSelectedUnit());
      dispatch(
        moduleActions.selectModuleId({
          processId: "",
          moduleId: "",
          activityId: "",
          functionPath: "",
          functionTittle: "",
          processTittle: "",
          activityTittle: "",
        }),
      );
    }
  };

  /* const loadInitialData = useCallback(async () => {
    const features = await post(api + "/activityMaster/loadProcess1", { roleId: role, userId: userId, liveStatus: liveStatus});
    if (response.ok && Array.isArray(features)) {
      const processMap = {};
      const processPathMap = {};

      features.forEach((item, i) => {
        const processName = item?.process?.processName?.toUpperCase() || `Process ${i + 1}`;
        const processPath = item.process?.processPath || `processPath ${i + 1}`;
        const module = item;
        if (!processMap[processName]) {
          processMap[processName] = [];
          processPathMap[processName] = processPath; // Store path by process
        }
        if (module) {
          processMap[processName].push({
            id: `item-${i}`,
            title: module?.functionName?.toUpperCase() || ``,
            path: module.functionPath || `/${i + 1}`,
            moduleId: module.functionId || '',
            processId: module.processId || '',
            processName: processName || ``,
            icon: getIconForProcess(module.functionName)
          });
        }
      });

      const menus = Object.entries(processMap).map(([title, items]) => ({
        title,
        items: items.sort((a, b) => a.title.localeCompare(b.title)),
        processPath: processPathMap[title],
        icon: getIconForProcess(title)
      })).sort((a, b) => a.title.localeCompare(b.title));
      setMenuItems(menus);

      if (processTitle) {
        setOpenContact(menus.find(p => p.title === processTitle))
      }
    }
  }, [post, response, role]); */

  const loadInitialData = useCallback(async () => {
    const features = await post(api + "/activityMaster/loadProcess1", {
      roleId: role,
      userId: userId,
      liveStatus: liveStatus,
    });

    if (response.ok && Array.isArray(features)) {
      const processMap = {};
      const processPathMap = {};
      const processSeqMap = {};

      features.forEach((item, i) => {
        const process = item?.process;

        const processName =
          process?.processName?.toUpperCase() || `PROCESS ${i + 1}`;

        const processPath = process?.processPath || `/${i + 1}`;

        const processId = item?.processId ?? process?.processId;

        if (!processMap[processId]) {
          processMap[processId] = [];

          processPathMap[processId] = processPath;

          processSeqMap[processId] = process?.displaySeqNo ?? 0;
        }

        processMap[processId].push({
          id: `item-${i}`,
          title: item?.functionName?.toUpperCase() || "",
          path: item?.functionPath || `/${i + 1}`,
          moduleId: item?.functionId || "",
          processId: processId || "",
          processName: processName,
          displaySeqNo: item?.displaySeqNo ?? 0,
          icon: getIconForProcess(item?.functionName),
        });
      });

      const menus = Object.keys(processMap)
        .map((processId) => ({
          id: processId,
          title:
            features
              .find(
                (item) =>
                  String(item?.processId ?? item?.process?.processId) ===
                  String(processId),
              )
              ?.process?.processName?.toUpperCase() || "",
          items: processMap[processId].sort(
            (a, b) =>
              a.displaySeqNo - b.displaySeqNo || a.title.localeCompare(b.title),
          ),
          processPath: processPathMap[processId],
          displaySeqNo: processSeqMap[processId],
          icon: getIconForProcess(
            features.find(
              (item) =>
                String(item?.processId ?? item?.process?.processId) ===
                String(processId),
            )?.process?.processName,
          ),
        }))
        .sort(
          (a, b) =>
            a.displaySeqNo - b.displaySeqNo || a.title.localeCompare(b.title),
        );

      setMenuItems(menus);

      if (processTitle) {
        setOpenContact(menus.find((p) => p.title === processTitle) || null);
      }
    }
  }, [post, response, role, userId, processTitle]);

  function getIconForProcess(name = "") {
    const lower = name.toLowerCase();
    for (const [keyword, Icon] of Object.entries(keywordIcons)) {
      if (lower.includes(keyword)) {
        return Icon;
      }
    }
    return FaCogs; // default generic icon
  }

  useEffect(() => {
    dispatch(
      moduleActions.selectModuleId({
        processId: "",
        moduleId: "",
        activityId: "",
        functionPath: "",
        // functionTittle: "",
        // processTittle: "",
        activityTittle: "",
      }),
    );
    loadInitialData();
  }, [loadInitialData, dispatch]);

  const toggleSubmenu = (item) => {
    const isOpen = openContact?.title === item.title ? null : item;
    setOpenContact(isOpen);
    if (isOpen) {
      dispatch(
        moduleActions.selectModuleId({
          processTittle: item.title,
          functionTittle: "",
        }),
      );
    }
  };

  const addmodules = async (selectedmodule) => {
    setWaiting(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    const loadInitMenues = await post(
      api + "/activityMaster/getActivityByFunction",
      {
        functionId: selectedmodule?.moduleId,
        roleId: localStorage.roleId,
        userId: localStorage.userId,
      },
    );
    if (loadInitMenues.length > 0) {
      if (loadInitMenues?.[0]?.devLinkType === "Sripathi Customer Portal") {
        if (loadInitMenues?.[0]?.devPath) {
          window.open(loadInitMenues?.[0]?.devPath, "_blank");
          dispatch(
            moduleActions.selectModuleId({
              processId: selectedmodule?.processId,
              moduleId: selectedmodule?.moduleId,
              activityId: loadInitMenues?.[0]?.activityId,
              activityTittle: loadInitMenues?.[0]?.activityName,
              functionPath: selectedmodule?.activityPath,
              functionTittle: selectedmodule?.title,
              processTittle: selectedmodule?.processName,
            }),
          );
          history.push("/FunctionMaster");
        } else {
          console.warn("URL not found");
        }
      } else {
        history.push(
          loadInitMenues?.[0]?.devPath
            ? loadInitMenues?.[0]?.devPath
            : selectedmodule.path,
        );
        dispatch(
          moduleActions.selectModuleId({
            processId: selectedmodule?.processId,
            moduleId: selectedmodule?.moduleId,
            activityId: loadInitMenues?.[0]?.activityId,
            activityTittle: loadInitMenues?.[0]?.activityName,
            functionPath: selectedmodule?.path,
            functionTittle: selectedmodule?.title,
            processTittle: selectedmodule?.processName,
          }),
        );
      }
    } else {
      history.push(selectedmodule.path);
      dispatch(
        moduleActions.selectModuleId({
          processId: selectedmodule?.processId,
          moduleId: selectedmodule?.moduleId,
          functionPath: selectedmodule?.path,
          functionTittle: selectedmodule?.title,
          processTittle: selectedmodule?.processName,
        }),
      );
    }

    setWaiting(false);
  };

  const handleShowActivities = async () => {
    setWaiting(true);
    const loginedUser = localStorage.getItem("userId");

    const loadInitMenues = await post(
      api + "/activityMaster/getAllActivitiesByRole",
      { roleId: localStorage.roleId, userId: loginedUser },
    );
    if (loadInitMenues.length > 0) {
      setWaiting(false);
      if (loadInitMenues?.[0]?.devLinkType === "Sripathi Customer Portal") {
        if (loadInitMenues?.[0]?.devPath) {
          window.open(loadInitMenues?.[0]?.devPath, "_blank");
          dispatch(
            moduleActions.selectModuleId({
              processId: loadInitMenues?.[0]?.function?.process?.processId,
              moduleId: loadInitMenues?.[0]?.function?.functionId,
              activityId: loadInitMenues?.[0]?.activityId,
              activityTittle: loadInitMenues?.[0]?.activityName,
              functionPath: loadInitMenues?.[0]?.function?.functionPath,
              functionTittle: loadInitMenues?.[0]?.function?.functionName,
              processTittle:
                loadInitMenues?.[0]?.function?.function?.processName,
              showAllActivities: true,
            }),
          );
          history.push("/FunctionMaster");
        } else {
          console.warn("URL not found");
        }
      } else {
        history.push(
          loadInitMenues?.[0]?.devPath
            ? loadInitMenues?.[0]?.devPath
            : loadInitMenues?.[0]?.actvityPath,
        );
        dispatch(
          moduleActions.selectModuleId({
            processId: loadInitMenues?.[0]?.function?.process?.processId,
            moduleId: loadInitMenues?.[0]?.function?.functionId,
            activityId: loadInitMenues?.[0]?.activityId,
            activityTittle: loadInitMenues?.[0]?.activityName,
            functionPath: loadInitMenues?.[0]?.function?.functionPath,
            functionTittle: loadInitMenues?.[0]?.function?.functionName,
            processTittle: loadInitMenues?.[0]?.function?.function?.processName,
            showAllActivities: true,
          }),
        );
      }
    } else {
      setWaiting(false);
      AlertHandler("Activity Not Found", "danger");
    }
  };

  return (
    <div className={styles.page}>
      <button
        type="button"
        title="Back to Unit Menu"
        onClick={() => {
          dispatch(unitActions.clearSelectedUnit());
          history.push("/unitMenu");
        }}
        style={{
          position: "fixed",
          top: 20,
          left: 20,
          zIndex: 1000,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1px solid rgba(45, 212, 191, 0.25)",
          background: "#0b1f24",
          color: "#2dd4bf",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
        }}
      >
        <ArrowLeft size={20} />
      </button>
      {waiting && <Spinner />}
      <div className={styles.headerInfo}>
        <div className={styles.companySection}>
          <div className={styles.companyName}>
            SRIPATHI PAPER AND BOARDS PVT LTD
          </div>
          <div className={styles.userInfo}>{userName}</div>
        </div>
      </div>
      <div className={styles.wrapper}>
        {/* Left side - contacts table */}
        <div className={styles.container}>
          <h2 className={styles.heading}>ORGANIZATION PROCESS</h2>
          <table className={styles.table}>
            <tbody>
              {menuItems?.map((contact) => {
                const IconComponent = contact.icon;

                return (
                  <tr
                    key={contact.title}
                    className={styles.row}
                    onClick={() => toggleSubmenu(contact)}
                    style={{ cursor: "pointer" }}
                  >
                    <td className={styles.avatarCell}>
                      {/* <img src={contact.avatar} alt={contact.name} className={styles.avatar} />
                       */}
                      {IconComponent && (
                        <IconComponent className={styles.avatar} />
                      )}
                    </td>
                    <td className={styles.nameCell}>
                      <strong>{contact.title}</strong>
                      {/* <div className={styles.subText}>{contact.location}</div> */}
                    </td>
                    <td className={styles.actions}>
                      <button className={styles.iconBtn}>
                        {openContact?.title === contact.title ? (
                          <ChevronLeft />
                        ) : (
                          <ChevronRight />
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right side - submenu buttons */}
        {openContact && (
          <div className={styles.submenu}>
            <h3 className={styles.heading}>
              {`${openContact?.title?.toUpperCase()}${functionTitle ? ` - ${functionTitle?.toUpperCase()}` : ""}`}
            </h3>
            <div className={styles.buttonGroup}>
              {openContact?.items?.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    className={styles.actionBtn}
                    onClick={() => addmodules(item)}
                  >
                    <Icon size={24} />
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        <div className={styles.logoutWrapper}>
          <User
            size={22}
            className={styles.userIcon}
            onClick={toggleDropdown}
          />
          {showDropdown && (
            <div className={styles.logoutDropdown}>
              {localStorage.roleId != 1 && (
                <div
                  onClick={handleShowActivities}
                  className={styles.dropdownItem}
                >
                  <FaTasks style={{ marginRight: 8 }} /> My Activity
                </div>
              )}
              <div
                onClick={openChangePasswordModal}
                className={styles.dropdownItem}
              >
                <FaKey style={{ marginRight: 8 }} /> Change Password
              </div>
              <div onClick={handleLogout} className={styles.dropdownItem}>
                <FaSignOutAlt style={{ marginRight: 8 }} /> Logout
              </div>
            </div>
          )}
        </div>

        <CustomModal
          show={showChangePasswordModal}
          onHide={closeChangePasswordModal}
        >
          <SlidingChangePassword
            onSubmit={resetPassword}
            setShowChangePasswordModal={closeChangePasswordModal}
          />
        </CustomModal>
      </div>
    </div>
  );
}

export default Contacts;
