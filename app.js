// ============================================================
// Student Enrollment Form - JsonPowerDB Micro Project
// Database: SCHOOL-DB | Relation: STUDENT-TABLE
// Primary Key: Roll-No
// ============================================================

// ===== JPDB Configuration =====
const jpdbBaseURL = "http://api.login2explore.com:5577";
const jpdbIRL = "/api/irl";
const jpdbIML = "/api/iml";
const dbName = "SCHOOL-DB";
const relName = "STUDENT-TABLE";

// ===== IMPORTANT: Replace with your actual connection token =====
const connToken = "90935232|-31949242470821927|90958408";

// Global variable to store rec_no for update operations
let currentRecNo = "";

// ===== Initialize on Page Load =====
$(document).ready(function () {
    resetForm();
});

// ============================================================
// Utility Functions
// ============================================================

/**
 * Show a status message to the user
 * @param {string} message - The message text
 * @param {string} type - 'success', 'error', or 'info'
 */
function showStatus(message, type) {
    const icons = {
        success: "✅",
        error: "❌",
        info: "ℹ️",
    };
    $("#statusIcon").text(icons[type] || "ℹ️");
    $("#statusText").text(message);
    $("#statusMessage")
        .removeClass("success error info")
        .addClass(type)
        .fadeIn(300);

    // Auto-hide after 5 seconds
    setTimeout(function () {
        $("#statusMessage").fadeOut(300);
    }, 5000);
}

/**
 * Validate that all fields are filled
 * @returns {boolean} True if all fields are valid
 */
function validateForm() {
    const rollNo = $("#rollNo").val().trim();
    const fullName = $("#fullName").val().trim();
    const studentClass = $("#studentClass").val().trim();
    const birthDate = $("#birthDate").val().trim();
    const address = $("#address").val().trim();
    const enrollmentDate = $("#enrollmentDate").val().trim();

    if (
        rollNo === "" ||
        fullName === "" ||
        studentClass === "" ||
        birthDate === "" ||
        address === "" ||
        enrollmentDate === ""
    ) {
        showStatus(
            "All fields are required. Please fill in all the details.",
            "error"
        );
        return false;
    }
    return true;
}

/**
 * Build a JSON string from form data
 * @returns {string} JSON string of form data
 */
function getFormData() {
    const jsonObj = {
        "Roll-No": $("#rollNo").val().trim(),
        "Full-Name": $("#fullName").val().trim(),
        Class: $("#studentClass").val().trim(),
        "Birth-Date": $("#birthDate").val().trim(),
        Address: $("#address").val().trim(),
        "Enrollment-Date": $("#enrollmentDate").val().trim(),
    };
    return JSON.stringify(jsonObj);
}

/**
 * Enable all form fields except the primary key
 */
function enableFormFields() {
    $("#fullName").prop("disabled", false);
    $("#studentClass").prop("disabled", false);
    $("#birthDate").prop("disabled", false);
    $("#address").prop("disabled", false);
    $("#enrollmentDate").prop("disabled", false);
}

/**
 * Disable all form fields
 */
function disableFormFields() {
    $("#fullName").prop("disabled", true);
    $("#studentClass").prop("disabled", true);
    $("#birthDate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrollmentDate").prop("disabled", true);
}

/**
 * Execute an AJAX request to JPDB synchronously
 * @param {string} reqString - The request body
 * @param {string} apiEndPointUrl - The API endpoint
 * @returns {object} The JSON response
 */
function executeCommandAtGivenBaseUrl(reqString, dbBaseUrl, apiEndPointUrl) {
    var resultObj = null;
    $.ajax({
        async: false,
        url: dbBaseUrl + apiEndPointUrl,
        type: "POST",
        data: reqString,
        dataType: "text",
        success: function (result) {
            resultObj = JSON.parse(result);
        },
        error: function (xhr) {
            if (xhr.responseText) {
                resultObj = JSON.parse(xhr.responseText);
            } else {
                resultObj = { status: 0, message: "Connection error. Please check your network." };
            }
        },
    });
    return resultObj;
}

// ============================================================
// Core JPDB Operations
// ============================================================

/**
 * Check if Roll No. exists in the database (triggered on blur/change of Roll No. field)
 */
