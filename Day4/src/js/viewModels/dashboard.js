/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
/*
 * Your dashboard ViewModel code goes here
 */
define(['../accUtils',"knockout","oj-c/checkbox",
  "ojs/ojinputtext",
  "ojs/ojbutton",
  "ojs/ojcollapsible",
  "ojs/ojdrawerlayout", "ojs/ojbutton", "ojs/ojnavigationlist",],
 function(accUtils,ko) {
    function DashboardViewModel() {

      this.startOpened = ko.observable(false);
      this.startToggle = ()=>{
        this.startOpened(!this.startOpened());
      }
      
      this.connected = () => {
        accUtils.announce('Dashboard page loaded.', 'assertive');
        document.title = "Dashboard";
      };

      this.disconnected = () => {
      };

      this.transitionCompleted = () => {
      };
    }

    return DashboardViewModel;
  }
);
