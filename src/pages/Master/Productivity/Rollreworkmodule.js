import React, { useState } from "react";
import ManageRollRework from "./Managerollrework";
import JumboRewinding from "./JumboRewinding";

const RollReworkModule = () => {
    const [view, setView] = useState("list"); // "list" | "detail"
    const [selectedRollNo, setSelectedRollNo] = useState("");

    const handleEditRoll = (rollNo) => {
        setSelectedRollNo(rollNo);
        setView("detail");
    };

    const handleBack = () => {
        setView("list");
        setSelectedRollNo("");
    };

    if (view === "detail") {
        return (
            <JumboRewinding
                initialRollNo={selectedRollNo}
                onBack={handleBack}
            />
        );
    }

    return <ManageRollRework onEditRoll={handleEditRoll} />;
};

export default RollReworkModule;
