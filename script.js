/**
 * Comprehensive list of major constituent, government, and affiliated
 * colleges under Anna University, Tamil Nadu (sorted alphabetically).
 */
const ANNA_UNIVERSITY_COLLEGES = [
  "A.C. Government College of Engineering and Technology, Karaikudi",
  "Aalim Muhammed Salegh College of Engineering, Chennai",
  "Adhiyamaan College of Engineering, Hosur",
  "Alagappa College of Technology (AC Tech), Anna University, Chennai",
  "Alpha College of Engineering, Chennai",
  "Anand Institute of Higher Technology, Chennai",
  "Anna University Regional Campus, Coimbatore",
  "Anna University Regional Campus, Madurai",
  "Anna University Regional Campus, Tirunelveli",
  "Anna University, BIT Campus, Tiruchirappalli",
  "Annamalaiar College of Engineering, Tiruvannamalai",
  "Arunai Engineering College, Tiruvannamalai",
  "Bannari Amman Institute of Technology, Sathyamangalam",
  "C. Abdul Hakeem College of Engineering and Technology, Melvisharam",
  "Chennai Institute of Technology (CIT), Kundrathur",
  "Coimbatore Institute of Engineering and Technology (CIET), Coimbatore",
  "Coimbatore Institute of Technology (CIT), Coimbatore",
  "College of Engineering, Guindy (CEG), Anna University, Chennai",
  "Dhaanish Ahmed College of Engineering, Chennai",
  "Dhanalakshmi Srinivasan Engineering College, Perambalur",
  "Dr. Mahalingam College of Engineering and Technology, Pollachi",
  "Dr. N.G.P. Institute of Technology, Coimbatore",
  "Easwari Engineering College, Ramapuram, Chennai",
  "Erode Sengunthar Engineering College, Perundurai",
  "Francis Xavier Engineering College, Tirunelveli",
  "Government College of Engineering, Bargur",
  "Government College of Engineering, Dharmapuri",
  "Government College of Engineering, Erode (IRTT)",
  "Government College of Engineering, Salem",
  "Government College of Engineering, Srirangam, Tiruchirappalli",
  "Government College of Engineering, Thanjavur",
  "Government College of Engineering, Tirunelveli",
  "Government College of Technology (GCT), Coimbatore",
  "Hindusthan College of Engineering and Technology, Coimbatore",
  "Info Institute of Engineering, Coimbatore",
  "Jansons Institute of Technology, Coimbatore",
  "Jeppiaar Engineering College, Chennai",
  "Jeppiaar Institute of Technology, Sriperumbudur",
  "Jerusalem College of Engineering, Chennai",
  "K. Ramakrishnan College of Engineering, Tiruchirappalli",
  "K. Ramakrishnan College of Technology, Tiruchirappalli",
  "K.L.N. College of Engineering, Pottapalayam, Madurai",
  "K.S. Rangasamy College of Technology, Tiruchengode",
  "Karpagam College of Engineering, Coimbatore",
  "Karpagam Institute of Technology, Coimbatore",
  "KCG College of Technology, Karapakkam, Chennai",
  "Knowledge Institute of Technology, Salem",
  "Kongu Engineering College, Perundurai, Erode",
  "Kongunadu College of Engineering and Technology, Thottiam",
  "KPR Institute of Engineering and Technology, Coimbatore",
  "Kumaraguru College of Technology (KCT), Coimbatore",
  "Loyola-ICAM College of Engineering and Technology (LICET), Chennai",
  "M. Kumarasamy College of Engineering, Karur",
  "Madras Institute of Technology (MIT), Chromepet, Anna University",
  "Mahendra Engineering College, Namakkal",
  "Mailam Engineering College, Villupuram",
  "Meenakshi Sundararajan Engineering College, Kodambakkam, Chennai",
  "Mepco Schlenk Engineering College, Sivakasi",
  "Misrimal Navajee Munoth Jain Engineering College, Chennai",
  "Mohamed Sathak A.J. College of Engineering, Chennai",
  "Muthayammal Engineering College, Rasipuram",
  "Nandha Engineering College, Erode",
  "National Engineering College, Kovilpatti",
  "Paavai Engineering College, Namakkal",
  "Panimalar Engineering College, Poonamallee, Chennai",
  "Park College of Engineering and Technology, Coimbatore",
  "Prince Shri Venkateshwara Padmavathy Engineering College, Chennai",
  "PSNA College of Engineering and Technology, Dindigul",
  "PSG College of Technology, Coimbatore",
  "PSG Institute of Technology and Applied Research, Neelambur",
  "R.M.D. Engineering College, Kavaraipettai",
  "R.M.K. College of Engineering and Technology, Puduvoyal",
  "R.M.K. Engineering College, Kavaraipettai",
  "Rajalakshmi Engineering College (REC), Thandalam, Chennai",
  "Rajalakshmi Institute of Technology, Kuthambakkam, Chennai",
  "Ramco Institute of Technology, Rajapalayam",
  "Rathinam Technical Campus, Coimbatore",
  "S.A. Engineering College, Thiruverkadu, Chennai",
  "Saranathan College of Engineering, Tiruchirappalli",
  "Saveetha Engineering College, Thandalam, Chennai",
  "School of Architecture and Planning (SAP), Anna University, Chennai",
  "Sengunthar Engineering College, Tiruchengode",
  "Sethu Institute of Technology, Kariapatti, Virudhunagar",
  "SNS College of Engineering, Coimbatore",
  "SNS College of Technology, Coimbatore",
  "Sona College of Technology, Salem",
  "Sri Eshwar College of Engineering, Coimbatore",
  "Sri Krishna College of Engineering and Technology (SKCET), Coimbatore",
  "Sri Krishna College of Technology (SKCT), Coimbatore",
  "Sri Ramakrishna Engineering College, Coimbatore",
  "Sri Sairam Engineering College, West Tambaram, Chennai",
  "Sri Sairam Institute of Technology, West Tambaram, Chennai",
  "Sri Shakthi Institute of Engineering and Technology, Coimbatore",
  "Sri Sivasubramaniya Nadar College of Engineering (SSN), Kalavakkam",
  "Sri Venkateswara College of Engineering (SVCE), Sriperumbudur",
  "St. Joseph's College of Engineering, OMR, Chennai",
  "St. Joseph's Institute of Technology, OMR, Chennai",
  "St. Xavier's Catholic College of Engineering, Nagercoil",
  "Tagore Engineering College, Chennai",
  "Thanthai Periyar Government Institute of Technology, Vellore",
  "Thiagarajar College of Engineering (TCE), Madurai",
  "University College of Engineering, Dindigul",
  "University College of Engineering, Kanchipuram",
  "University College of Engineering, Nagercoil",
  "University College of Engineering, Villupuram",
  "V.S.B. Engineering College, Karur",
  "Velammal College of Engineering and Technology, Madurai",
  "Velammal Engineering College, Surapet, Chennai",
  "Velammal Institute of Technology, Panchetti, Chennai",
  "Vellalar College of Engineering and Technology, Erode",
  "Vivekanandha College of Engineering for Women, Tiruchengode"
].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));

