// src/js/viewModels/hello.js
define(['knockout'], function (ko) {
  function HelloViewModel() {

    // Step 1: Define an observable for the greeting
    this.greetingMessage = ko.observable("Hello, welcome to Oracle JET!");
  }

  // Always return the ViewModel instance
  return new HelloViewModel();
});
