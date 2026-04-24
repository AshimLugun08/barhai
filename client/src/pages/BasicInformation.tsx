import { useState, useEffect } from "react";
import { Check } from "lucide-react";

interface BasicInformationProps {
  mobile: string;
  email: string;
  mobileOtpVerified: boolean;
  emailOtpVerified: boolean;
  onMobileChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onMobileOtpVerified: () => void;
  onEmailOtpVerified: () => void;
  onAlreadyRegistered: () => void;
  onLoadSavedData: (mobile: string) => void;
}

const FORM_DATA_PREFIX = "busOwnerFormData_";
const REGISTERED_NUMBERS_KEY = "registeredBusOwnerNumbers";

const getRegisteredNumbers = (): Set<string> => {
  try {
    const stored = localStorage.getItem(REGISTERED_NUMBERS_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const isNumberRegistered = (mobile: string): boolean => {
  return getRegisteredNumbers().has(mobile);
};

const loadFormDataForMobile = (
  mobile: string,
): { exists: boolean } => {
  try {
    const stored = localStorage.getItem(FORM_DATA_PREFIX + mobile);
    if (stored) {
      return { exists: true };
    }
  } catch (error) {
    console.error("Error loading form data:", error);
  }
  return { exists: false };
};

export function BasicInformation({
  mobile,
  email,
  mobileOtpVerified,
  emailOtpVerified,
  onMobileChange,
  onEmailChange,
  onMobileOtpVerified,
  onEmailOtpVerified,
  onAlreadyRegistered,
  onLoadSavedData,
}: BasicInformationProps) {
  const [showMobileOtp, setShowMobileOtp] = useState(false);
  const [showEmailOtp, setShowEmailOtp] = useState(false);
  const [mobileOtp, setMobileOtp] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [error, setError] = useState("");
  const [mobileResendAvailable, setMobileResendAvailable] = useState(false);
  const [emailResendAvailable, setEmailResendAvailable] = useState(false);
  const [mobileCountdown, setMobileCountdown] = useState(0);
  const [emailCountdown, setEmailCountdown] = useState(0);

  const handleSendMobileOtp = () => {
    if (mobile.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setShowMobileOtp(true);
    setMobileResendAvailable(false);
    setMobileCountdown(30);
  };

  const handleVerifyMobileOtp = () => {
    if (mobileOtp.length === 6) {
      // Check if this number is already registered
      if (isNumberRegistered(mobile)) {
        onAlreadyRegistered();
        return;
      }

      // Check if saved data exists for this number
      const { exists } = loadFormDataForMobile(mobile);
      
      onMobileOtpVerified();
      setShowMobileOtp(false);
      
      // If saved data exists, load it automatically (no dialog)
      if (exists) {
        onLoadSavedData(mobile);
      }
    }
  };

  const handleSendEmailOtp = () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    setShowEmailOtp(true);
    setEmailResendAvailable(false);
    setEmailCountdown(30);
  };

  const handleVerifyEmailOtp = () => {
    if (emailOtp.length === 6) {
      onEmailOtpVerified();
      setShowEmailOtp(false);
    }
  };

  // Mobile Countdown effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (mobileCountdown > 0) {
      timer = setTimeout(() => setMobileCountdown(mobileCountdown - 1), 1000);
    } else if (mobileCountdown === 0 && showMobileOtp && !mobileOtpVerified) {
      setMobileResendAvailable(true);
    }
    return () => clearTimeout(timer);
  }, [mobileCountdown, showMobileOtp, mobileOtpVerified]);

  // Email Countdown effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (emailCountdown > 0) {
      timer = setTimeout(() => setEmailCountdown(emailCountdown - 1), 1000);
    } else if (emailCountdown === 0 && showEmailOtp && !emailOtpVerified) {
      setEmailResendAvailable(true);
    }
    return () => clearTimeout(timer);
  }, [emailCountdown, showEmailOtp, emailOtpVerified]);

  return (
    <div className="flex flex-col space-y-5">
      {/* Mobile Number */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Mobile Number / मोबाइल नंबर <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="tel"
            inputMode="numeric"
            value={mobile}
            onChange={(e) =>
              onMobileChange(e.target.value.replace(/\D/g, "").slice(0, 10))
            }
            placeholder="Enter 10-digit mobile number"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
            disabled={showMobileOtp || mobileOtpVerified}
          />
          {mobileOtpVerified ? (
            <div className="flex items-center gap-2 px-4 py-2.5 bg-green-50 text-green-700 rounded-lg border border-green-200">
              <Check className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm font-medium">Mobile Verified</span>
            </div>
          ) : mobileResendAvailable ? (
            <button
              onClick={handleSendMobileOtp}
              className="px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium transition-colors"
            >
              Resend OTP
            </button>
          ) : (
            <button
              onClick={handleSendMobileOtp}
              disabled={mobileCountdown > 0}
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors disabled:opacity-50"
            >
              {mobileCountdown > 0
                ? `Resend in ${mobileCountdown}s`
                : "Send OTP / OTP भेजें"}
            </button>
          )}
        </div>
        {error && !mobileOtpVerified && (
          <p className="text-red-500 text-sm mt-1">{error}</p>
        )}
      </div>

      {/* Mobile OTP Input */}
      {showMobileOtp && !mobileOtpVerified && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <label className="block text-sm mb-2 font-medium">
            Enter Mobile OTP / OTP दर्ज करें
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={mobileOtp}
              onChange={(e) =>
                setMobileOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="6-digit OTP"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
            />
            <button
              onClick={handleVerifyMobileOtp}
              className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Verify
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">OTP sent to +91 {mobile}</p>
        </div>
      )}

      {/* Email — shown only after mobile verified */}
      {mobileOtpVerified && (
        <div>
          <label className="block text-sm font-medium mb-2">
            Email ID <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              inputMode="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="example@email.com"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              disabled={showEmailOtp || emailOtpVerified}
            />
            {emailOtpVerified ? (
              <div className="flex items-center gap-2 px-4 py-2.5 bg-green-50 text-green-700 rounded-lg border border-green-200">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm font-medium">Email Verified</span>
              </div>
            ) : emailResendAvailable ? (
              <button
                onClick={handleSendEmailOtp}
                className="px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium transition-colors"
              >
                Resend OTP
              </button>
            ) : (
              <button
                onClick={handleSendEmailOtp}
                disabled={emailCountdown > 0}
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors disabled:opacity-50"
              >
                {emailCountdown > 0
                  ? `Resend in ${emailCountdown}s`
                  : "Send OTP / OTP भेजें"}
              </button>
            )}
          </div>
          {error && !emailOtpVerified && (
            <p className="text-red-500 text-sm mt-1">{error}</p>
          )}
        </div>
      )}

            {/* Email OTP Input */}
      {showEmailOtp && !emailOtpVerified && mobileOtpVerified && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <label className="block text-sm mb-2 font-medium">
            Enter Email OTP / ईमेल OTP दर्ज करें
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={emailOtp}
              onChange={(e) =>
                setEmailOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="6-digit OTP"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
            />
            <button
              onClick={handleVerifyEmailOtp}
              className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Verify
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">OTP sent to {email}</p>
        </div>
      )}
    </div>
  );
}
