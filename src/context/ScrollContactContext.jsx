import { createContext, useRef, useState } from "react";

const ScrollToContactContext = createContext();

export const ScrollToContactProvider = ({ children }) => {
  const contactRef = useRef(null);
  // The pricing plan a visitor clicked (e.g. "Home Care (Home) – $39/month").
  // Empty when they reach the form without picking a plan.
  const [selectedPlan, setSelectedPlan] = useState("");

  const scrollToContact = () => {
    if (contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const clearPlan = () => setSelectedPlan("");

  return (
    <ScrollToContactContext.Provider
      value={{ contactRef, scrollToContact, selectedPlan, setSelectedPlan, clearPlan }}
    >
      {children}
    </ScrollToContactContext.Provider>
  );
};

export default ScrollToContactContext;
