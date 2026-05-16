/**
 * Phone Service
 *
 * This service handles phone number validation and data enrichment.
 * It interacts with:
 * 1. Veriphone API: To validate phone numbers and get carrier/location details.
 * 2. RestCountries API: To fetch additional country information (e.g., timezones).
 */

// API Key for Veriphone service
const VERIPHONE_API_KEY = import.meta.env.VITE_VERIPHONE_API_KEY;

/**
 * Validates phone number and adds country data.
 * @param {string} phoneNumber
 * @returns {Promise<Object>} Enhanced validation result.
 */
export const validatePhoneNumber = async (phoneNumber) => {
  const encodedPhone = encodeURIComponent(phoneNumber);

  // 1. Validate with Veriphone
  const response = await fetch(
    `https://api.veriphone.io/v2/verify?phone=${encodedPhone}&key=${VERIPHONE_API_KEY}`,
  );

  const data = await response.json();

  if (!response.ok || data.status !== "success") {
    throw new Error(data.error || "Validation failed");
  }

  if (!data.phone_valid) {
    throw new Error("Phone number is invalid.");
  }

  let enhancedData = { ...data };

  // 2. Enrich with Timezone data
  if (data.country_code) {
    try {
      const countryRes = await fetch(
        `https://restcountries.com/v3.1/alpha/${data.country_code}`,
      );
      if (countryRes.ok) {
        const countryData = await countryRes.json();
        if (Array.isArray(countryData) && countryData.length > 0) {
          enhancedData.timezones = countryData[0].timezones;
        }
      }
    } catch (tzError) {
      console.error("Failed to fetch timezone:", tzError);
      // Continue without timezone if fetch fails
    }
  }

  return enhancedData;
};
