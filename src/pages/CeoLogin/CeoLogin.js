import React, { useState } from "react";
import styles from "./CeoLogin.module.css";
import { useForm } from "react-hook-form";
import useFetch from "use-http";
import vjpApi from "../../VjpApi";
import sripathiApi from "../../SripathiApi";
import { useDispatch } from "react-redux";
import { setApiBase } from "../../store/apiBaseSlice";
import { useHistory } from "react-router-dom";

function CeoLogin() {
  const { register, handleSubmit, reset } = useForm();
  const { post } = useFetch();
  const history = useHistory();
  const dispatch = useDispatch();
  const [selectedProject, setSelectedProject] = useState("VJP");

  const toggleProject = () => {
    setSelectedProject((prev) => (prev === "VJP" ? "SRIPATHI" : "VJP"));
    reset(); // Clear the form when switching
  };

  const onSubmit = async (values) => {
    const selectedApiBackend = selectedProject === "VJP" ? vjpApi : sripathiApi;
    dispatch(setApiBase(selectedApiBackend));
    const loginapi = "/login/signin";

    console.log(values, "selectedApiBackend", selectedApiBackend);
    const returnObject = ""; // Replace with actual: await post(selectedApiBackend + loginapi, values);
    if (returnObject?.accessToken) {
      history.push("/modules");
    } else {
      // Handle incorrect login
    }
  };

  
  return (
    <div className={styles.wrapper}>
      <div className={styles.projectSwitcher}>
        <button onClick={toggleProject}>
          Switch to {selectedProject === "VJP" ? "SRIPATHI" : "VJP"}
        </button>
      </div>

      <div
        className={`${styles.cardContainer} ${
          selectedProject === "SRIPATHI" ? styles.flip : ""
        }`}
      >
        {/* VJP Login Form */}
        <div className={styles.cardFront}>
          <h2>VJP - CEO Login</h2>
          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <input
              type="text"
              placeholder="Username"
              {...register("username", { required: true })}
            />
            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
            />
            <button type="submit">Login</button>
          </form>
        </div>

        {/* SRIPATHI Login Form */}
        <div className={styles.cardBack}>
          <h2>SRIPATHI - CEO Login</h2>
          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <input
              type="text"
              placeholder="Username"
              {...register("username", { required: true })}
            />
            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CeoLogin;