const OTHER_OPTION = "Other (Not listed)";
const RELOAD_DELAY_MS = 1400;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registration-form");
  const fullNameInput = document.getElementById("fullName");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");

  const combobox = document.getElementById("collegeCombobox");
  const collegeSearch = document.getElementById("collegeSearch");
  const collegeDropdown = document.getElementById("collegeDropdown");
  const collegeListbox = document.getElementById("collegeListbox");
  const collegeCount = document.getElementById("collegeCount");
  const clearCollegeBtn = document.getElementById("clearCollegeBtn");
  const toggleCollegeBtn = document.getElementById("toggleCollegeBtn");

  const otherCollegeGroup = document.getElementById("otherCollegeGroup");
  const otherCollegeInput = document.getElementById("otherCollege");

  const submitBtn = document.getElementById("submitBtn");
  const toast = document.getElementById("toast");

  let selectedCollege = "";
  let filteredOptions = [...ANNA_UNIVERSITY_COLLEGES];
  let activeIndex = -1;
  let isDropdownOpen = false;
  let isSubmitting = false;

  // Track which fields the user has interacted with so errors appear cleanly
  const touched = new WeakSet();

  // --- Helper: Escape HTML before highlighting search terms ---
  const escapeHTML = (str) =>
    str.replace(/[&<>"']/g, (char) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[char];
    });

  const highlightMatch = (text, query) => {
    const safeText = escapeHTML(text);
    const trimmed = query.trim();
    if (!trimmed) return safeText;

    const escapedQuery = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escapedQuery})`, "ig");
    return safeText.replace(regex, '<span class="option-match">$1</span>');
  };

  // --- Field Validation Helpers ---
  const setFieldError = (input, message) => {
    const group = input.closest(".form-group");
    const errorEl = group ? group.querySelector(".error-message") : null;
    if (!group || !errorEl) return;

    if (message) {
      group.classList.add("has-error");
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", "true");
    } else {
      group.classList.remove("has-error");
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  };

  const validateFullName = () => {
    const val = fullNameInput.value.trim();
    if (!val) return "Please enter your full name.";
    if (val.length < 2) return "Full name must be at least 2 characters.";
    return "";
  };

  const validatePhone = () => {
    const val = phoneInput.value.trim();
    if (!val) return "Please enter your 10-digit phone number.";
    if (!/^[0-9]{10}$/.test(val)) {
      return "Enter a valid 10-digit mobile number (digits 0–9 only).";
    }
    return "";
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) return "Please enter your email address.";
    if (emailInput.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      return "Please enter a valid email address (e.g., name@domain.com).";
    }
    return "";
  };

  const validateCollege = () => {
    if (!selectedCollege) {
      return collegeSearch.value.trim()
        ? "Please select a matching college from the list, or choose \"Other (Not listed)\"."
        : "Please select your college from the list.";
    }
    return "";
  };

  const validateOtherCollege = () => {
    if (selectedCollege !== OTHER_OPTION) return "";
    const val = otherCollegeInput.value.trim();
    if (!val) return "Please specify your college name.";
    if (val.length < 3) return "College name must be at least 3 characters.";
    return "";
  };

  const validateField = (input, force = false) => {
    if (!force && !touched.has(input)) return true;
    let message = "";

    if (input === fullNameInput) message = validateFullName();
    else if (input === phoneInput) message = validatePhone();
    else if (input === emailInput) message = validateEmail();
    else if (input === collegeSearch) {
      message = validateCollege();
      collegeSearch.setCustomValidity(message);
    } else if (input === otherCollegeInput) {
      message = validateOtherCollege();
      otherCollegeInput.setCustomValidity(message);
    }

    setFieldError(input, message);
    return !message;
  };

  // --- Phone input: strip non-digits while typing ---
  phoneInput.addEventListener("input", () => {
    const cleaned = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    if (phoneInput.value !== cleaned) {
      phoneInput.value = cleaned;
    }
    validateField(phoneInput);
  });

  [fullNameInput, emailInput, otherCollegeInput].forEach((input) => {
    input.addEventListener("blur", () => {
      touched.add(input);
      validateField(input);
    });
    input.addEventListener("input", () => {
      validateField(input);
    });
  });

  phoneInput.addEventListener("blur", () => {
    touched.add(phoneInput);
    validateField(phoneInput);
  });

  // --- Searchable College Combobox ---
  const CHECK_ICON_SVG =
    '<svg class="option-check" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>';

  const renderOptions = (query = "") => {
    const normalized = query.trim().toLowerCase();

    filteredOptions = ANNA_UNIVERSITY_COLLEGES.filter((college) =>
      college.toLowerCase().includes(normalized)
    );

    const visibleItems = [...filteredOptions, OTHER_OPTION];
    collegeListbox.innerHTML = "";

    const total = filteredOptions.length;
    collegeCount.textContent = normalized
      ? `${total} matching college${total === 1 ? "" : "s"}`
      : `${total} Anna University colleges (A–Z)`;

    if (total === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "dropdown-empty";
      emptyItem.setAttribute("role", "presentation");
      emptyItem.textContent = `No college found matching "${query.trim()}"`;
      collegeListbox.appendChild(emptyItem);
    }

    visibleItems.forEach((college, index) => {
      const li = document.createElement("li");
      const isOther = college === OTHER_OPTION;
      const isSelected = college === selectedCollege;

      li.id = `college-option-${index}`;
      li.setAttribute("role", "option");
      li.className = "dropdown-option";
      if (isOther) li.classList.add("is-other");
      if (isSelected) li.classList.add("is-selected");
      if (index === activeIndex) li.classList.add("is-active");
      li.setAttribute("aria-selected", String(isSelected));
      li.dataset.value = college;

      const labelSpan = document.createElement("span");
      labelSpan.innerHTML = isOther
        ? escapeHTML(college)
        : highlightMatch(college, query);
      li.appendChild(labelSpan);

      if (isSelected) {
        li.insertAdjacentHTML("beforeend", CHECK_ICON_SVG);
      }

      // Use mousedown so selection triggers before input blur closes the list
      li.addEventListener("mousedown", (e) => {
        e.preventDefault();
        selectCollege(college);
      });

      collegeListbox.appendChild(li);
    });
  };

  const openDropdown = () => {
    if (isDropdownOpen) return;
    isDropdownOpen = true;
    combobox.classList.add("is-open");
    collegeDropdown.hidden = false;
    collegeSearch.setAttribute("aria-expanded", "true");

    const query =
      collegeSearch.value === selectedCollege ? "" : collegeSearch.value;
    renderOptions(query);
  };

  const closeDropdown = () => {
    if (!isDropdownOpen) return;
    isDropdownOpen = false;
    activeIndex = -1;
    combobox.classList.remove("is-open");
    collegeDropdown.hidden = true;
    collegeSearch.setAttribute("aria-expanded", "false");
    collegeSearch.removeAttribute("aria-activedescendant");
  };

  const updateActiveOption = (nextIndex) => {
    const options = collegeListbox.querySelectorAll(".dropdown-option");
    if (!options.length) return;

    const clamped =
      ((nextIndex % options.length) + options.length) % options.length;
    options.forEach((opt) => opt.classList.remove("is-active"));

    const activeEl = options[clamped];
    activeEl.classList.add("is-active");
    activeEl.scrollIntoView({ block: "nearest" });
    collegeSearch.setAttribute("aria-activedescendant", activeEl.id);
    activeIndex = clamped;
  };

  const selectCollege = (college) => {
    selectedCollege = college;
    collegeSearch.value = college;
    collegeSearch.setCustomValidity("");
    clearCollegeBtn.hidden = false;
    touched.add(collegeSearch);
    setFieldError(collegeSearch, "");

    const isOther = college === OTHER_OPTION;
    otherCollegeGroup.hidden = !isOther;
    otherCollegeInput.required = isOther;

    if (!isOther) {
      otherCollegeInput.value = "";
      otherCollegeInput.setCustomValidity("");
      setFieldError(otherCollegeInput, "");
    }

    closeDropdown();

    if (isOther) {
      setTimeout(() => otherCollegeInput.focus(), 40);
    }
  };

  const clearCollege = () => {
    selectedCollege = "";
    collegeSearch.value = "";
    clearCollegeBtn.hidden = true;
    otherCollegeGroup.hidden = true;
    otherCollegeInput.required = false;
    otherCollegeInput.value = "";
    otherCollegeInput.setCustomValidity("");
    setFieldError(otherCollegeInput, "");
    activeIndex = -1;
    openDropdown();
    renderOptions("");
    collegeSearch.focus();
  };

  collegeSearch.addEventListener("focus", () => {
    openDropdown();
  });

  collegeSearch.addEventListener("input", () => {
    const val = collegeSearch.value;
    if (selectedCollege && val !== selectedCollege) {
      selectedCollege = "";
      otherCollegeGroup.hidden = true;
      otherCollegeInput.required = false;
    }
    clearCollegeBtn.hidden = val.length === 0;
    activeIndex = -1;
    if (!isDropdownOpen) openDropdown();
    renderOptions(val);
    validateField(collegeSearch);
  });

  collegeSearch.addEventListener("keydown", (e) => {
    const options = collegeListbox.querySelectorAll(".dropdown-option");

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isDropdownOpen) {
        openDropdown();
      } else if (options.length) {
        updateActiveOption(activeIndex + 1);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (isDropdownOpen && options.length) {
        updateActiveOption(activeIndex <= 0 ? options.length - 1 : activeIndex - 1);
      }
    } else if (e.key === "Enter" && isDropdownOpen) {
      if (activeIndex >= 0 && options[activeIndex]) {
        e.preventDefault();
        selectCollege(options[activeIndex].dataset.value);
      } else if (filteredOptions.length === 1) {
        e.preventDefault();
        selectCollege(filteredOptions[0]);
      }
    } else if (e.key === "Escape") {
      closeDropdown();
    }
  });

  collegeSearch.addEventListener("blur", () => {
    touched.add(collegeSearch);
    // Delay slightly so option mousedown completes before validation runs
    setTimeout(() => {
      if (!combobox.contains(document.activeElement)) {
        closeDropdown();
        validateField(collegeSearch);
      }
    }, 100);
  });

  toggleCollegeBtn.addEventListener("mousedown", (e) => {
    e.preventDefault();
    if (isDropdownOpen) {
      closeDropdown();
    } else {
      collegeSearch.focus();
      openDropdown();
    }
  });

  clearCollegeBtn.addEventListener("click", clearCollege);

  document.addEventListener("mousedown", (e) => {
    if (!combobox.contains(e.target)) {
      closeDropdown();
    }
  });

  // --- Form Submission (No Backend) ---
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fieldsToCheck = [fullNameInput, phoneInput, emailInput, collegeSearch];
    if (selectedCollege === OTHER_OPTION) {
      fieldsToCheck.push(otherCollegeInput);
    }

    let firstInvalid = null;
    fieldsToCheck.forEach((field) => {
      touched.add(field);
      const isValid = validateField(field, true);
      if (!isValid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    // Also confirm native HTML5 constraint validation passes
    if (firstInvalid || !form.checkValidity()) {
      if (firstInvalid) {
        firstInvalid.focus();
      } else {
        form.reportValidity();
      }
      return;
    }

    // Valid submission: show subtle confirmation toast, then cleanly reload
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.querySelector(".btn-label").textContent = "Registered";
    toast.classList.add("is-visible");

    window.setTimeout(() => {
      form.reset();
      window.location.reload();
    }, RELOAD_DELAY_MS);
  });

  // Ensure a completely clean form state on initial load / browser back-forward restore
  const resetFormState = () => {
    form.reset();
    selectedCollege = "";
    activeIndex = -1;
    clearCollegeBtn.hidden = true;
    otherCollegeGroup.hidden = true;
    otherCollegeInput.required = false;
    collegeSearch.setCustomValidity("");
    closeDropdown();
    collegeDropdown.hidden = true;
    collegeSearch.setAttribute("aria-expanded", "false");
    document.querySelectorAll(".form-group.has-error").forEach((group) => {
      group.classList.remove("has-error");
    });
  };

  resetFormState();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) resetFormState();
  });
});
