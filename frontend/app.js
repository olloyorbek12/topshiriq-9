const API_URL = "http://localhost:5000";
const apiLabel = document.getElementById("apiUrlLabel");
const verifyResult = document.getElementById("verifyResult");
const historyResult = document.getElementById("historyResult");

apiLabel.innerText = API_URL;

async function parseResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Xatolik yuz berdi");
  }
  return data;
}

function showError(element, message) {
  element.innerText = `Xatolik: ${message}`;
  element.style.color = "#b00020";
}

function showSuccess(element, message) {
  element.innerText = message;
  element.style.color = "#166534";
}

document.getElementById("verifyForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const propertyId = document.getElementById("verifyPropertyId").value.trim();
  const ownerAddress = document.getElementById("verifyOwnerAddress").value.trim();

  verifyResult.innerText = "Tekshirilmoqda...";
  verifyResult.style.color = "#334e68";

  try {
    const response = await fetch(`${API_URL}/property/${propertyId}/verify/${ownerAddress}`);
    const data = await parseResponse(response);
    showSuccess(
      verifyResult,
      data.isOwner ? "Natija: bu manzil mulk egasi." : "Natija: bu manzil mulk egasi emas."
    );
  } catch (error) {
    showError(verifyResult, error.message);
  }
});

document.getElementById("historyForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const propertyId = document.getElementById("historyPropertyId").value.trim();

  historyResult.style.color = "#e4edf5";
  historyResult.innerText = "Tarix yuklanmoqda...";

  try {
    const response = await fetch(`${API_URL}/property/${propertyId}/history`);
    const data = await parseResponse(response);
    historyResult.innerText = JSON.stringify(data.history, null, 2);
  } catch (error) {
    historyResult.style.color = "#fecaca";
    historyResult.innerText = `Xatolik: ${error.message}`;
  }
});
