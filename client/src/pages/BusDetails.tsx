interface BusDetailsProps {
  district: string;
  busRegistrationNumber: string;
  routeStart: string;
  routeEnd: string;
  seatingCapacity: string;
  permitNumber: string;
  permitExpiry: string;
  insuranceDetails: string;
  insuranceExpiry: string;
  fitnessDetails: string;
  fitnessExpiry: string;
  onDistrictChange: (value: string) => void;
  onBusRegistrationChange: (value: string) => void;
  onRouteStartChange: (value: string) => void;
  onRouteEndChange: (value: string) => void;
  onSeatingCapacityChange: (value: string) => void;
  onPermitNumberChange: (value: string) => void;
  onPermitExpiryChange: (value: string) => void;
  onInsuranceDetailsChange: (value: string) => void;
  onInsuranceExpiryChange: (value: string) => void;
  onFitnessDetailsChange: (value: string) => void;
  onFitnessExpiryChange: (value: string) => void;
}

const DISTRICTS = [
  'Select / चुनें',
  'Satna / सतना',
];

const ROUTE_START_POINTS = [
  'Select / चुनें',
  'Nagod / नगोद',
  'Kothi / कोठी',
  'Maihar / मैहर',
  'Amarpatan / अमरपाटन',
];

const ROUTE_END_POINTS = [
  'Select / चुनें',
  'Satna / सतना',
];

export function BusDetails({
  district,
  busRegistrationNumber,
  routeStart,
  routeEnd,
  seatingCapacity,
  permitNumber,
  permitExpiry,
  insuranceDetails,
  insuranceExpiry,
  fitnessDetails,
  fitnessExpiry,
  onDistrictChange,
  onBusRegistrationChange,
  onRouteStartChange,
  onRouteEndChange,
  onSeatingCapacityChange,
  onPermitNumberChange,
  onPermitExpiryChange,
  onInsuranceDetailsChange,
  onInsuranceExpiryChange,
  onFitnessDetailsChange,
  onFitnessExpiryChange,
}: BusDetailsProps) {
  return (
    <div className="space-y-6">
      {/* District */}
      <div>
        <label className="block text-sm mb-2">
          District / जिला <span className="text-red-500">*</span>
        </label>
        <select
          value={district}
          onChange={(e) => onDistrictChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {DISTRICTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Bus Registration Number */}
      <div>
        <label className="block text-sm mb-2">
          Bus Registration Number / बस पंजीकरण संख्या <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={busRegistrationNumber}
          onChange={(e) => {
            // Only allow alphanumeric characters (no spaces or special characters)
            const value = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
            onBusRegistrationChange(value);
          }}
          placeholder="MH12AB1234"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Route */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">
            Route Start Point / मार्ग प्रारंभ बिंदु <span className="text-red-500">*</span>
          </label>
          <select
            value={routeStart}
            onChange={(e) => onRouteStartChange(e.target.value)}
            disabled={district === "Select / चुनें"}
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              district === "Select / चुनें" ? "opacity-50 cursor-not-allowed bg-gray-50" : ""
            }`}
          >
            {ROUTE_START_POINTS.map((route) => (
              <option key={route} value={route}>
                {route}
              </option>
            ))}
          </select>
          {district === "Select / चुनें" && (
            <p className="text-sm text-amber-600 mt-1">Please select district first</p>
          )}
        </div>

        <div>
          <label className="block text-sm mb-2">
            Route End Point / मार्ग अंतिम बिंदु <span className="text-red-500">*</span>
          </label>
          <select
            value={routeEnd}
            onChange={(e) => onRouteEndChange(e.target.value)}
            disabled={district === "Select / चुनें"}
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              district === "Select / चुनें" ? "opacity-50 cursor-not-allowed bg-gray-50" : ""
            }`}
          >
            {ROUTE_END_POINTS.map((route) => (
              <option key={route} value={route}>
                {route}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Seating Capacity */}
      <div>
        <label className="block text-sm mb-2">
          Seating Capacity / बैठने की क्षमता <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          value={seatingCapacity}
          onChange={(e) => onSeatingCapacityChange(e.target.value)}
          placeholder="40"
          min="1"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Permit Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">
            Permit Number / परमिट नंबर <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={permitNumber}
            onChange={(e) => onPermitNumberChange(e.target.value.toUpperCase())}
            placeholder="Enter permit number"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Permit Expiry Date / परमिट समाप्ति तिथि <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={permitExpiry}
            onChange={(e) => onPermitExpiryChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Insurance Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">
            Insurance Details / बीमा विवरण <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={insuranceDetails}
            onChange={(e) => onInsuranceDetailsChange(e.target.value.toUpperCase())}
            placeholder="Insurance policy number"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Insurance Expiry Date / बीमा समाप्ति तिथि <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={insuranceExpiry}
            onChange={(e) => onInsuranceExpiryChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Fitness Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">
            Fitness Certificate Number / फिटनेस प्रमाणपत्र संख्या <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={fitnessDetails}
            onChange={(e) => onFitnessDetailsChange(e.target.value.toUpperCase())}
            placeholder="Fitness certificate number"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Fitness Expiry Date / फिटनेस समाप्ति तिथि <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={fitnessExpiry}
            onChange={(e) => onFitnessExpiryChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
