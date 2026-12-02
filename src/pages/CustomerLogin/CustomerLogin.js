import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.css";
import classes from "./CustomerLogin.module.css";
import { useHistory } from "react-router-dom";
import ForgotPassword from "../ChangePassword/ForgotPassword"
import {
    Container,
    Form,
    Button,
    Row,
    Col,
    Modal as ModalBoots,
    // FormControl
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import AuthContext from "../../store/auth-context";
import useFetch, { Provider } from "use-http";
import api from "../../Api";
import { alertActions } from "../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import { Eye, EyeOff } from "lucide-react"; 
import { moduleActions } from "../../store/module-slice";
//import {history} from '../index'

var sectionStyle = {};


function CustomerLogin() {

    const userType = localStorage.getItem("userType")
    const [showModal, selectedForm, selectedData] = useSelector((state) => [
        state.modalProps.showModal,
        state.modalProps.selectedForm,
        state.modalProps.selectedData,
    ]);
    const history = useHistory();
    const authCtx = useContext(AuthContext);
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showPassword, setShowPassword] = useState(false);
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);
    const AlertHandler = (alertContent, alertType) => {
        dispatch(
            alertActions.showAlertHandler({
                showAlert: !showAlert,
                alertMessage: alertContent,
                alertVariant: alertType,
            })
        );
    };
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            moduleActions.selectModuleId({
                processId: "",
                moduleId: "",
                activityId: "",
                functionPath: "",
                functionTittle: "",
                processTittle: "",
                activityTittle: "",
                showAllActivities: false
            })
        );
    }, [dispatch]);

    const [showForgotPassword, setShowForgotPassword] = useState(false)
    const isLoggedIn = authCtx.isLoggedIn;

    const initState = {
        email: "",
        password: "",
    };

    const [initialValues, setInitialValues] = React.useState(initState);

    const onError = (error) => {
        console.log("ERROR:::", error);
    };

    const {
        register,
        handleSubmit,
        getValues,
        watch,
        formState: { errors },
        setError,
        clearErrors,
        reset
    } = useForm({
        mode: "onTouched",
        reValidateMode: "onSubmit",
    });

    const onSubmit = async (values) => {
        console.log(values)
        const loginapi = "/login/signin";
        const returnObject = await post(api + loginapi, {...values,username:values.username.trim()});
        console.log("ret", returnObject);
        if (returnObject.token && returnObject?.userType === "ClientUser") {
            authCtx.login(
                returnObject.accessToken,
                returnObject.timeOut,
                returnObject.roleId,
                returnObject.userId,
                returnObject.token,
                returnObject.userName,
                returnObject.machineName,
                returnObject.userType,
                returnObject.departments,
                returnObject.departmentIds,
                ""
            );
            history.push("/homePage")
        }
        else {
            AlertHandler("Incorrect Username and Password", "danger");
        }
        reset()
    };

    React.useEffect(() => {
        const subscription = watch((value, { name, type }) => {
        });

        return () => subscription.unsubscribe();
    }, [watch]);

    const resetPassword = async (user) => {
        const orderApi = "/reset-password/forgot_passwordForClient";
        const forgotPass = await post(api + orderApi, user)
        if (response.ok) {
            setShowForgotPassword()
            AlertHandler("Password Reset email sent successfully.", "success")
        } else {
            AlertHandler("Unable to Reset password try again later", "danger")
        }
    }

    const handleForgotPasswordClick = async () => {
        setShowForgotPassword(!showForgotPassword)
    };

    return (
        <Row
            className={classes.main}

        >
            <ModalBoots show={showForgotPassword} onHide={() => handleForgotPasswordClick()}>

                <ForgotPassword
                    onSubmit={resetPassword}
                    onCancel={() => handleForgotPasswordClick()}
                />
            </ModalBoots>
            <Row
                className={classes.submain}

            >
                <div className={classes.leftSection}>
                    <Row className={classes.emptyspace}>
                        <div className={classes.companyName}>
                            <p className={classes.mainTitle}> </p>
                            <p className={classes.subTitleOne}></p>
                        </div>
                    </Row>

                </div>



                <div className={classes.rightSection}

                >
                    <dv className={classes.stripe}>
                        <Form
                            onSubmit={handleSubmit(onSubmit)}
                            style={{ margin: 0 }}
                            className={classes.loginform}
                        >
                            <h3 className={classes.login}>Login</h3>
                            <Form.Group
                                className={classes.forminside}
                                controlId="formBasicEmail"
                            >
                                <Form.Label className={classes.labl}>Email</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Your User Name"
                                    className={classes.myformCustominput}
                                    {...register("username", {
                                        required: "UserName is Required",
                                    })}
                                />
                                {errors.username && (
                                    <Form.Text className="text-danger" style={{display:"block",marginTop:"5px", fontWeight: "bold",fontSize:"15px" }}>
                                        {errors.username.message}
                                    </Form.Text>
                                )}
                            </Form.Group>

                            {/* <Form.Group
                                className={classes.forminside}
                                controlId="formBasicPassword"
                            >
                                <Form.Label className={classes.labl}>Password</Form.Label>

                                <Form.Control
                                    type="password"
                                    placeholder="Password"
                                    className={classes.myformCustominput}
                                    {...register("password", {
                                        required: "Password is required",
                                    })}
                                />
                                {errors.password && (
                                    <Form.Text className="text-danger">
                                        {errors.password.message}
                                    </Form.Text>
                                )}
                            </Form.Group> */}
                            <Form.Group
                                className={`${classes.forminside} position-relative`}
                                controlId="formBasicPassword"
                            >
                                <Form.Label className={classes.labl}>Password</Form.Label>

                                <div style={{ position: "relative" }}>
                                    <Form.Control
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        className={`${classes.myformCustominput} pe-5`} // add padding to make space for icon
                                        {...register("password", {
                                            required: "Password is Required",
                                        })}
                                    />

                                    {/* Eye Icon Button */}
                                    <Button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        style={{
                                            position: "absolute",
                                            top: "40%",
                                            right: "50px",
                                            transform: "translateY(-50%)",
                                            border: "none",
                                            background: "transparent",
                                            padding: "0",
                                            color: "black",
                                            cursor: "pointer",
                                        }}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </Button>
                                </div>

                                {errors.password && (
                                    <Form.Text className="text-danger mt-1" style={{display:"block",marginTop:"8px", fontWeight: "bold",fontSize:"15px" }}>
                                        {errors.password.message}
                                    </Form.Text>
                                )}
                            </Form.Group>
                            <div className={classes.formFooter}>
                                <div
                                    className={classes.forgot}
                                    style={{ cursor: "pointer" ,fontWeight: "bold",fontSize:"16px" }}
                                    onClick={handleForgotPasswordClick}
                                >
                                    Forgot Password
                                </div>{" "}
                                <div>
                                    {" "}
                                    <Button type="submit" className={classes.bttn}>
                                        Submit
                                    </Button>
                                </div>
                            </div>
                        </Form>
                    </dv>

                </div>

            </Row>
        </Row>
    );
}

export default CustomerLogin;
