import { useState } from "react";
import Popupcard from "../UI/cards/Popupcard";
import { Button, Form } from "react-bootstrap";

const PdfViewer = ({ pdfUrl, showAcceptButton = false, onAccept, showBtn = true, showBottomLine = false }) => {
  const [isChecked, setIsChecked] = useState(false);
  console.log("showfo===>",showAcceptButton,showBottomLine,showBtn)
  return (
    <Popupcard title="View PDF" showBtn={showBtn}>
      <div
        style={{
          position: "relative",
        }}
        onContextMenu={(e) => e.preventDefault()} // Disable right-click globally
        onCopy={(e) => e.preventDefault()} // Prevent copying
        onCut={(e) => e.preventDefault()} // Prevent cutting
      >
        <iframe
          src={pdfUrl}
          width="100%"
          height="8400px"
          frameBorder="0"
          title="PDF Viewer"
          style={{
            border: "none",
            //    pointerEvents: "none", // Prevent interaction with the iframe
          }}
        ></iframe>
        {showBottomLine && (

          showAcceptButton ?
            <div style={{ display: "flex", justifyContent: "flex-end", margin: "10px 10px 5px 25px" }}>
              <strong style={{ fontWeight: "900", color: "green" }}>{`Accepted By : ${localStorage.userName}`}</strong>
            </div>
            :
            <>
              <Form.Check
                type="checkbox"
                label="I hereby acknowledge that I have read, understood, and agree to be bound by the Terms and Conditions set forth herein. I further acknowledge that this acceptance constitutes a valid and legally binding agreement between me and Company (Sripathi Paper & Boards Private Limited and its Dealers and Associates), equivalent in all respects to a written agreement executed on stamped paper, and is enforceable in a court of law in accordance with applicable laws."
                checked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
                style={{ marginLeft: "25px", marginTop: "10px" }}
                onFocus={(e) => e.target.blur()}
              />

              {/* Accept button */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  margin: "10px 10px 5px 25px",
                }}
              >
                <Button
                  type="primary"
                  onClick={onAccept}
                  disabled={!isChecked} // Disable until checked
                >
                  I Accept
                </Button>
              </div>
            </>
        )}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "8400px",
            background: "transparent",
            pointerEvents: "none",
          }}
        ></div>
      </div>
    </Popupcard >
  );
};

export default PdfViewer;
