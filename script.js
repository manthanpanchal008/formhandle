function form_validation() {
  let fname = document.getElementById("fname");
  let lname = document.getElementById("lname");
  let email = document.getElementById("email");
  let password = document.getElementById("password");
  let cpassword = document.getElementById("cpassword");
  let mobile = document.getElementById("mobile");
  let age = document.getElementById("age");
    
  let isvalid = true;
  let collection = [
    {
      element: "fname",
      value: fname.value,
      errorMsg: "First name is required",
      regVal: {
        regExp: /^[A-Za-z]{2,}$/,
        regError: "Only letters allowed (min 2 characters)",
      },
    },
    {
      element: "lname",
      value: lname.value,
      errorMsg: "Last name is required",
      regVal: {
        regExp: /^[A-Za-z]{2,}$/,
        regError: "Only letters allowed (min 2 characters)",
      },
    },
    {
      element: "email",
      value: email.value,
      errorMsg: "Email is required",
      regVal: {
        regExp: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        regError: "Enter a valid email address",
      },
    },
    {
      element: "password",
      value: password.value,
      errorMsg: "Password is required",
      regVal: {
        regExp: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/,
        regError:
          "Password must contain upper, lower, number & special character",
      },
    },
    {
      element: "cpassword",
      value: cpassword.value,
      errorMsg: "Confirm password is required",
      matchWith: "password",
      matchError: "Passwords do not match",
    },
    {
      element: "mobile",
      value: mobile.value,
      errorMsg: "Mobile number is required",
      regVal: {
        regExp: /^[6-9]\d{9}$/,
        regError: "Enter valid 10-digit mobile number",
      },
    },
    {
      element: "age",
      value: age.value,
      errorMsg: "Date of birth is required",
      ageLimit: 18,
      ageError: "You must be at least 18 years old",
    },
  ];

  const error_genrator = (elementname, errmsg) => {
    document.getElementById(`e${elementname}`).innerText = errmsg;
    document.getElementById(elementname).style.border = "1px solid red";
  };

  collection.forEach((data) => {

    //empty value validation
    if (data.value == "" || data.value == null) {
      error_genrator(data.element, data.errorMsg);
      isvalid = false;
      return;
    }
  
    //regex validation
    if (data.regVal && !data.regVal.regExp.test(data.value)) {
      error_genrator(data.element, data.regVal.regError);
      isvalid = false;
      return;
    }

    // Password match validation
    if (data.matchWith) {
      let matchValue = document.getElementById(data.matchWith).value;
      if (data.value !== matchValue) {
        error_genrator(data.element, data.matchError);
        isvalid = false;
        return;
      }
   

    }

    //age validation
    if (data.ageLimit) {
      if (data.value < data.ageLimit) {
        error_genrator(data.element, data.ageError);
        isvalid = false;
        return;
      }

 
    }

    document.getElementById(`e${data.element}`).innerText = "";
    document.getElementById(data.element).style.border = "1px solid green";

  });

  if(isvalid){
    alert("Form submitted succesfully")
  }
}
