interface KYCComplianceProps {
  fullName: string;
  ownerAadhaarNumber: string;
  address: string;
  onFullNameChange: (value: string) => void;
  onOwnerAadhaarNumberChange: (value: string) => void;
  onAddressChange: (value: string) => void;
}

export function KYCCompliance({
  fullName,
  ownerAadhaarNumber,
  address,
  onFullNameChange,
  onOwnerAadhaarNumberChange,
  onAddressChange,
}: KYCComplianceProps) {
  return (
    <div className="space-y-6">
      {/* Full Name */}
      <div>
        <label className="block text-sm mb-2">
          Full Name / पूरा नाम <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => onFullNameChange(e.target.value.replace(/[^A-Za-z\s]/g, "").toUpperCase())}
          placeholder="Enter full name as per Aadhaar"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Aadhaar Number */}
      <div>
        <label className="block text-sm mb-2">
          Aadhaar Number / आधार नंबर <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={ownerAadhaarNumber}
          onChange={(e) => onOwnerAadhaarNumberChange(e.target.value.replace(/\D/g, "").slice(0, 12))}
          placeholder="Enter 12-digit Aadhaar number"
          maxLength={12}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Address */}
      <div>
        <label className="block text-sm mb-2">
          Address / पता <span className="text-red-500">*</span>
        </label>
        <textarea
          value={address}
          onChange={(e) => onAddressChange(e.target.value.toUpperCase())}
          placeholder="Enter complete address"
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>
    </div>
  );
}