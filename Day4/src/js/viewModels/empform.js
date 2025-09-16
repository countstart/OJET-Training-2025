define(["require", "exports", "knockout", "ojs/ojbootstrap","ojs/ojformlayout","ojs/ojbutton","ojs/ojinputtext","ojs/ojknockout"],
 function(require, exports, ko, Bootstrap) {
    function empform(){
 
        this.inputTextValue = ko.observable("admin");
        this.inputPasswordValue = ko.observable("1234");
        

      
     }
    return new empform;
 }
);
