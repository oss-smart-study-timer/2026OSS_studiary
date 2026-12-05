import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

export function useStudyLog() {
  const [studyLog, setStudyLog] = useLocalStorage(
    "smartStudyTimer.studyLog",
    [],
  );

  const addRecord = useCallback(
    (date, subject, minutes) => {
      const newRecord = {
        id: Date.now(),
        date: date,
        subject: subject,
        minutes: minutes,
        seconds: Math.round(minutes * 60),
      };
      setStudyLog((current) => [...current, newRecord]);
    },
    [setStudyLog],
  );
  const deleteRecord = (id) => {
    setStudyLog((current) =>
      current.filter((record) => record.id !== id)
    );
  };
  return { studyLog, addRecord, deleteRecord };
}
