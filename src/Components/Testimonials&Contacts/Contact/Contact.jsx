import { useState, useContext, useRef, useCallback, useEffect, Fragment } from "react";
import prevBtn from "../../../assets/Images/prev.png";
import nextBtn from "../../../assets/Images/next.png";
import { Services } from "../../../serviceData.json";
import ScrollToContactContext from "../../../context/ScrollContactContext";
import Loader from "../../Loaders/Loader";
import dotenv from "dotenv";

import axios from "axios";

import "./Contact.css";

const contactDetails = [
  "Personal Information",
  "Service requested",
  "Project details",
];

function Contact() {
  const [activeTab, setActiveTab] = useState(0);
  const { contactRef, selectedPlan, clearPlan } = useContext(ScrollToContactContext);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    FirstName: "",
    Surname: "",
    CompanyName: "",
    PhoneNumber: "",
    Email: "",
    Budget: "",
    Country: "",
    Services: [],
    ProjectDescription: "",
    AboutProject: "",
    KickDate: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  // After the loader: "success" or "error" shows a message card; null hides it
  const [sendStatus, setSendStatus] = useState(null);
  const [sentName, setSentName] = useState("");

  // A plan clicked on the IT support page means they want IT support:
  // tick that service for them (they can still untick it).
  useEffect(() => {
    if (!selectedPlan) return;
    const itService = Services.find((s) => s.ServiceName.startsWith("IT Support"));
    if (!itService) return;
    setFormData((prev) =>
      prev.Services.includes(itService.ServiceName)
        ? prev
        : { ...prev, Services: [...prev.Services, itService.ServiceName] }
    );
  }, [selectedPlan]);
  const [errorHandler, setErrorHandler] = useState(" ");
  const [isSelected, setIsSelected] = useState();

  // Form onChange
  const handleFormChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));

      if (activeTab === 0) {
        if (
          name === "FirstName" ||
          name === "Surname" ||
          name === "Email" ||
          name === "PhoneNumber"
        ) {
          setErrorHandler("");
        }
      }
    },
    [setFormData, activeTab]
  );

  const handleSelectedService = (e) => {
    e.stopPropagation();
    const { name, value, checked } = e.target;
    console.log("Checkbox Event:", { name, value, checked });
    setFormData((prevData) => {
      const updatedServices = checked
        ? [
            ...prevData.Services.filter(
              (service) => typeof service === "string"
            ),
            value,
          ]
        : prevData.Services.filter((service) => service !== value);
      console.log("Updated Services:", updatedServices);
      return { ...prevData, [name]: updatedServices };
    });
    if (formData.Services.length === 0 && checked) {
      setErrorHandler("");
    }
  };

  const handleContainerClick = (serviceName) => {
    setFormData((prevData) => {
      const isSelected = formData.Services.includes(serviceName);
      const updatedServices = isSelected
        ? prevData.Services.filter((service) => service !== serviceName)
        : [...prevData.Services, serviceName];
      if (updatedServices.length > 0) {
        setErrorHandler("");
      }
      return { ...prevData, Services: updatedServices };
    });
  };

  // Next Carousel
  const handleNextCarousel = useCallback(() => {
    setActiveTab((prev) => {
      if (prev === 0) {
        if (formData.FirstName === "") {
          setErrorHandler(
            "Oh, don’t be a stranger! We need your first name, please."
          );
          return prev;
        } else if (formData.Surname === "") {
          setErrorHandler(
            "Who’s the mysterious stranger? We need your last name to proceed."
          );
          return prev;
        } else if (formData.Email === "") {
          setErrorHandler(
            "Don’t leave us in the dark! Tell us your email to keep the magic flowing."
          );
          return prev;
        } else if (formData.PhoneNumber === "") {
          setErrorHandler(
            "A phone number is essential! We need to contact you—what's your number?"
          );
          return prev;
        }

        setErrorHandler("");
      } else if (prev === 1) {
        if (formData.Services.length === 0) {
          setErrorHandler(
            "No services selected? We need to know what you need support with!"
          );
          return prev;
        }
        setErrorHandler("");
      }

      return prev < contactDetails.length - 1
        ? prev + 1
        : contactDetails.length - 1;
    });
  }, [formData, setActiveTab, setErrorHandler]);

  // Previous Carousel
  const handlePreviousCarousel = useCallback(() => {
    setActiveTab((prev) => (prev > 0 ? prev - 1 : 0));
  }, [setActiveTab]);

  // Submit Data
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    const data = new FormData();
    data.append("FirstName", formData.FirstName);
    data.append("Surname", formData.Surname);
    data.append("CompanyName", ""); // field removed; kept so Sheet columns stay aligned
    data.append("Email", formData.Email);
    data.append("PhoneNumber", formData.PhoneNumber);
    data.append("Budget", ""); // field removed
    data.append("Country", ""); // field removed
    data.append("Services", formData.Services.join(", "));
    data.append("ProjectDescription", formData.ProjectDescription);
    data.append("AboutProject", formData.AboutProject);
    data.append("KickDate", formData.KickDate);
    data.append("Plan", selectedPlan || ""); // blank if they didn't click a plan

    const Sheet_Url = import.meta.env.VITE_GOOGLE_KEY;
    try {
      const response = await fetch(Sheet_Url, {
        method: "POST",
        body: data,
        mode: "cors",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      if (result && result.result === "error") {
        throw new Error("The form script could not save the request");
      }

      setSentName(formData.FirstName.trim());
      setSendStatus("success");
      clearPlan();
      setActiveTab(0);
      setFormData({
        FirstName: "",
        Surname: "",
        CompanyName: "",
        Email: "",
        PhoneNumber: "",
        Budget: "",
        Country: "",
        Services: [],
        ProjectDescription: "",
        AboutProject: "",
        KickDate: "",
      });
    } catch (error) {
      console.error("Error submitting data:", error);
      // keep what they typed so they can simply try again
      setSendStatus("error");
    } finally {
      setIsSubmitted(false);
    }
  };

  const closeSendStatus = () => setSendStatus(null);

  return (
    <div className="contact_container" ref={contactRef}>
      {isSubmitted && (
        <div className="loader-overlay">
          <Loader />
        </div>
      )}
      {sendStatus && (
        <div className="loader-overlay" onClick={closeSendStatus}>
          <div
            className={`sendStatus is-${sendStatus}`}
            role="alertdialog"
            aria-live="assertive"
            aria-labelledby="sendStatusTitle"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sendStatus_icon" aria-hidden="true">
              {sendStatus === "success" ? (
                <svg viewBox="0 0 24 24">
                  <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24">
                  <path d="M12 6.5v7M12 17.5v.01" fill="none" strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
            </div>
            {sendStatus === "success" ? (
              <>
                <h3 id="sendStatusTitle">
                  {sentName ? `Thanks, ${sentName}! ` : "Thank you! "}
                  Your request has been sent.
                </h3>
                <p>
                  A real person will get back to you soon. We've also emailed
                  you a confirmation, so check your inbox.
                </p>
              </>
            ) : (
              <>
                <h3 id="sendStatusTitle">Sorry, your request didn't send.</h3>
                <p>
                  Your details are still in the form, so you can try again.
                  If it keeps failing, give us a call.
                </p>
              </>
            )}
            <a href="tel:+40756432854" className="sendStatus_call">
              Need us sooner? Call +40 756 432 854
            </a>
            <button type="button" className="sendStatus_btn" onClick={closeSendStatus}>
              {sendStatus === "success" ? "Done" : "Try again"}
            </button>
          </div>
        </div>
      )}
      {/* Carousel space */}
      <div className="indicator_container">
        {contactDetails.map((item, i) => {
          return (
            <div
              className={activeTab === i ? "detailsNameAndNumber" : "hideTab"}
              key={i}
            >
              <p className="count">
                {i + 1}/ {contactDetails.length}
              </p>
              <p className="item">{item}</p>
            </div>
          );
        })}
        <div className="indicator">
          {contactDetails.map((_, index) => {
            return (
              <Fragment key={index}>
                <button
                  className={activeTab === index ? "circle" : "noCircle"}
                ></button>
                <button
                  className={
                    contactDetails.length - 1 === index
                      ? "hideTab"
                      : "straight_line"
                  }
                ></button>
              </Fragment>
            );
          })}
        </div>
      </div>
      {/* user form space */}
      <form ref={formRef} onSubmit={handleFormSubmit}>
        <div className="formSpace">
          {activeTab === 0 && (
            <div className="form">
              <input
                type="text"
                className="input"
                placeholder="FIRST NAME"
                name="FirstName"
                value={formData.FirstName}
                onChange={handleFormChange}
              />
              <input
                type="text"
                className="input"
                placeholder="LAST NAME"
                name="Surname"
                value={formData.Surname}
                onChange={handleFormChange}
              />
              <input
                type="text"
                className="input"
                placeholder="PHONE NUMBER"
                name="PhoneNumber"
                value={formData.PhoneNumber}
                onChange={handleFormChange}
              />
              <input
                type="email"
                className="input"
                placeholder="EMAIL"
                name="Email"
                value={formData.Email}
                onChange={handleFormChange}
              />
            </div>
          )}

          {/* services */}
          {activeTab === 1 && (
            <div className="contactService">
              <h2>What do you need support with?</h2>
              <p className="serviceSubheading">
                Click the boxes that apply. You can pick more than one.
              </p>
              <div className="chooseService">
                {Services.map((service, indx) => {
                  return (
                    <div
                      className={
                        formData.Services.includes(service.ServiceName)
                          ? "serviceContainer activeSelect"
                          : "serviceContainer"
                      }
                      key={indx}
                      onClick={() => handleContainerClick(service.ServiceName)}
                    >
                      <img src={service.icon} alt={service.ServiceName} />
                      <p
                        className={
                          formData.Services.includes(service.ServiceName)
                            ? "activeSelectText"
                            : "serveText"
                        }
                      >
                        {service.ServiceName}
                      </p>
                      <input
                        type="checkbox"
                        name="Services"
                        value={service.ServiceName}
                        checked={isSelected}
                        onChange={handleSelectedService}
                      />
                    </div>
                  );
                })}
              </div>
              <textarea
                placeholder="Anything we should know to assist you better?"
                value={formData.ProjectDescription}
                name="ProjectDescription"
                onChange={handleFormChange}
                className="serviceTextarea"
              ></textarea>
            </div>
          )}
          {activeTab === 2 && (
            <div className="projectDetails">
              <h2>Lets talk about your needs</h2>
              <div className="tellMore textSpace">
                <label htmlFor="">
                  What specific challenges are you facing with your current
                  website or design?
                </label>
                <textarea
                  name="AboutProject"
                  value={formData.AboutProject}
                  onChange={handleFormChange}
                ></textarea>
              </div>
              <div className="deadLine textSpace">
                <label htmlFor="">
                  What’s the most critical goal you hope to achieve with this
                  project?
                </label>
                <textarea
                  name="KickDate"
                  className="deadLineText"
                  value={formData.KickDate}
                  onChange={handleFormChange}
                ></textarea>
              </div>
            </div>
          )}
        </div>
      </form>
      <div className="positionBtn">
        <div className="btns">
          <button
            className="prevBtn"
            onClick={handlePreviousCarousel}
            type="button"
          >
            <img src={prevBtn} alt="previous icon" />
          </button>
          {activeTab === contactDetails.length - 1 ? (
            <button
              className="nextBtn"
              onClick={handleFormSubmit}
              type="submit"
            >
              SUBMIT
              {/* <img src={nextBtn} alt="Next button icon" /> */}
            </button>
          ) : (
            <button
              className="nextBtn"
              onClick={handleNextCarousel}
              type="button"
            >
              NEXT
              <img src={nextBtn} alt="Next button icon" />
            </button>
          )}
        </div>
      </div>
      {errorHandler && (
        <div className="errorHandler">
          <p>{errorHandler}</p>
        </div>
      )}
    </div>
  );
}

export default Contact;
