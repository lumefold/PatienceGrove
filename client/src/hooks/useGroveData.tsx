import { useEffect } from "react";
import { usePatienceGrove } from "../lib/stores/usePatienceGrove";

export function useGroveData() {
  const initializeData = usePatienceGrove((state) => state.initializeData);
  
  useEffect(() => {
    initializeData();
  }, [initializeData]);

  return usePatienceGrove();
}
