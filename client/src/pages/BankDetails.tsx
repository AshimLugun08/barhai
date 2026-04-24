import { useState, useEffect } from 'react';

interface BankDetailsProps {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  bankBranch: string;
  onAccountHolderNameChange: (value: string) => void;
  onAccountNumberChange: (value: string) => void;
  onIfscCodeChange: (value: string) => void;
  onBankNameChange: (value: string) => void;
  onBankBranchChange: (value: string) => void;
}

// Free IFSC lookup using Razorpay API
const fetchBankDetails = async (ifscCode: string) => {
  try {
    const response = await fetch(`https://ifsc.razorpay.com/${ifscCode}`);
    if (!response.ok) {
      throw new Error("Invalid IFSC or API error");
    }
    const data = await response.json();

    // Razorpay API returns BANK and BRANCH in uppercase
    return {
      bank: data.BANK || "",
      branch: data.BRANCH || "",
    };
  } catch (error) {
    console.error("Error fetching bank details:", error);
    return {
      bank: "",
      branch: "",
    };
  }
};

export function BankDetails({
  accountHolderName,
  accountNumber,
  ifscCode,
  bankName,
  bankBranch,
  onAccountHolderNameChange,
  onAccountNumberChange,
  onIfscCodeChange,
  onBankNameChange,
  onBankBranchChange,
}: BankDetailsProps) {
  const [ifscError, setIfscError] = useState('');
  const [isLoadingBankDetails, setIsLoadingBankDetails] = useState(false);

  const validateIfsc = (value: string) => {
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (value && !ifscRegex.test(value)) {
      setIfscError('Invalid IFSC code format');
      return false;
    } else {
      setIfscError('');
      return true;
    }
  };

  // Fetch bank details when IFSC code is valid
  useEffect(() => {
    const fetchDetails = async () => {
      if (ifscCode.length === 11 && validateIfsc(ifscCode)) {
        setIsLoadingBankDetails(true);
        try {
          const details = await fetchBankDetails(ifscCode);
          // Auto-fill but still editable
          onBankNameChange(details.bank);
          onBankBranchChange(details.branch);
        } catch (error) {
          console.error('Error fetching bank details:', error);
        } finally {
          setIsLoadingBankDetails(false);
        }
      }
    };

    fetchDetails();
  }, [ifscCode]);

  return (
    <div className="space-y-6">
      {/* Account Holder Name */}
      <div>
        <label className="block text-sm mb-2">
          Account Holder Name / खाताधारक का नाम <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={accountHolderName}
          onChange={(e) => onAccountHolderNameChange(e.target.value.replace(/[^A-Za-z\s]/g, "").toUpperCase())}
          placeholder="Enter account holder name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Account Number */}
      <div>
        <label className="block text-sm mb-2">
          Account Number / खाता संख्या <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={accountNumber}
          onChange={(e) => onAccountNumberChange(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter account number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* IFSC Code */}
      <div>
        <label className="block text-sm mb-2">
          IFSC Code <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={ifscCode}
            onChange={(e) => {
              const value = e.target.value.toUpperCase();
              onIfscCodeChange(value);
              validateIfsc(value);
            }}
            placeholder="SBIN0001234"
            maxLength={11}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {isLoadingBankDetails && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
          )}
        </div>
        {ifscError && <p className="text-red-500 text-sm mt-1">{ifscError}</p>}
        {!ifscError && ifscCode.length === 11 && (
          <p className="text-green-600 text-sm mt-1">✓ IFSC code verified</p>
        )}
      </div>

      {/* Bank Name & Branch */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">
            Bank Name / बैंक का नाम <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={bankName}
            onChange={(e) => onBankNameChange(e.target.value)}
            placeholder="Enter bank name "
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Branch / शाखा <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={bankBranch}
            onChange={(e) => onBankBranchChange(e.target.value)}
            placeholder="Auto-filled from IFSC (editable)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50"
          />
        </div>
      </div>
    </div>
  );
}
