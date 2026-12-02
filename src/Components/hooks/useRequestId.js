import { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

export const useRequestId = () => {
  const [requestId, setRequestId] = useState("");

  const generate = useCallback(() => {
    const newId = uuidv4();
    setRequestId(newId);
    return newId;
  }, []);

  const reset = useCallback(() => {
    setRequestId(uuidv4());
  }, []);

  return {
    requestId,
    generate,
    reset
  };
};