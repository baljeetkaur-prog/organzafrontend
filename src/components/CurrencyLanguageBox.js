import React, { useState } from "react";
import ReactCountryFlag from "react-country-flag";
import "./CurrencyLanguageBox.css";
import { FaChevronDown } from "react-icons/fa";

const CurrencyLanguageBox = () => {
  const [openBox, setOpenBox] = useState(null);

  const currencies = [
    { code: "₹ INR", countryCode: "IN" },
    { code: "$ USD", countryCode: "US" },
    { code: "€ EUR", countryCode: "EU" },
    { code: "£ GBP", countryCode: "GB" },
  ];

  const languages = [
    { name: "Hindi", countryCode: "IN" },
    { name: "English", countryCode: "US" },
    { name: "French", countryCode: "FR" },
    { name: "German", countryCode: "DE" },
  ];

  return (
    <div className="currency-language-wrapper">
      {/* Currency Section */}
      <div
        className="currency-selector"
        onClick={() =>
          setOpenBox(openBox === "currency" ? null : "currency")
        }
      >
        <span>
          Currency:{" "}
          <ReactCountryFlag
            countryCode="IN"
            svg
            style={{ width: "16px", height: "12px", marginRight: "6px" }}
          />
          ₹ INR
        </span>
        <FaChevronDown className="dropdown-icon" />
        {openBox === "currency" && (
          <ul className="curlan-box">
            {currencies.map((item, index) => (
              <li key={index} className="curlan-item">
                <ReactCountryFlag
                  countryCode={item.countryCode}
                  svg
                  style={{ width: "16px", height: "12px", marginRight: "6px" }}
                />
                {item.code}
              </li>
            ))}
          </ul>
        )}
      </div>

      <span className="curlan-divider">|</span>

      {/* Language Section */}
      <div
        className="language-selector"
        onClick={() =>
          setOpenBox(openBox === "language" ? null : "language")
        }
      >
        <span>
          Language:{" "}
          <ReactCountryFlag
            countryCode="US"
            svg
            style={{ width: "16px", height: "12px", marginRight: "6px" }}
          />
          English
        </span>
        <FaChevronDown className="dropdown-icon" />
        {openBox === "language" && (
          <ul className="curlan-box">
            {languages.map((l, index) => (
              <li key={index} className="curlan-item">
                <ReactCountryFlag
                  countryCode={l.countryCode}
                  svg
                  style={{ width: "16px", height: "12px", marginRight: "6px" }}
                />
                {l.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CurrencyLanguageBox;
