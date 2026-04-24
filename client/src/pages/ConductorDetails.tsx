import { useState, useEffect } from "react";
import { Check, AlertCircle, FileCheck } from "lucide-react";

interface ConductorDetailsProps {
  conductorName: string;
  conductorAadhaarNumber: string;
  conductorMobile: string;
  conductorMobileOtpVerified: boolean;
  onConductorNameChange: (value: string) => void;
  onConductorAadhaarNumberChange: (value: string) => void;
  onConductorMobileChange: (value: string) => void;
  onConductorMobileOtpVerified: () => void;
}

const CONDUCTOR_VERIFICATION_PREFIX = "conductorVerified_";

const isConductorVerified = (mobile: string): boolean => {
  try {
    const stored = localStorage.getItem(CONDUCTOR_VERIFICATION_PREFIX + mobile);
    return stored === "true";
  } catch {
    return false;
  }
};

export function ConductorDetails({
  conductorName,
  conductorAadhaarNumber,
  conductorMobile,
  conductorMobileOtpVerified,
  onConductorNameChange,
  onConductorAadhaarNumberChange,
  onConductorMobileChange,
  onConductorMobileOtpVerified,
}: ConductorDetailsProps) {
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resendAvailable, setResendAvailable] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [conductorAlreadyVerified, setConductorAlreadyVerified] = useState(false);

  const handleSendOtp = () => {
    if (conductorMobile.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setShowOtp(true);
    setResendAvailable(false);
    setCountdown(30);
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      onConductorMobileOtpVerified();
      const isVerified = isConductorVerified(conductorMobile);
      setConductorAlreadyVerified(isVerified);
      setShowOtp(false);
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0 && showOtp && !conductorMobileOtpVerified) {
      setResendAvailable(true);
    }
    return () => clearTimeout(timer);
  }, [countdown, showOtp, conductorMobileOtpVerified]);

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm mb-2">
          Mobile Number / मोबाइल नंबर <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="tel"
            value={conductorMobile}
            onChange={(e) =>
              onConductorMobileChange(
                e.target.value.replace(/\D/g, "").slice(0, 10)
              )
            }
            placeholder="Enter 10-digit mobile number"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={showOtp || conductorMobileOtpVerified}
          />
          {!conductorMobileOtpVerified && !resendAvailable && (
            <button
              onClick={handleSendOtp}
              disabled={countdown > 0}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors disabled:opacity-50"
            >
              {countdown > 0 ? `Resend in ${countdown}s` : "Send OTP"}
            </button>
          )}
          {!conductorMobileOtpVerified && resendAvailable && (
            <button
              onClick={handleSendOtp}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium transition-colors"
            >
              Resend OTP
            </button>
          )}
          {conductorMobileOtpVerified && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg border border-green-300">
              <Check className="w-5 h-5" />
              <span className="text-sm font-semibold">Mobile Verified</span>
            </div>
          )}
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      {showOtp && !conductorMobileOtpVerified && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <label className="block text-sm mb-2 font-medium">
            Enter OTP / OTP दर्ज करें
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Enter 6-digit OTP"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleVerifyOtp}
              className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Verify
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">OTP sent to {conductorMobile}</p>
        </div>
      )}

      {conductorMobileOtpVerified && conductorAlreadyVerified && (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <FileCheck className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-green-900">Conductor Already Verified</h3>
              <p className="text-sm text-green-700">कंडक्टर पहले से सत्यापित है</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded-lg p-4 border border-green-100">
              <p className="text-xs text-gray-500 mb-1">Conductor Name</p>
              <p className="font-semibold text-gray-800">{conductorName || "N/A"}</p>
              <p className="text-xs text-gray-400 mt-1">कंडक्टर का नाम</p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-green-100">
              <p className="text-xs text-gray-500 mb-1">Aadhaar Number</p>
              <p className="font-semibold text-gray-800">
                {conductorAadhaarNumber ? `****${conductorAadhaarNumber.slice(-4)}` : "N/A"}
              </p>
              <p className="text-xs text-gray-400 mt-1">आधार नंबर</p>
            </div>
          </div>

          <div className="mt-4 bg-white rounded-lg p-4 border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Verification Status</p>
                <p className="font-semibold text-green-700 flex items-center gap-2 mt-1">
                  <Check className="w-4 h-4" /> All Documents Verified
                </p>
              </div>
              <div className="text-2xl">✓</div>
            </div>
          </div>

          <p className="text-xs text-green-600 mt-4 italic">
            Note: Edit is disabled as conductor is already verified.
          </p>
        </div>
      )}

      {conductorMobileOtpVerified && !conductorAlreadyVerified && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-900">Please Fill Conductor Details</p>
              <p className="text-sm text-amber-800 mt-1">कंडक्टर विवरण भरें</p>
            </div>
          </div>
        </div>
      )}

      <fieldset disabled={!conductorMobileOtpVerified} className="space-y-6">
        <div>
          <label className="block text-sm mb-2">
            Conductor Name / कंडक्टर का नाम <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={conductorName}
            onChange={(e) =>
              onConductorNameChange(
                e.target.value.replace(/[^A-Za-z\s]/g, "").toUpperCase()
              )
            }
            placeholder="Enter conductor name"
            disabled={conductorAlreadyVerified}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Conductor Aadhaar Number / कंडक्टर आधार नंबर <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={conductorAadhaarNumber}
            onChange={(e) =>
              onConductorAadhaarNumberChange(
                e.target.value.replace(/\D/g, "").slice(0, 12)
              )
            }
            placeholder="Enter 12-digit Aadhaar number"
            maxLength={12}
            disabled={conductorAlreadyVerified}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
          />
        </div>
      </fieldset>
    </div>
  );
}
