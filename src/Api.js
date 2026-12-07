export const appType = "DigitalFactory"; //  DigitalFactory or "CustomerPortal"
export const deployment = "LOCAL"; //  PROD | TEST | DEV | LOCAL
// Test Code 25
const configs = {
  DigitalFactory: {
    // PROD: {
    //   api: "/PlanToProc",
    //   ui: "/P2P",
    //   proxy: "https://app.rytways.com:9080/",
    // },
    PROD: {
      api: "/PlanToProcNew",
      ui: "/P2PNEW",
      proxy: "https://app.rytways.com:9080/",
    },
    TEST: {
      api: "SRIPATHIPurchaseLive",
      ui: "/SDF-Test",
      proxy: "http://172.20.0.124:8080/",
    },
    DEV: {
      api: "SRIPATHIPurchaseLive1",
      ui: "/SripathiDigitalFactoryLive",
      proxy: "http://demo2.rytways.com:9090/",
    },
    LOCAL: {
      // api: "/SRIPATHIBACKEND",
      api: "",
      ui: "/SripathiDigitalFactoryNew",
      proxy: "http://localhost:8080/",
    },
  },
  CustomerPortal: {
    PROD: {
      api: "SRIPATHIDIGITALLIVE",
      ui: "/SripathiCustomerPortal",
      proxy: "http://172.20.0.114:8080/",
    },
    TEST: {
      api: "SRIPATHIDIGITALTEST",
      ui: "/SripathiCustomerPortalTest",
      proxy: "http://172.20.0.124:8080/",
    },
    DEV: {
      api: "SRIPATHIPurchaseLive1",
      ui: "/SripathiCustomerPortal",
      proxy: "http://demo2.rytways.com:9090/",
    },
    LOCAL: {
      api: "",
      ui: "/SripathiCustomerPortal",
      proxy: "http://localhost:8080/",
    },
  },
};

// Pick the right config
const selectedConfig = configs[appType][deployment];

const api = selectedConfig.api;
export default api;
export const ui = selectedConfig.ui;
export const proxy = selectedConfig.proxy;

// Common values
export const liveStatus = 100;
export const downloadLink = "http://demo2.rytways.com/downloads/SRIPATHI";

// //const api = 'SRIPATHIPurchaseLive'
// //const api = 'SRIPATHIPurchaseLive'
// // const api ="/SripathiDeVPortal"
// const api =""
// ///PurchaseLive"// SRIPATHI SRIPATHIPurchaseLive
// //"homepage": "http://demo2.rytways.com:9090/SripathiDigitalFactory/",
// //"homepage": "http://app.sripathi.net/SripathiDigitalFactory/",
// export default api

// //export const ui = '/VJPFrontEnd'
// export const ui = '/SripathiDigitalFactoryLive'
// //export const ui = '/SripathiP'
// //npom

// export const downloadLink = "http://demo2.rytways.com/downloads/SRIPATHI"

// // export const proxy = "http://demo2.rytways.com:9090/"
// export const proxy = "http://localhost:8080/"

// //"proxy": "http://app.sripathi.net/",
// //"proxy": "http://localhost:8082/",
// //"proxy" : "http://172.20.0.124:8080/"

// //"proxy": "http://demo2.rytways.com:9090/",
// //bui

//  //npm,///un

//  //"homepage": "http://demo2.rytways.com:9090/VJPFrontEnd/",
//  //"homepage": "http://app.sripathi.net/SripathiDigitalFactory/",
