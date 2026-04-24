import { useState, useEffect, useLayoutEffect } from "react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { BasicInformation } from "./BasicInformation";
import { BusDetails } from "./BusDetails";
import { BankDetails } from "./BankDetails";
import { KYCCompliance } from "./KYCCompliance";
import { ConductorDetails } from "./ConductorDetails";
import { FileUpload } from "./FileUpload";
import { useCreateBusRegistration } from "@/hooks/use-registrations";

// Helper functions for localStorage
const REGISTERED_NUMBERS_KEY = "registeredBusOwnerNumbers";
const FORM_DATA_PREFIX = "busOwnerFormData_";
const CONDUCTOR_VERIFICATION_PREFIX = "conductorVerified_";

const getRegisteredNumbers = (): Set<string> => {
  try {
    const stored = localStorage.getItem(REGISTERED_NUMBERS_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const addRegisteredNumber = (mobile: string) => {
  const numbers = getRegisteredNumbers();
  numbers.add(mobile);
  localStorage.setItem(REGISTERED_NUMBERS_KEY, JSON.stringify([...numbers]));
};

const isNumberRegistered = (mobile: string): boolean => {
  return getRegisteredNumbers().has(mobile);
};

const markConductorVerified = (mobile: string) => {
  try {
    localStorage.setItem(CONDUCTOR_VERIFICATION_PREFIX + mobile, "true");
  } catch (error) {
    console.error("Error marking conductor as verified:", error);
  }
};

const saveFormDataForMobile = (
  mobile: string,
  data: FormData,
  section: number,
) => {
  try {
    const saveData = {
      formData: {
        ...data,
        // Convert File objects to null as they can't be serialized
        permitFile: data.permitFile
          ? { name: data.permitFile.name, size: data.permitFile.size }
          : null,
        insuranceFile: data.insuranceFile
          ? { name: data.insuranceFile.name, size: data.insuranceFile.size }
          : null,
        fitnessFile: data.fitnessFile
          ? { name: data.fitnessFile.name, size: data.fitnessFile.size }
          : null,
        chequeFile: data.chequeFile
          ? { name: data.chequeFile.name, size: data.chequeFile.size }
          : null,
        aadhaarFrontFile: data.aadhaarFrontFile
          ? { name: data.aadhaarFrontFile.name, size: data.aadhaarFrontFile.size }
          : null,
        aadhaarBackFile: data.aadhaarBackFile
          ? { name: data.aadhaarBackFile.name, size: data.aadhaarBackFile.size }
          : null,
        ownerPhotoFile: data.ownerPhotoFile
          ? { name: data.ownerPhotoFile.name, size: data.ownerPhotoFile.size }
          : null,
        conductorAadhaarFrontFile: data.conductorAadhaarFrontFile
          ? {
              name: data.conductorAadhaarFrontFile.name,
              size: data.conductorAadhaarFrontFile.size,
            }
          : null,
        conductorAadhaarBackFile: data.conductorAadhaarBackFile
          ? {
              name: data.conductorAadhaarBackFile.name,
              size: data.conductorAadhaarBackFile.size,
            }
          : null,
        conductorPhotoFile: data.conductorPhotoFile
          ? {
              name: data.conductorPhotoFile.name,
              size: data.conductorPhotoFile.size,
            }
          : null,
      },
      currentSection: section,
      timestamp: Date.now(),
    };
    localStorage.setItem(FORM_DATA_PREFIX + mobile, JSON.stringify(saveData));
  } catch (error) {
    console.error("Error saving form data:", error);
  }
};

const loadFormDataForMobile = (
  mobile: string,
): { formData: FormData | null; currentSection: number } => {
  try {
    const stored = localStorage.getItem(FORM_DATA_PREFIX + mobile);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        formData: parsed.formData,
        currentSection: parsed.currentSection || 1,
      };
    }
  } catch (error) {
    console.error("Error loading form data:", error);
  }
  return { formData: null, currentSection: 1 };
};

const clearFormDataForMobile = (mobile: string) => {
  try {
    localStorage.removeItem(FORM_DATA_PREFIX + mobile);
  } catch (error) {
    console.error("Error clearing form data:", error);
  }
};

interface FormData {
  // Basic Information
  mobile: string;
  email: string;
  mobileOtpVerified: boolean;
  emailOtpVerified: boolean;

  // Bus Details
  district: string;
  busRegistrationNumber: string;
  routeStart: string;
  routeEnd: string;
  routeStops: string[];
  seatingCapacity: string;
  permitNumber: string;
  permitExpiry: string;
  insuranceDetails: string;
  insuranceExpiry: string;
  fitnessDetails: string;
  fitnessExpiry: string;
  permitFile: File | null;
  insuranceFile: File | null;
  fitnessFile: File | null;
  rcFile: File | null;

  // Bank Details
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  bankBranch: string;
  chequeFile: File | null;

  // KYC
  fullName: string;
  ownerAadhaarNumber: string;
  address: string;
  aadhaarFrontFile: File | null;
  aadhaarBackFile: File | null;
  ownerPhotoFile: File | null;

  // Conductor Details
  conductorName: string;
  conductorAadhaarNumber: string;
  conductorMobile: string;
  conductorMobileOtpVerified: boolean;
  conductorAadhaarFrontFile: File | null;
  conductorAadhaarBackFile: File | null;
  conductorPhotoFile: File | null;
}

const SECTIONS = [
  { id: 1, title: "Basic Information", titleHi: "बुनियादी जानकारी" },
  { id: 2, title: "Bus Details", titleHi: "बस विवरण" },
  { id: 3, title: "Bank & Settlement Details", titleHi: "बैंक विवरण" },
  { id: 4, title: "KYC & Compliance", titleHi: "केवाईसी और अनुपालन" },
  { id: 5, title: "Conductor Details", titleHi: "कंडक्टर विवरण" },
];

export function SignupForm() {
  const { mutate: createRegistration, isPending: isSubmitting } = useCreateBusRegistration();
  const [currentSection, setCurrentSection] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    mobile: "",
    email: "",
    mobileOtpVerified: false,
    emailOtpVerified: false,
    district: "Select / चुनें",
    busRegistrationNumber: "",
    routeStart: "Select / चुनें",
    routeEnd: "Select / चुनें",
    routeStops: [],
    seatingCapacity: "",
    orderNo: "",
    permitNumber: "",
    permitExpiry: "",
    insuranceDetails: "",
    insuranceExpiry: "",
    fitnessDetails: "",
    fitnessExpiry: "",
    permitFile: null,
    insuranceFile: null,
    fitnessFile: null,
    rcFile: null,
    accountHolderName: "",
    accountNumber: "",
    ifscCode: "",
    bankName: "",
    bankBranch: "",
    chequeFile: null,
    fullName: "",
    ownerAadhaarNumber: "",
    address: "",
    aadhaarFrontFile: null,
    aadhaarBackFile: null,
    ownerPhotoFile: null,
    conductorName: "",
    conductorAadhaarNumber: "",
    conductorMobile: "",
    conductorMobileOtpVerified: false,
    conductorAadhaarFrontFile: null,
    conductorAadhaarBackFile: null,
    conductorPhotoFile: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);

  const progress = (currentSection / SECTIONS.length) * 100;

  const validateSection = (section: number): boolean => {
    const newErrors: string[] = [];

    switch (section) {
      case 1:
        if (!formData.mobile || formData.mobile.length !== 10) {
          newErrors.push("Please enter a valid 10-digit mobile number");
        }
        if (!formData.mobileOtpVerified) {
          newErrors.push("Please verify your mobile number with OTP");
        }
        if (!formData.email || !formData.email.includes("@")) {
          newErrors.push("Please enter a valid email address");
        }
        if (!formData.emailOtpVerified) {
          newErrors.push("Please verify your email address with OTP");
        }
        break;
      case 2:
        if (!formData.district || formData.district === "Select / चुनें") {
          newErrors.push("Please select district");
        }
        if (!formData.busRegistrationNumber) {
          newErrors.push("Please enter bus registration number");
        }
        if (!formData.routeStart || formData.routeStart === "Select / चुनें") {
          newErrors.push("Please select route start point");
        }
        if (!formData.routeEnd || formData.routeEnd === "Select / चुनें") {
          newErrors.push("Please select route end point");
        }
        if (!formData.seatingCapacity) {
          newErrors.push("Please enter seating capacity");
        }
        if (!formData.permitNumber || !formData.permitExpiry) {
          newErrors.push("Please enter permit details");
        }
        if (!formData.insuranceDetails || !formData.insuranceExpiry) {
          newErrors.push("Please enter insurance details");
        }
        if (!formData.fitnessDetails || !formData.fitnessExpiry) {
          newErrors.push("Please enter fitness certificate details");
        }
        if (!formData.permitFile) {
          newErrors.push("Please upload permit document");
        }
        if (!formData.insuranceFile) {
          newErrors.push("Please upload insurance document");
        }
        if (!formData.fitnessFile) {
          newErrors.push("Please upload fitness certificate");
        }
        if (!formData.rcFile) {
          newErrors.push("Please upload RC document");
        }
        break;
      case 3:
        if (!formData.accountHolderName) {
          newErrors.push("Please enter account holder name");
        }
        if (!formData.accountNumber) {
          newErrors.push("Please enter account number");
        }
        if (!formData.ifscCode) {
          newErrors.push("Please enter IFSC code");
        }
        if (!formData.bankName) {
          newErrors.push("Please enter bank name");
        }
        if (!formData.bankBranch) {
          newErrors.push("Please enter branch name");
        }
        if (!formData.chequeFile) {
          newErrors.push("Please upload cancelled cheque or passbook copy");
        }
        break;
      case 4:
        if (!formData.fullName) {
          newErrors.push("Please enter full name");
        }
        if (!formData.ownerAadhaarNumber || formData.ownerAadhaarNumber.length !== 12) {
          newErrors.push("Please enter a valid 12-digit Aadhaar number");
        }
        if (!formData.address) {
          newErrors.push("Please enter address");
        }
        if (!formData.aadhaarFrontFile) {
          newErrors.push("Please upload Aadhaar front side");
        }
        if (!formData.aadhaarBackFile) {
          newErrors.push("Please upload Aadhaar back side");
        }
        if (!formData.ownerPhotoFile) {
          newErrors.push("Please upload owner photo");
        }
        break;
      case 5:
        if (!formData.conductorName) {
          newErrors.push("Please enter conductor name");
        }
        if (!formData.conductorAadhaarNumber || formData.conductorAadhaarNumber.length !== 12) {
          newErrors.push("Please enter a valid 12-digit Aadhaar number");
        }
        if (
          !formData.conductorMobile ||
          formData.conductorMobile.length !== 10
        ) {
          newErrors.push("Please enter a valid conductor mobile number");
        }
        if (!formData.conductorMobileOtpVerified) {
          newErrors.push("Please verify conductor mobile number with OTP");
        }
        if (!formData.conductorAadhaarFrontFile) {
          newErrors.push("Please upload conductor Aadhaar front side");
        }
        if (!formData.conductorAadhaarBackFile) {
          newErrors.push("Please upload conductor Aadhaar back side");
        }
        if (!formData.conductorPhotoFile) {
          newErrors.push("Please upload conductor photo");
        }
        break;
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    if (validateSection(currentSection)) {
      // Save progress to localStorage
      saveFormDataForMobile(formData.mobile, formData, currentSection);
      setLastSaved(new Date());

      setCurrentSection(currentSection + 1);
      setErrors([]);
    }
  };

  const handleBack = () => {
    if (currentSection > 1) {
      // Don't validate when going back, just save whatever is filled and move back
      saveFormDataForMobile(formData.mobile, formData, currentSection);
      setLastSaved(new Date());

      setCurrentSection(currentSection - 1);
      setErrors([]); // Clear any validation errors
    }
  };

  const handleSubmit = () => {
    if (validateSection(currentSection)) {
      // Show pending verification page immediately (optimistically)
      setSubmitted(true);
      addRegisteredNumber(formData.mobile);
      
      // Send the registration to server
      createRegistration(
        {
          ownerName: formData.fullName,
          mobileNumber: formData.mobile,
          busNumber: formData.busRegistrationNumber,
          routeInfo: `${formData.routeStart} to ${formData.routeEnd}`,
        },
        {
          onSuccess: () => {
            // Mark conductor as verified and clear form data on success
            markConductorVerified(formData.conductorMobile);
            clearFormDataForMobile(formData.mobile);
          },
        },
      );
    }
  };

  // Handler to load previously saved data when OTP is verified
  const handleLoadSavedData = (mobile: string) => {
    const { formData: savedData, currentSection: savedSection } =
      loadFormDataForMobile(mobile);

    if (savedData) {
      // Merge saved data with current form data
      setFormData({
        ...formData,
        ...savedData,
        mobile: mobile, // Keep the current mobile
        mobileOtpVerified: true, // Mark as verified
        emailOtpVerified: savedData.emailOtpVerified || false,
      });

      // Go to the section where user left off
      setCurrentSection(savedSection);
      setDataLoaded(true);

      // Clear the flag after 5 seconds
      setTimeout(() => setDataLoaded(false), 5000);

      // Scroll to form top smoothly
      // scroll will happen via layout effect when `currentSection` changes
    }
  };

  // Save data before page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (formData.mobile && currentSection > 1) {
        saveFormDataForMobile(formData.mobile, formData, currentSection);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [formData, currentSection]);

  // Auto-save form data periodically (every 10 seconds or when data changes)
  useEffect(() => {
    if (!formData.mobile) return; // Don't save until mobile is filled
    
    const autoSaveTimer = setTimeout(() => {
      // Auto-save current data and section to localStorage
      saveFormDataForMobile(formData.mobile, formData, currentSection);
      setLastSaved(new Date());
    }, 10000); // Auto-save every 10 seconds

    return () => clearTimeout(autoSaveTimer);
  }, [formData, currentSection]);

  // Ensure we scroll the form into view after the DOM updates for the new section
  useLayoutEffect(() => {
    const el = document.getElementById("register-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [currentSection, submitted]);

  if (submitted) {
    return (
      <div className="h-auto flex items-center justify-center p-4 bg-slate-50">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-10 max-w-md w-full text-center border border-slate-200 text-slate-800">
          <div className={`w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg ${isSubmitting ? 'animate-pulse' : ''}`}>
            {isSubmitting ? (
              <svg
                className="w-10 h-10 text-white animate-spin"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            ) : (
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
          </div>
          <h2 className="text-3xl font-bold mb-3 text-gray-800">
            {isSubmitting ? "Submitting..." : "Pending Verification"}
          </h2>
          <p className="text-gray-600 mb-4 text-lg">
            {isSubmitting ? "कृपया प्रतीक्षा करें..." : "आपका आवेदन सत्यापन के लिए जमा कर दिया गया है"}
          </p>
          <p className="text-sm text-gray-500 mb-8">
            {isSubmitting ? "आपका फॉर्म सबमिट किया जा रहा है" : "हम 24-48 घंटों में आपके विवरण की समीक्षा करेंगे"}
          </p>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4">
            <p className="text-blue-800 font-bold text-lg">
              Support: +91 7459836736
            </p>
            <p className="text-blue-600 text-sm mt-1">
              Call us if you have any questions regarding your verification.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="py-3 sm:py-6 md:py-8 px-3 sm:px-4 bg-slate-50 w-full"
      id="register-form"
    >
      <div className="w-full max-w-3xl mx-auto">
        {/* Header */}
        <div className="relative overflow-hidden bg-primary rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 mb-3 sm:mb-6 md:mb-8 text-white">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -z-10 w-full h-full opacity-10">
            <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-primary blur-3xl" />
            <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-accent blur-3xl" />
          </div>

          <div className="relative z-10">
            <h1 className="text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-3 font-display font-bold tracking-tight text-white">
              Bus Owner Registration
            </h1>
            <p className="text-white/80 mb-6 text-xs sm:text-sm md:text-base">
              बस मालिक पंजीकरण
            </p>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-xs sm:text-sm font-semibold text-white/90">
                  Progress / प्रगति
                </span>
                <div className="flex items-center gap-3">
                  {lastSaved && (
                    <span className="text-xs bg-white/10 px-2 py-1 rounded-full text-white/70 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                      Saved just now
                    </span>
                  )}
                  <span className="text-xs sm:text-sm font-bold bg-white/20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full backdrop-blur-sm">
                    {Math.round(progress)}%
                  </span>
                </div>
              </div>

              <div className="w-full bg-white/20 rounded-full h-2 sm:h-3 overflow-hidden border border-white/30">
                <div
                  className="bg-white h-2 sm:h-3 rounded-full transition-all duration-500 relative overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                  {/* Gradient animation सिर्फ बड़े स्क्रीन पर */}
                  <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Section Indicators — desktop: all steps, mobile: compact */}
            {/* Mobile compact step indicator */}
            <div className="flex sm:hidden items-center justify-between mt-4 bg-white/15 rounded-xl px-4 py-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white text-primary flex items-center justify-center font-bold text-sm shadow">
                  {currentSection}
                </div>
                <div>
                  <p className="text-white/70 text-[10px] leading-none mb-0.5">Step {currentSection} of {SECTIONS.length}</p>
                  <p className="text-white font-semibold text-sm leading-none">{SECTIONS[currentSection - 1].titleHi}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {SECTIONS.map((s) => (
                  <div
                    key={s.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      s.id === currentSection ? "w-6 bg-white" : s.id < currentSection ? "w-3 bg-white/70" : "w-3 bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop full step indicators */}
            <div className="hidden sm:flex justify-between mt-6 gap-3">
              {SECTIONS.map((section) => (
                <div
                  key={section.id}
                  className={`flex flex-col items-center flex-1 transition-all duration-300 ${
                    section.id === currentSection ? "scale-110" : ""
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 font-bold shadow-lg transition-all duration-300 ${
                      section.id === currentSection
                        ? "bg-white text-primary scale-110 shadow-xl ring-4 ring-white/30"
                        : section.id < currentSection
                          ? "bg-white text-primary"
                          : "bg-white/20 text-white/60 border border-white/30"
                    }`}
                  >
                    {section.id < currentSection ? (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      section.id
                    )}
                  </div>
                  <span className="text-xs text-center font-medium">{section.titleHi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div
          id="form-card"
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 border border-slate-200 relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-200">
              <div className="w-9 h-9 sm:w-12 sm:h-12 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center text-white font-bold text-base sm:text-xl shadow-lg flex-shrink-0">
                {currentSection}
              </div>
              <div>
                <h2 className="text-base sm:text-xl font-bold text-slate-900">
                  {SECTIONS[currentSection - 1].title}
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  {SECTIONS[currentSection - 1].titleHi}
                </p>
              </div>
            </div>

            {/* Error Messages */}
            {errors.length > 0 && (
              <div className="mb-6 bg-red-50 border border-red-300 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="flex-1">
                    <h3 className="text-sm text-red-800 mb-1">
                      Please fix the following errors:
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                      {errors.map((error, index) => (
                        <li key={index} className="text-sm text-red-700">
                          {error}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Data Loaded Banner */}
            {dataLoaded && (
              <div className="mb-6 bg-green-50 border border-green-300 rounded-lg p-4 animate-in fade-in-50 duration-300">
                <div className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="flex-1">
                    <h3 className="text-sm text-green-800 font-medium">
                      पिछला पंजीकरण लोड हो गया! | Previous registration restored
                    </h3>
                    <p className="text-xs text-green-700 mt-1">
                      आपके सभी डेटा को लोड कर दिया गया है। आप पिछले अनुभाग को edit करने के लिए Back button दबाएं।
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div id="form-content">
              {/* Form sections will be rendered here */}
              {currentSection === 1 && (
                <BasicInformation
                  key="section-1"
                  mobile={formData.mobile}
                  email={formData.email}
                  mobileOtpVerified={formData.mobileOtpVerified}
                  emailOtpVerified={formData.emailOtpVerified}
                  onMobileChange={(value) =>
                    setFormData({ ...formData, mobile: value })
                  }
                  onEmailChange={(value) =>
                    setFormData({ ...formData, email: value })
                  }
                  onMobileOtpVerified={() =>
                    setFormData({ ...formData, mobileOtpVerified: true })
                  }
                  onEmailOtpVerified={() =>
                    setFormData({ ...formData, emailOtpVerified: true })
                  }
                  onAlreadyRegistered={() => {
                    setSubmitted(true);
                  }}
                  onLoadSavedData={handleLoadSavedData}
                />
              )}

              {currentSection === 2 && (
                <div key="section-2" className="space-y-6">
                  <BusDetails
                    district={formData.district}
                    busRegistrationNumber={formData.busRegistrationNumber}
                    routeStart={formData.routeStart}
                    routeEnd={formData.routeEnd}
                    seatingCapacity={formData.seatingCapacity}
                    permitNumber={formData.permitNumber}
                    permitExpiry={formData.permitExpiry}
                    insuranceDetails={formData.insuranceDetails}
                    insuranceExpiry={formData.insuranceExpiry}
                    fitnessDetails={formData.fitnessDetails}
                    fitnessExpiry={formData.fitnessExpiry}
                    onDistrictChange={(value) =>
                      setFormData({ ...formData, district: value })
                    }
                    onBusRegistrationChange={(value) =>
                      setFormData({ ...formData, busRegistrationNumber: value })
                    }
                    onRouteStartChange={(value) =>
                      setFormData({ ...formData, routeStart: value })
                    }
                    onRouteEndChange={(value) =>
                      setFormData({ ...formData, routeEnd: value })
                    }
                    onSeatingCapacityChange={(value) =>
                      setFormData({ ...formData, seatingCapacity: value })
                    }
                    onPermitNumberChange={(value) =>
                      setFormData({ ...formData, permitNumber: value })
                    }
                    onPermitExpiryChange={(value) =>
                      setFormData({ ...formData, permitExpiry: value })
                    }
                    onInsuranceDetailsChange={(value) =>
                      setFormData({ ...formData, insuranceDetails: value })
                    }
                    onInsuranceExpiryChange={(value) =>
                      setFormData({ ...formData, insuranceExpiry: value })
                    }
                    onFitnessDetailsChange={(value) =>
                      setFormData({ ...formData, fitnessDetails: value })
                    }
                    onFitnessExpiryChange={(value) =>
                      setFormData({ ...formData, fitnessExpiry: value })
                    }
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <FileUpload
                      label="Upload Permit"
                      labelHi="परमिट अपलोड करें"
                      file={formData.permitFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, permitFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <FileUpload
                      label="Upload Insurance"
                      labelHi="बीमा अपलोड करें"
                      file={formData.insuranceFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, insuranceFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <FileUpload
                      label="Upload Fitness Certificate"
                      labelHi="फिटनेस प्रमाणपत्र अपलोड करें"
                      file={formData.fitnessFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, fitnessFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <FileUpload
                      label="Upload RC (Registration Certificate)"
                      labelHi="आरसी (पंजीकरण प्रमाणपत्र) अपलोड करें"
                      file={formData.rcFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, rcFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                  </div>
                </div>
              )}

              {currentSection === 3 && (
                <div key="section-3" className="space-y-6">
                  <BankDetails
                    accountHolderName={formData.accountHolderName}
                    accountNumber={formData.accountNumber}
                    ifscCode={formData.ifscCode}
                    bankName={formData.bankName}
                    bankBranch={formData.bankBranch}
                    onAccountHolderNameChange={(value) =>
                      setFormData({ ...formData, accountHolderName: value })
                    }
                    onAccountNumberChange={(value) =>
                      setFormData({ ...formData, accountNumber: value })
                    }
                    onIfscCodeChange={(value) =>
                      setFormData({ ...formData, ifscCode: value })
                    }
                    onBankNameChange={(value) =>
                      setFormData({ ...formData, bankName: value })
                    }
                    onBankBranchChange={(value) =>
                      setFormData({ ...formData, bankBranch: value })
                    }
                  />

                  <FileUpload
                    label="Upload Cancelled Cheque / Passbook Copy"
                    labelHi="कैंसिल चेक / पासबुक कॉपी अपलोड करें"
                    file={formData.chequeFile}
                    onFileChange={(file) =>
                      setFormData({ ...formData, chequeFile: file })
                    }
                    accept="image/*,.pdf"
                    required
                  />
                </div>
              )}

              {currentSection === 4 && (
                <div key="section-4" className="space-y-6">
                  <KYCCompliance
                    fullName={formData.fullName}
                    ownerAadhaarNumber={formData.ownerAadhaarNumber}
                    address={formData.address}
                    onFullNameChange={(value) =>
                      setFormData({ ...formData, fullName: value })
                    }
                    onOwnerAadhaarNumberChange={(value) =>
                      setFormData({ ...formData, ownerAadhaarNumber: value })
                    }
                    onAddressChange={(value) =>
                      setFormData({ ...formData, address: value })
                    }
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <FileUpload
                      label="Upload Aadhaar Card (Front)"
                      labelHi="आधार कार्ड (सामने) अपलोड करें"
                      file={formData.aadhaarFrontFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, aadhaarFrontFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <FileUpload
                      label="Upload Aadhaar Card (Back)"
                      labelHi="आधार कार्ड (पिछला) अपलोड करें"
                      file={formData.aadhaarBackFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, aadhaarBackFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <div className="md:col-span-2">
                      <FileUpload
                        label="Owner Photo"
                        labelHi="मालिक की फोटो"
                        file={formData.ownerPhotoFile}
                        onFileChange={(file) =>
                          setFormData({ ...formData, ownerPhotoFile: file })
                        }
                        accept="image/*"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentSection === 5 && (
                <div key="section-5" className="space-y-6">
                  <ConductorDetails
                    conductorName={formData.conductorName}
                    conductorAadhaarNumber={formData.conductorAadhaarNumber}
                    conductorMobile={formData.conductorMobile}
                    conductorMobileOtpVerified={
                      formData.conductorMobileOtpVerified
                    }
                    onConductorNameChange={(value) =>
                      setFormData({ ...formData, conductorName: value })
                    }
                    onConductorAadhaarNumberChange={(value) =>
                      setFormData({ ...formData, conductorAadhaarNumber: value })
                    }
                    onConductorMobileChange={(value) =>
                      setFormData({ ...formData, conductorMobile: value })
                    }
                    onConductorMobileOtpVerified={() =>
                      setFormData({
                        ...formData,
                        conductorMobileOtpVerified: true,
                      })
                    }
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <FileUpload
                      label="Conductor Aadhaar (Front)"
                      labelHi="कंडक्टर आधार (सामने)"
                      file={formData.conductorAadhaarFrontFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, conductorAadhaarFrontFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <FileUpload
                      label="Conductor Aadhaar (Back)"
                      labelHi="कंडक्टर आधार (पिछला)"
                      file={formData.conductorAadhaarBackFile}
                      onFileChange={(file) =>
                        setFormData({ ...formData, conductorAadhaarBackFile: file })
                      }
                      accept="image/*,.pdf"
                      required
                    />
                    <div className="md:col-span-2">
                      <FileUpload
                        label="Conductor Photo"
                        labelHi="कंडक्टर फोटो"
                        file={formData.conductorPhotoFile}
                        onFileChange={(file) =>
                          setFormData({ ...formData, conductorPhotoFile: file })
                        }
                        accept="image/*"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-3 mt-6 sm:mt-10 pt-4 sm:pt-6 border-t border-slate-200">
                <button
                  onClick={handleBack}
                  disabled={currentSection === 1 || isSubmitting}
                  className={`flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl font-bold transition-all duration-300 ${
                    currentSection === 1 || isSubmitting
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 active:scale-95"
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back / पीछे
                </button>

                {currentSection < SECTIONS.length ? (
                  <button
                    onClick={handleNext}
                    disabled={
                      (currentSection === 1 &&
                        (!formData.mobileOtpVerified ||
                          !formData.emailOtpVerified)) ||
                      isSubmitting
                    }
                    className={`flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl font-bold shadow-lg transition-all duration-300 ${
                      (currentSection === 1 &&
                        (!formData.mobileOtpVerified ||
                          !formData.emailOtpVerified)) ||
                      isSubmitting
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : "bg-primary text-white shadow-primary/30 hover:bg-primary/90 active:scale-95"
                    }`}
                  >
                    Save & Continue / सहेजें और जारी रखें
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`flex items-center justify-center gap-2 px-10 py-3.5 sm:py-3 rounded-xl font-bold shadow-lg transition-all duration-300 ${
                      isSubmitting
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : "bg-accent text-white shadow-accent/30 hover:bg-accent/90 active:scale-95"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="w-5 h-5 animate-spin"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                          />
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>Submit / जमा करें</>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-8 bg-white/60 backdrop-blur-md rounded-xl sm:rounded-2xl p-6 border border-white/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Need help? / मदद चाहिए?
              </h3>
              <p className="text-sm text-slate-600">
                Contact our support team for assistance
              </p>
            </div>
          </div>
          <a
            href="tel:+917459836736"
            className="px-6 py-2 bg-white text-primary border border-primary/20 rounded-full font-bold hover:bg-primary hover:text-white transition-all duration-300"
          >
            +91 7459836736
          </a>
        </div>
      </div>
    </div>
  );
}
