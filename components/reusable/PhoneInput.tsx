"use client";
import React from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

interface PhoneInputProps {
  value: string;
  onChange?: (value: string, country: string) => void;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  placeholder?: string;
  className?: string;
}

const PhoneNumberInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  onBlur,
  placeholder = "Enter phone number",
  className = "md:!py-6 !py-4",
}) => {
  return (
    <PhoneInput
      country={"us"}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      containerClass="!w-full !bg-transparent"
      inputClass={`!w-full !bg-transparent border-2! border-gray-400! !rounded-lg !text-heading !text-sm placeholder:!text-gray-place  focus:!outline-none focus:!ring-0 focus:ring-blue-500 ${className}`}
      buttonClass="!bg-transparent !border-none ml-4"
      dropdownClass="!bg-gray-50 !rounded-xl !shadow-lg !p-2 !z-[999px]"
      placeholder={placeholder}
    />
  );
};
export default PhoneNumberInput;