function checkRollNo() {
    const rollNo = $("#rollNo").val().trim();

    // If roll number is empty, reset the form
    if (rollNo === "") {
        resetForm();
        return;
    }

    // Create GET_BY_KEY request to check if the Roll No. exists
    var getRequest = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify({ "Roll-No": rollNo })
    );

    var result = executeCommandAtGivenBaseUrl(getRequest, jpdbBaseURL, jpdbIRL);

    if (result.status === 200) {
        // Record exists -> fill form with data and enable Update/Reset
        fillFormWithData(result);
        showStatus(
            'Roll No. "' + rollNo + '" found! You can update the record.',
            "info"
        );

        // Disable primary key, enable other fields
        $("#rollNo").prop("disabled", true);
        enableFormFields();

        // Enable Update and Reset, disable Save
        $("#btnSave").prop("disabled", true);
        $("#btnUpdate").prop("disabled", false);
        $("#btnReset").prop("disabled", false);

        // Move focus to the next field
        $("#fullName").focus();
    } else {
        // Record does NOT exist -> enable Save/Reset for new entry
        showStatus(
            'Roll No. "' + rollNo + '" is new. Fill the form and save.',
            "success"
        );

        enableFormFields();

        // Enable Save and Reset, disable Update
        $("#btnSave").prop("disabled", false);
        $("#btnUpdate").prop("disabled", true);
        $("#btnReset").prop("disabled", false);

        // Move focus to the next field
        $("#fullName").focus();
    }
}

/**
 * Fill the form fields with data retrieved from the database
 * @param {object} result - The GET_BY_KEY response object
 */
function fillFormWithData(result) {
    // Store record number for update
    currentRecNo = result.data.rec_no;

    var record = result.data.record;

    // Populate form fields
    $("#fullName").val(record["Full-Name"] || "");
    $("#studentClass").val(record["Class"] || "");
    $("#birthDate").val(record["Birth-Date"] || "");
    $("#address").val(record["Address"] || "");
    $("#enrollmentDate").val(record["Enrollment-Date"] || "");
}

/**
 * Save a new student record to the database
 */
function saveStudent() {
    // Validate all fields
    if (!validateForm()) {
        return;
    }

    var jsonStrObj = getFormData();

    // Create PUT request
    var putRequest = createPUTRequest(connToken, jsonStrObj, dbName, relName);

    // Execute the request
    var result = executeCommandAtGivenBaseUrl(putRequest, jpdbBaseURL, jpdbIML);

    if (result.status === 200) {
        showStatus(
            "Student record saved successfully! Roll No: " +
                $("#rollNo").val().trim(),
            "success"
        );
        // Reset form after successful save
        setTimeout(function () {
            resetForm();
        }, 1500);
    } else {
        showStatus(
            "Error saving record: " + (result.message || "Unknown error"),
            "error"
        );
    }
}

/**
 * Update an existing student record in the database
 */
function updateStudent() {
    // Validate all fields
    if (!validateForm()) {
        return;
    }

    // Build the update JSON with rec_no
    var updateObj = {
        "Full-Name": $("#fullName").val().trim(),
        Class: $("#studentClass").val().trim(),
        "Birth-Date": $("#birthDate").val().trim(),
        Address: $("#address").val().trim(),
        "Enrollment-Date": $("#enrollmentDate").val().trim(),
    };

    // Create UPDATE request using rec_no
    var updateRequest = createUPDATERecordRequest(
        connToken,
        JSON.stringify(updateObj),
        dbName,
        relName,
        currentRecNo
    );

    // Execute the request
    var result = executeCommandAtGivenBaseUrl(
        updateRequest,
        jpdbBaseURL,
        jpdbIML
    );

    if (result.status === 200) {
        showStatus(
            "Student record updated successfully! Roll No: " +
                $("#rollNo").val().trim(),
            "success"
        );
        // Reset form after successful update
        setTimeout(function () {
            resetForm();
        }, 1500);
    } else {
        showStatus(
            "Error updating record: " + (result.message || "Unknown error"),
            "error"
        );
    }
}

/**
 * Reset the form to its initial state
 * - Clear all fields
 * - Disable all fields except Roll No.
 * - Disable all buttons
 * - Focus on Roll No.
 */
function resetForm() {
    // Clear all fields
    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

    // Enable only Roll No.
    $("#rollNo").prop("disabled", false);

    // Disable all other fields
    disableFormFields();

    // Disable all buttons
    $("#btnSave").prop("disabled", true);
    $("#btnUpdate").prop("disabled", true);
    $("#btnReset").prop("disabled", true);

    // Clear rec_no
    currentRecNo = "";

    // Hide status message
    $("#statusMessage").fadeOut(200);

    // Focus on Roll No. (primary key)
    $("#rollNo").focus();
}

// ===== Event Listener: Check Roll No. on blur =====
$(document).ready(function () {
    // When user leaves the Roll No. field, check if it exists
    $("#rollNo").on("change", function () {
        checkRollNo();
    });

    // Also trigger on Enter key in the Roll No. field
    $("#rollNo").on("keypress", function (e) {
        if (e.which === 13) {
            e.preventDefault();
            checkRollNo();
        }
    });
});
